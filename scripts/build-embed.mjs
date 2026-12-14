import fs from 'node:fs';

const globalThreePlugin = {
  name: 'global-three',
  setup(build) {
    build.onResolve({ filter: /^three$/ }, () => ({
      path: 'three',
      namespace: 'global-three',
    }));
    build.onLoad({ filter: /.*/, namespace: 'global-three' }, () => ({
      contents: 'module.exports = window.THREE;',
      loader: 'js',
    }));
  },
};

const jsRes = await Bun.build({
  entrypoints: ['./src/embed-entry.js'],
  outdir: './embed',
  naming: 'dirt-town-embed.min.js',
  target: 'browser',
  format: 'iife',
  minify: true,
  plugins: [globalThreePlugin],
});

if (!jsRes.success) {
  console.error('JS build failed:', jsRes.logs);
  process.exit(1);
}

const cssRes = await Bun.build({
  entrypoints: ['./src/style.css'],
  outdir: './embed',
  naming: 'dirt-town-embed.min.css',
  minify: true,
});

if (!cssRes.success) {
  console.error('CSS build failed:', cssRes.logs);
  process.exit(1);
}

const jsSize = fs.statSync('./embed/dirt-town-embed.min.js').size;
const cssSize = fs.statSync('./embed/dirt-town-embed.min.css').size;
console.log(`Built embed/dirt-town-embed.min.js (${(jsSize / 1024).toFixed(1)} KB)`);
console.log(`Built embed/dirt-town-embed.min.css (${(cssSize / 1024).toFixed(1)} KB)`);
