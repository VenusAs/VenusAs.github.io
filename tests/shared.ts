// Browser tests intentionally use Playwright's standard isolated context.
// The hero's JavaScript, font, and GLB URLs are real external dependencies.
export { test, expect } from '@playwright/test';
