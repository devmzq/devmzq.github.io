import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  // Absolute asset paths, so that 404.html also works for addresses such as /a/b.
  plugins: [sveltekit({ adapter: adapter(), paths: { relative: false } })],
  css: {
    preprocessorOptions: {
      // Bootstrap still uses older Sass features; this hides those warnings.
      scss: {
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function']
      }
    }
  }
});
