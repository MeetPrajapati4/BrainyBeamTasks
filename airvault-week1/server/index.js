import mongoose from 'mongoose';
import {app} from './app.js';
await mongoose.connect(process.env.MONGODB_URI);
const server=app.listen(4000,'127.0.0.1',()=>console.log('API http://127.0.0.1:4000'));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(async()=>{await mongoose.disconnect();process.exit(0)}));
