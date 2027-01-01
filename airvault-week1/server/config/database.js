import mongoose from 'mongoose';
import {env} from './env.js';
export async function connectDB(uri=env.MONGODB_URI){return mongoose.connect(uri,{serverSelectionTimeoutMS:5000});}
export async function disconnectDB(){await mongoose.disconnect();}
