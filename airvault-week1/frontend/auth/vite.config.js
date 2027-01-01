import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';
export default defineConfig({build:{lib:{entry:fileURLToPath(new URL('./src/index.jsx',import.meta.url)),formats:['es'],fileName:'index'},rollupOptions:{external:id=>!id.startsWith('.')&&!id.startsWith('/')&&!/^[A-Za-z]:/.test(id)}}});
