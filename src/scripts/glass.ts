import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const modelUrl = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260929_212926_92423081-b0e4-4f5a-b650-14af6c05c058.glb';

async function loadGlass() {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);
  const geometries: THREE.BufferGeometry[] = [];
  try {
    const response = await fetch(modelUrl, { signal: controller.signal });
    if (!response.ok) return null;
    const [data, { GLTFLoader }, { mergeGeometries, mergeVertices }] = await Promise.all([
      response.arrayBuffer(),
      import('three/addons/loaders/GLTFLoader.js'),
      import('three/addons/utils/BufferGeometryUtils.js'),
    ]);
    const gltf = await new GLTFLoader().parseAsync(data, '');
    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse(object => {
      if (!(object instanceof THREE.Mesh)) return;
      const part = object.geometry;
      part.deleteAttribute('uv');
      part.deleteAttribute('color');
      part.deleteAttribute('tangent');
      const mesh = mergeVertices(part, 1e-4);
      mesh.computeVertexNormals();
      mesh.applyMatrix4(object.matrixWorld);
      geometries.push(mesh);
    });
    return geometries.length ? mergeGeometries(geometries) : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
    geometries.forEach(part => part.dispose());
  }
}

export async function mount(frame: HTMLElement, canvas: HTMLCanvasElement) {
  const cover = frame.closest<HTMLElement>('#cover')!;
  const controls = document.querySelector<HTMLElement>('.controls')!;
  const motion = document.querySelector<HTMLButtonElement>('#motion')!;
  const dots = Array.from(controls.querySelectorAll('.dot'));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const planet = document.querySelector<HTMLImageElement>('.mast .logo-mark')!;
  const [model] = await Promise.all([loadGlass(), document.fonts.load('800 100px Poppins'), planet.decode()]);
  const geometry = model || new RoundedBoxGeometry(1, 1, 1, 8, 0.12);
  geometry.center();
  const size = geometry.boundingBox!.getSize(new THREE.Vector3());
  const scale = 1 / Math.max(size.x, size.y, size.z);
  geometry.scale(scale, scale, scale);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setClearColor(0x000000, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 10);
  camera.lookAt(0, 0, 0);
  const scene = new THREE.Scene();
  const pivot = new THREE.Group();
  const spinner = new THREE.Group();
  pivot.add(spinner);
  scene.add(pivot);

  const headlineCanvas = document.createElement('canvas');
  const context = headlineCanvas.getContext('2d', { alpha: false });
  if (!context) throw new Error('2D canvas is not available');
  const headlineTexture = new THREE.CanvasTexture(headlineCanvas);
  headlineTexture.colorSpace = THREE.SRGBColorSpace;
  headlineTexture.minFilter = THREE.LinearFilter;
  headlineTexture.magFilter = THREE.LinearFilter;
  headlineTexture.generateMipmaps = false;

  const bgScene = new THREE.Scene();
  const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const background = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: { uTex: { value: headlineTexture } },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTex;
        varying vec2 vUv;
        void main() {
          gl_FragColor = texture2D(uTex, vUv);
#include <colorspace_fragment>
        }
      `,
      depthTest: false,
      depthWrite: false,
    }),
  );
  background.frustumCulled = false;
  bgScene.add(background);

  let width = 1;
  let height = 1;
  const targetOptions = {
    type: renderer.extensions.has('EXT_color_buffer_float') ? THREE.HalfFloatType : THREE.UnsignedByteType,
    depthBuffer: true,
    stencilBuffer: false,
  };
  const rtBack = new THREE.WebGLRenderTarget(1, 1, targetOptions);
  const rtFront = new THREE.WebGLRenderTarget(1, 1, targetOptions);

  const vertexShader = `
    varying vec3 vNormal;
    varying vec3 vEye;
    void main() {
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vec4 mvPos = viewMatrix * worldPos;
      gl_Position = projectionMatrix * mvPos;
      vNormal = normalize(normalMatrix * normal);
      vEye = normalize(mvPos.xyz);
    }
  `;
  const fragmentShader = `
    uniform sampler2D uTexture;
    uniform vec2 uResolution;
    uniform float uBackside;
    uniform bool uDaylight;
    uniform float uIorR;
    uniform float uIorY;
    uniform float uIorG;
    uniform float uIorC;
    uniform float uIorB;
    uniform float uIorP;
    uniform float uRefractPower;
    uniform float uChromatic;
    uniform float uSaturation;
    uniform float uShininess;
    uniform float uDiffuseness;
    uniform float uFresnelPower;
    uniform vec3 uLight;
    varying vec3 vNormal;
    varying vec3 vEye;

    float specular(vec3 light, float shininess, float diffuseness, vec3 n) {
      vec3 lightVector = normalize(-light);
      vec3 halfVector = normalize(lightVector - vEye);
      return pow(max(dot(n, halfVector), 0.0), shininess)
        + max(0.0, dot(n, lightVector)) * diffuseness;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / uResolution;
      vec3 n = normalize(vNormal);
      if (uBackside > 0.5) n = -n;
      vec3 eye = normalize(vEye);
      vec3 color = vec3(0.0);
      const int LOOP = 16;
      for (int i = 0; i < LOOP; i++) {
        float slide = float(i) / float(LOOP) * 0.045;
        vec3 rDirection = refract(eye, n, 1.0 / uIorR);
        vec3 yDirection = refract(eye, n, 1.0 / uIorY);
        vec3 gDirection = refract(eye, n, 1.0 / uIorG);
        vec3 cDirection = refract(eye, n, 1.0 / uIorC);
        vec3 bDirection = refract(eye, n, 1.0 / uIorB);
        vec3 pDirection = refract(eye, n, 1.0 / uIorP);
        vec3 r = texture2D(uTexture, uv + rDirection.xy * (uRefractPower + slide) * uChromatic).rgb;
        vec3 y = texture2D(uTexture, uv + yDirection.xy * (uRefractPower + slide) * uChromatic).rgb;
        vec3 g = texture2D(uTexture, uv + gDirection.xy * (uRefractPower + slide * 2.0) * uChromatic).rgb;
        vec3 c = texture2D(uTexture, uv + cDirection.xy * (uRefractPower + slide * 2.5) * uChromatic).rgb;
        vec3 b = texture2D(uTexture, uv + bDirection.xy * (uRefractPower + slide * 3.0) * uChromatic).rgb;
        vec3 p = texture2D(uTexture, uv + pDirection.xy * (uRefractPower + slide) * uChromatic).rgb;
        float red = r.r * 0.5;
        float yellow = (y.r * 2.0 + y.g * 2.0 - y.b) / 6.0;
        float green = g.g * 0.5;
        float cyan = (c.g * 2.0 + c.b * 2.0 - c.r) / 6.0;
        float blue = b.b * 0.5;
        float purple = (p.b * 2.0 + p.r * 2.0 - p.g) / 6.0;
        color += vec3(
          red + (2.0 * purple + 2.0 * yellow - cyan) / 3.0,
          green + (2.0 * yellow + 2.0 * cyan - purple) / 3.0,
          blue + (2.0 * cyan + 2.0 * purple - yellow) / 3.0
        );
      }
      color /= float(LOOP);
      float luminance = dot(color, vec3(0.2125, 0.7154, 0.0721));
      color = mix(vec3(luminance), color, uSaturation);
      float spec = specular(uLight, uShininess, uDiffuseness, n)
        + 0.6 * specular(vec3(1.0, 1.0, -1.0), uShininess * 0.6, uDiffuseness * 0.5, n);
      float fresnel = pow(1.0 + dot(eye, n), uFresnelPower);
      if (uDaylight) {
        // On a white sky the edges need absorption as well as a specular highlight.
        color *= vec3(0.83, 0.92, 0.95);
        color = mix(color, vec3(0.055, 0.17, 0.20), fresnel * 0.90);
        color += spec * (uBackside > 0.5 ? 0.45 : 1.4);
      } else {
        color += spec * (uBackside > 0.5 ? 0.35 : 1.0);
        color = mix(color, vec3(1.0), fresnel * (uBackside > 0.5 ? 0.25 : 0.55));
        color += vec3(0.004, 0.005, 0.007);
      }
      gl_FragColor = vec4(color, 1.0);
#include <colorspace_fragment>
    }
  `;

  function createGlassMaterial(backside: boolean) {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: backside ? rtBack.texture : rtFront.texture },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uBackside: { value: backside ? 1 : 0 },
        uDaylight: { value: false },
        uIorR: { value: 1.15 },
        uIorY: { value: 1.16 },
        uIorG: { value: 1.18 },
        uIorC: { value: 1.22 },
        uIorB: { value: 1.22 },
        uIorP: { value: 1.22 },
        uRefractPower: { value: backside ? 0.22 : 0.30 },
        uChromatic: { value: 0.5 },
        uSaturation: { value: 1.08 },
        uShininess: { value: 90.0 },
        uDiffuseness: { value: 0.02 },
        uFresnelPower: { value: 5.0 },
        uLight: { value: new THREE.Vector3(-1, 1, 1) },
      },
      vertexShader,
      fragmentShader,
      side: backside ? THREE.BackSide : THREE.FrontSide,
    });
  }
  const backMaterial = createGlassMaterial(true);
  const frontMaterial = createGlassMaterial(false);
  const cube = new THREE.Mesh(geometry, frontMaterial);
  spinner.add(cube);

  function layout() {
    width = Math.max(frame.clientWidth, 1);
    height = Math.max(frame.clientHeight, 1);
    if (width < 2 || height < 2) return;
    // Bound target memory on large high-density displays.
    const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2600000 / (width * height)));
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const buffer = renderer.getDrawingBufferSize(new THREE.Vector2());
    rtBack.setSize(buffer.x, buffer.y);
    rtFront.setSize(buffer.x, buffer.y);
    backMaterial.uniforms.uResolution.value.copy(buffer);
    frontMaterial.uniforms.uResolution.value.copy(buffer);

    // Match the name, type spacing and initial pose on the GitHub cover.
    const narrow = camera.aspect < 1.9;
    const visibleHeight = 20 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const span = visibleHeight * camera.aspect;
    pivot.position.set(-0.009 * span, 0, 0);
    pivot.scale.setScalar(span * (narrow ? 0.308 : 0.226));
    // WebGL 2 textures have immutable dimensions. Release the old storage
    // before requesting a different size, including after device rotation.
    if (headlineCanvas.width !== buffer.x || headlineCanvas.height !== buffer.y) headlineTexture.dispose();
    headlineCanvas.width = buffer.x;
    headlineCanvas.height = buffer.y;
    const ctx = context!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const daylight = document.documentElement.dataset.theme === 'light';
    backMaterial.uniforms.uDaylight.value = frontMaterial.uniforms.uDaylight.value = daylight;
    ctx.fillStyle = daylight ? '#fff' : '#000';
    ctx.fillRect(0, 0, width, height);
    const fs = width * (narrow ? 0.241 : 0.225);
    ctx.font = `800 ${fs}px Poppins, sans-serif`;
    ctx.letterSpacing = `${fs * -0.033}px`;
    ctx.fillStyle = daylight ? '#162333' : '#e9e9e9';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    // Center the ink, then anchor the same planet as the GitHub cover to the top of the s.
    const word = ctx.measureText('Venus');
    const left = (width + word.actualBoundingBoxLeft - word.actualBoundingBoxRight) / 2;
    const baseline = height / 2 + fs * 0.352;
    ctx.fillText('Venus', left, baseline);
    const diameter = fs * (narrow ? 0.435 : 0.373);
    const x = left + word.actualBoundingBoxRight + diameter * 0.30;
    const y = baseline - ctx.measureText('s').actualBoundingBoxAscent - diameter * 0.265;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, diameter / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(planet, x - diameter / 2, y - diameter / 2, diameter, diameter);
    ctx.restore();
    headlineTexture.needsUpdate = true;
    // This pass only changes when the name texture changes.
    renderer.autoClear = true;
    renderer.setRenderTarget(rtBack);
    renderer.render(bgScene, bgCamera);
    render();
  }

  function render() {
    cube.material = backMaterial;
    renderer.autoClear = true;
    renderer.setRenderTarget(rtFront);
    renderer.render(bgScene, bgCamera);
    renderer.autoClear = false;
    renderer.render(scene, camera);
    cube.material = frontMaterial;
    renderer.autoClear = true;
    renderer.setRenderTarget(null);
    renderer.render(bgScene, bgCamera);
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(scene, camera);
  }

  const presets = [
    [-0.47, -0.84, -0.14],
    [-0.307, -0.23, 0.179],
    [0.32, 0.63, -0.22],
  ] as const;
  const target = new THREE.Quaternion();
  let view = 1;
  let autoplay = !reduced.matches;
  let visible = true;
  let pointer: number | null = null;
  let lastX = 0, lastY = 0, velocityX = 0, velocityY = 0;
  let lastMove = 0, previousTime = performance.now(), lastInteraction = previousTime;
  let movingToView = false;
  let raf = 0;
  spinner.rotation.set(...presets[1]);

  function schedule() {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(animate);
  }

  function chooseView(index: number) {
    view = (index + presets.length) % presets.length;
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === view);
      dot.setAttribute('aria-pressed', String(i === view));
    });
    const [x, y, z] = presets[view];
    target.setFromEuler(new THREE.Euler(x, y, z));
    movingToView = !reduced.matches;
    if (!movingToView) spinner.quaternion.copy(target);
    velocityX = velocityY = 0;
    lastInteraction = performance.now();
    schedule();
  }

  function setMotion(value: boolean) {
    autoplay = value;
    velocityX = velocityY = 0;
    motion.classList.toggle('paused', !value);
    motion.title = (value ? motion.dataset.pause : motion.dataset.play)!;
    motion.setAttribute('aria-label', motion.title);
    schedule();
  }

  function animate(time: number) {
    raf = 0;
    if (!visible || document.hidden || cover.hidden) return;
    // Below 20 fps an extra view-transition snapshot can cost an entire glass frame.
    frame.toggleAttribute('data-slow-frame', autoplay && time - previousTime > 50);
    const dt = Math.min((time - previousTime) / 1000, 0.05);
    previousTime = time;
    const speed = dt * 60;
    if (pointer === null) {
      if (movingToView) {
        spinner.quaternion.slerp(target, 1 - Math.exp(-9 * dt));
        if (spinner.quaternion.angleTo(target) < 0.001) {
          movingToView = false;
          spinner.quaternion.copy(target);
        }
      } else if (autoplay) {
        const idle = THREE.MathUtils.clamp((time - lastInteraction - 750) / 1200, 0, 1);
        spinner.rotateOnWorldAxis(yAxis, (velocityX + 0.0025 * idle) * speed);
        spinner.rotateOnWorldAxis(xAxis, (velocityY + 0.0009 * idle) * speed);
        velocityX *= Math.pow(0.94, speed);
        velocityY *= Math.pow(0.94, speed);
      }
    }
    render();
    if (pointer === null && (movingToView || autoplay)) schedule();
  }

  const xAxis = new THREE.Vector3(1, 0, 0);
  const yAxis = new THREE.Vector3(0, 1, 0);
  document.getElementById('prev')!.addEventListener('click', () => chooseView(view - 1));
  document.getElementById('next')!.addEventListener('click', () => chooseView(view + 1));
  motion.addEventListener('click', () => setMotion(!autoplay));
  reduced.addEventListener('change', () => setMotion(!reduced.matches));
  dots.forEach((dot, i) => dot.addEventListener('click', () => chooseView(i)));
  canvas.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      chooseView(view + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointer !== null) return;
    pointer = event.pointerId;
    lastX = event.clientX;
    lastY = event.clientY;
    lastMove = performance.now();
    velocityX = velocityY = 0;
    movingToView = false;
    canvas.classList.add('dragging');
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (event.pointerId !== pointer) return;
    const now = performance.now();
    const dx = (event.clientX - lastX) * 0.008;
    const dy = (event.clientY - lastY) * 0.008;
    const elapsed = Math.max(now - lastMove, 8);
    velocityX = THREE.MathUtils.clamp(dx * 16.67 / elapsed, -0.12, 0.12);
    velocityY = THREE.MathUtils.clamp(dy * 16.67 / elapsed, -0.12, 0.12);
    spinner.rotateOnWorldAxis(yAxis, dx);
    spinner.rotateOnWorldAxis(xAxis, dy);
    lastX = event.clientX;
    lastY = event.clientY;
    lastMove = now;
    schedule();
  });
  function finishDrag(event: PointerEvent) {
    if (event.pointerId !== pointer) return;
    pointer = null;
    lastInteraction = performance.now();
    if (event.type === 'pointercancel' || lastInteraction - lastMove > 70) velocityX = velocityY = 0;
    canvas.classList.remove('dragging');
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    schedule();
  }
  canvas.addEventListener('pointerup', finishDrag);
  canvas.addEventListener('pointercancel', finishDrag);
  canvas.addEventListener('lostpointercapture', finishDrag);

  layout();
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) schedule();
  });
  observer.observe(frame);
  const resize = new ResizeObserver(layout);
  resize.observe(frame);
  const theme = new MutationObserver(layout);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  document.addEventListener('visibilitychange', schedule);
  canvas.addEventListener('webglcontextlost', () => {
    visible = false;
    cancelAnimationFrame(raf);
    observer.disconnect();
    resize.disconnect();
    theme.disconnect();
    controls.hidden = true;
    canvas.removeAttribute('tabindex');
    canvas.setAttribute('aria-hidden', 'true');
    frame.classList.remove('ready');
    frame.dataset.source = 'poster';
  });
  frame.dataset.source = model ? 'remote-glb' : 'fallback';
  canvas.tabIndex = 0;
  canvas.removeAttribute('aria-hidden');
  controls.hidden = false;
  setMotion(autoplay);
  frame.classList.add('ready');
}
