import {MongoMemoryServer} from 'mongodb-memory-server';
import {mkdirSync} from 'node:fs';
mkdirSync('.mongo-data',{recursive:true});
const mongo=await MongoMemoryServer.create({instance:{port:27017,dbPath:'.mongo-data',storageEngine:'wiredTiger',dbName:'airvault'},binary:{version:'7.0.14'}});
console.log('Persistent local MongoDB running: '+mongo.getUri());
for(const s of ['SIGINT','SIGTERM'])process.on(s,async()=>{await mongo.stop({doCleanup:false});process.exit(0)});
