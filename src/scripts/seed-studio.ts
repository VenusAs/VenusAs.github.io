import records from '../data/seed-logistics.json';

type Sample = (typeof records.samples)[number] & { passed: boolean; manual: boolean; };
const prepare = (row: typeof records.samples[number]): Sample =>
  ({...row,passed:!row.reason,manual:false});

export function mount() {
  const zh = document.documentElement.lang.startsWith('zh');
  const t = (cn:string,en:string) => zh ? cn : en;
  const q = <T extends HTMLElement=HTMLElement>(id:string) => document.getElementById(id) as T;
  const button = (id:string) => q<HTMLButtonElement>(id);
  const quotas: Record<string,number> = records.scenes;
  const scenes = Object.keys(quotas);
  const names = ['Tracking','Split shipment','Stalled tracking','Arrival time'];
  const name = (scene:string) => zh ? scene : names[scenes.indexOf(scene)];
  const target = Object.values(quotas).reduce((a,b)=>a+b,0);
  const el = (tag:string,content:string,cls='') => {
    const node = document.createElement(tag);
    node.className=cls;
    node.textContent=content;
    return node;
  };
  let rows = records.samples.map(prepare);
  let active = rows[0];
  let filter = 'all';
  const list = () => rows.filter(s=>filter==='all'||s.passed===(filter==='pass'));
  const inScene = (scene:string) => rows.filter(s=>s.scene===scene && s.passed);
  const verdict = (row:Sample) => {
    if (row.manual) return row.passed?t('人工保留','Kept'):t('人工剔除','Removed');
    return row.passed?t('已通过','Passed'):t('已淘汰','Rejected');
  };

  function render(message='') {
    let visible=list();
    if (!visible.length) { filter='all'; visible=list(); }
    if (!visible.includes(active)) active=visible[0];
    const accepted = rows.filter(s=>s.passed).length;
    const rate = Number((accepted*100/rows.length).toFixed(1))+'%';
    q('rate').textContent=rate;
    q('ring').style.setProperty('--pct',rate);
    q('total').textContent=String(rows.length);
    q('approved').textContent=String(accepted);
    q('rejected').textContent=String(rows.length-accepted);
    q('coverage').replaceChildren(...scenes.map(key=>{
      const n=inScene(key).length;
      const item = el('div','');
      const label=el('div',name(key));
      label.append(el('b',n+' / '+quotas[key]));
      const meter=el('div','','meter');
      const bar=el('i','');
      bar.style.width=(100*n/quotas[key])+'%';
      meter.append(bar);
      item.append(label,meter);
      return item;
    }));
    q('shortage').hidden=accepted>=target;
    const canFill = records.reserve.some(s=>inScene(s.scene).length<quotas[s.scene] && !rows.some(r=>r.question===s.question));
    button('refill').disabled=!canFill;
    q('gap').textContent=canFill?t(`还差 ${target-accepted} 条合格回答`,`${target-accepted} answers needed`):
      t('备用记录已用完。可恢复回答或重置示例。','No matching reserves left. Restore an answer or reset.');
    button('download').disabled=accepted===0;
    document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(b=>{
      b.setAttribute('aria-pressed',String(filter===b.dataset.filter));
      b.disabled=(b.dataset.filter==='pass' && !accepted)||(b.dataset.filter==='fail' && accepted===rows.length);
    });
    const container=q('items');
    container.replaceChildren(...visible.map(row=>{
      const b=document.createElement('button');
      b.type='button';
      b.append(el('strong',row.question),el('small',name(row.scene)+' · '+verdict(row),row.passed?'mint':'coral'));
      if (row===active) b.setAttribute('aria-current','true');
      b.onclick=()=>{active=row;render();container.querySelector<HTMLButtonElement>('[aria-current]')?.focus({preventScroll:true});};
      return b;
    }));
    const selected = container.querySelector('button[aria-current]') as HTMLButtonElement;
    const reveal = () => {
      if (selected.offsetTop < container.scrollTop) container.scrollTop=selected.offsetTop;
      else if (selected.offsetTop+selected.offsetHeight>container.scrollTop+container.clientHeight)
        container.scrollTop=selected.offsetTop+selected.offsetHeight-container.clientHeight;
      if (selected.offsetLeft<container.scrollLeft || selected.offsetLeft+selected.offsetWidth>container.scrollLeft+container.clientWidth)
        container.scrollLeft=selected.offsetLeft;
    };
    reveal();
    const index = visible.indexOf(active);
    q('scene').textContent=name(active.scene)+'　/　'+verdict(active);
    q('position').textContent=(index+1)+' / '+visible.length;
    button('prev').disabled=index===0;
    button('next').disabled=index===visible.length-1;
    const answer=el('p',active.answer,'answer');
    if (active.quote && active.answer.includes(active.quote)) {
      const [before,after]=active.answer.split(active.quote);
      answer.replaceChildren(before,el('mark',active.quote),after);
    }
    const body=q('detail');
    body.replaceChildren(el('h3',active.question),answer);
    if (active.reason) {
      const translated = active.scene==='送达时间'
        ? 'The policy mentions changes to the estimated arrival time, but never mentions road conditions.'
        : 'The reviewer flagged a shortened lookup path and said the missing tracking number was left unexplained.';
      body.append(el('p',t('原审核 · ','Original review · ')+t(active.reason,translated),'reason'));
    }
    body.append(el('h4',t('引用的业务事实','Cited business facts')));
    for (const ref of active.refs) {
      const fact=el('div','','fact');
      fact.append(el('b','F'+(ref+1)),el('span',records.facts[ref]));
      body.append(fact);
    }
    q('status').textContent=message;
    button('remove').hidden=!active.passed;
    button('keep').disabled=active.passed && active.manual;
    button('keep').textContent=active.passed?(active.manual?t('已保留','Kept'):t('保留','Keep')):t('人工保留','Override');
    q('replace-panel')?.remove();
  }

  function keep() {
    const accepted=inScene(active.scene);
    const approve=()=>{
      active.passed=true;
      active.manual=true;
      filter='all';
      render(t('已人工保留','Answer kept'));
    };
    if (active.passed || accepted.length<quotas[active.scene]) {approve();return;}
    q('replace-panel')?.remove();
    const swap=el('div','');
    swap.id='replace-panel';
    swap.append(el('b',t('场景已满。选择要替换的合格回答','This scenario is full. Choose an answer to replace.')));
    for (const other of accepted) {
      const choice=document.createElement('button');
      choice.textContent=other.question;
      choice.onclick=()=>{other.passed=false;other.manual=true;approve();};
      swap.append(choice);
    }
    const cancel=document.createElement('button');
    cancel.textContent=t('取消','Cancel');
    cancel.onclick=()=>{swap.remove();button('keep').focus();};
    swap.append(cancel);
    q('detail').after(swap);
    swap.querySelector('button')?.focus();
  }

  document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(b=>b.onclick=()=>{
    filter=b.dataset.filter||'all';
    active=list()[0];
    render();
  });
  function move(delta:number){
    const visible=list();
    const next=visible[visible.indexOf(active)+delta];
    if (next) {active=next;render();}
  }
  button('prev').onclick=()=>move(-1);
  button('next').onclick=()=>move(1);
  button('remove').onclick=()=>{
    active.passed=false;
    active.manual=true;
    render(t('已剔除，可按场景补齐','Removed. Fill the gap above.'));
  };
  button('keep').onclick=keep;
  button('refill').onclick=()=>{
    let count=0;
    for(const sample of records.reserve) {
      if (inScene(sample.scene).length>=quotas[sample.scene]||rows.some(s=>s.question===sample.question)) continue;
      active=prepare(sample);
      rows.push(active);
      count++;
    }
    filter='all';
    render(t(`已补入 ${count} 条备用回答`,`Added ${count} reserve answer(s)`));
  };
  button('reset').onclick=()=>{
    rows=records.samples.map(prepare);
    active=rows[0];filter='all';
    render(t('已重置','Reset complete'));
  };
  button('download').onclick=()=>{
    const field=(s:string)=>'"'+s.replaceAll('"','""')+'"';
    const data=rows.filter(s=>s.passed).map(s=>[s.question,'',s.answer].map(field).join(','));
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob(['\ufeffinstruction,input,output\r\n'+data.join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'}));
    a.download='seed-studio-logistics.csv';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
  q('inspect').onclick=()=>{filter='all';active=rows[5];render();};
  render();
}
