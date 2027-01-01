import {Router} from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {User} from '../models/User.js';
import {env} from '../config/env.js';
export const authRoutes=Router();
const profile=u=>({id:u.id,name:u.name,email:u.email,role:u.role});
const session=u=>({user:profile(u),token:jwt.sign({sub:u.id},env.JWT_SECRET,{expiresIn:'1h',algorithm:'HS256'})});
authRoutes.post('/:action',async(req,res,next)=>{try{
 const {name,email,password}=req.body;
 if(typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email)||email.length>254||typeof password!=='string'||Buffer.byteLength(password)>72||password.length<8)return res.status(400).json({error:'Enter a valid email and password (8-72 bytes).'});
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
