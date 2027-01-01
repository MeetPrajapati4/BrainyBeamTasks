import {app} from './app.js';
import {env} from './config/env.js';
import {connectDB,disconnectDB} from './config/database.js';
await connectDB();
const server=app.listen(env.PORT,'127.0.0.1',()=>console.log(`API http://127.0.0.1:${env.PORT}`));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(async()=>{await disconnectDB();process.exit(0)}));
