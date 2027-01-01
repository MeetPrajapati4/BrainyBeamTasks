import jwt from 'jsonwebtoken';
import {User} from '../models/User.js';
import {env} from '../config/env.js';
export async function authenticate(req,res,next){try{const token=req.headers.authorization?.split(' ');if(token?.[0]!=='Bearer')throw Error();const claims=jwt.verify(token[1],env.JWT_SECRET,{algorithms:['HS256']});req.user=await User.findById(claims.sub);if(!req.user)throw Error();next()}catch{res.status(401).json({error:'Please sign in again.'})}}
