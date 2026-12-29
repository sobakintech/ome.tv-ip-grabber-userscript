import { defineConfig } from 'vite';
import monkey from 'vite-plugin-monkey';

const REPO = 'sobakintech/userscripts';
const FILE = 'ometv-ip-grabber.user.js';
const installUrl = `https://raw.githubusercontent.com/${REPO}/main/ometv-ip-grabber/${FILE}`;

// Version comes from the release tag (e.g. tag `v2` -> `2`); non-release builds are 0.0.0.
const VERSION = process.env.VERSION || '0.0.0';

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    monkey({
      entry: 'src/main.js',
      userscript: {
        name: 'OmeTV IP Grabber',
        version: VERSION,
        namespace: 'sobakintech',
        description:
          "See the IP addresses of strangers on ome.tv.",
        author: 'sobakintech',
        license: 'MIT',
        match: ['*://ome.tv/*', '*://*.ome.tv/*'],
        'run-at': 'document-start',
        grant: 'none',
        homepage: `https://github.com/${REPO}/tree/main/ometv-ip-grabber`,
        supportURL: `https://github.com/${REPO}/issues`,
        downloadURL: installUrl,
        updateURL: installUrl,
      },
      build: {
        fileName: FILE,
        // emit <name>.meta.js next to the bundle for lightweight update checks
        metaFileName: true,
      },
    }),
  ],
});
