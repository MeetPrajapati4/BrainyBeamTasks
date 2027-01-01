import mongoose from 'mongoose';
import {User} from '../server/models/User.js';
const email=process.argv[2];if(!email)throw Error('Usage: npm run admin -- registered-email');
await mongoose.connect(process.env.MONGODB_URI);
const user=await User.findOneAndUpdate({email:email.toLowerCase()},{$set:{role:'admin'}});console.log(user?'Admin role granted':'Register this account first');await mongoose.disconnect();
