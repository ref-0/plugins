import { base, merge } from '@ref0/workspace/lint/config';
import { antiSlop, antiSlopEffect, generic, t3code } from '@ref0/workspace/lint/plugins';
import { defineConfig } from 'vite-plus';

// The shared format and lint settings from `@ref0/workspace`. No `staged` block and no pre-commit
// hook: ref0 writes this repo's files, so a format pass would drift from its generator.
export default defineConfig({
  fmt: base.fmt,
  // The shared rules name each of these plugins' rules, so each repo registers them.
  lint: merge(base.lint, { jsPlugins: [antiSlop, antiSlopEffect, t3code, generic] }),
});
