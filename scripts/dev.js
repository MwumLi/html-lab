const { build } = require('./generate-homepage');
const chokidar = require('chokidar');
const browserSync = require('browser-sync');

const DEMOS_DIR = 'demos';

build();

browserSync.init({
  server: '.',
  port: 3000,
  open: true,
  files: ['index.html', 'style.css'],
});

chokidar.watch(DEMOS_DIR, {
  ignoreInitial: true,
  awaitWriteFinish: { stabilityThreshold: 300 },
}).on('all', (event) => {
  console.log(`[dev] ${event} in demos/ — regenerating homepage`);
  build();
});