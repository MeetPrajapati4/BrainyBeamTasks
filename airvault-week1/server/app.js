import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {User} from './User.js';
export const app=express();
if(!process.env.JWT_SECRET || process.env.JWT_SECRET.length<32) throw Error('JWT_SECRET must contain at least 32 characters');
app.disable('x-powered-by');
app.use(cors({origin:(process.env.ORIGINS||'http://localhost:5173,http://127.0.0.1:5173').split(',')}));
app.use(express.json({limit:'12kb'}));
app.use('/api',rateLimit({windowMs:60000,limit:100}));
app.get('/api/health',(req,res)=>res.status(mongoose.connection.readyState===1?200:503).json({status:mongoose.connection.readyState===1?'ok':'unavailable',database:'mongodb'}));
app.use('/api/auth',rateLimit({windowMs:900000,limit:20}));
const profile=u=>({id:u.id,name:u.name,email:u.email,role:u.role});
const session=u=>({user:profile(u),token:jwt.sign({sub:u.id},process.env.JWT_SECRET,{expiresIn:'1h',algorithm:'HS256'})});
app.post('/api/auth/:action',async(req,res,next)=>{try{
 const {name,email,password}=req.body;
 if(typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email)||email.length>254||typeof password!=='string'||Buffer.byteLength(password)>72||password.length<8)return res.status(400).json({error:'Enter a valid email and password (8–72 bytes).'});
 const normalized=email.trim().toLowerCase();
 if(req.params.action==='register'){
 if(typeof name!=='string'||!name.trim()||name.length>100)return res.status(400).json({error:'Name is required (maximum 100 characters).'});
 const user=await User.create({name:name.trim(),email:normalized,password:await bcrypt.hash(password,12),role:'user'});return res.status(201).json(session(user));}
 if(!['login','admin-login'].includes(req.params.action))return res.status(404).json({error:'Not found'});
 const user=await User.findOne({email:normalized}).select('+password');
 if(!user||!await bcrypt.compare(password,user.password))return res.status(401).json({error:'Invalid email or password.'});
 const expectedRole=req.params.action==='admin-login'?'admin':'user';
 if(user.role!==expectedRole)return res.status(403).json({error:expectedRole==='admin'?'This sign-in is for administrators only.':'Please use the admin sign-in page.'});
 res.json(session(user));
}catch(e){next(e)}});
async function authenticate(req,res,next){try{const token=req.headers.authorization?.split(' ');if(token?.[0]!=='Bearer')throw Error();const claims=jwt.verify(token[1],process.env.JWT_SECRET,{algorithms:['HS256']});req.user=await User.findById(claims.sub);if(!req.user)throw Error();next()}catch{res.status(401).json({error:'Please sign in again.'})}}
app.get('/api/me',authenticate,(req,res)=>res.json(profile(req.user)));
app.get('/api/admin',authenticate,(req,res)=>req.user.role==='admin'?res.json({message:'Admin access verified',user:profile(req.user)}):res.status(403).json({error:'Admin access required.'}));
app.use((req,res)=>res.status(404).json({error:'Not found'}));
app.use((err,req,res,next)=>res.status(err.code===11000?409:err.status===400?400:500).json({error:err.code===11000?'Email already registered.':err.status===400?'Invalid request.':'Server error.'}));
