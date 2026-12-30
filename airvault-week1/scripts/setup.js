import {existsSync,writeFileSync} from 'node:fs';
import {randomBytes} from 'node:crypto';
if(!existsSync('.env'))writeFileSync('.env',`MONGODB_URI=mongodb://127.0.0.1:27017/airvault\nJWT_SECRET=${randomBytes(48).toString('hex')}\n`);
console.log('Local configuration ready. Run npm run mongo, then npm run dev in another terminal.');
