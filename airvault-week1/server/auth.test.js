import {test,after} from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import {app} from './app.js';
import {User} from './User.js';
await mongoose.connect('mongodb://127.0.0.1:27017/airvault_week1_test');
const server=app.listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
const base=`http://127.0.0.1:${server.address().port}`;const email=`test-${Date.now()}@example.com`;
async function call(path,body,token){const r=await fetch(base+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},...(body?{body:JSON.stringify(body)}:{})});return {status:r.status,body:await r.json()}}
test('register, login, profile and role boundaries',async()=>{
assert.equal((await call('/api/health')).status,200);
assert.equal((await call('/api/me')).status,401);
assert.equal((await call('/api/auth/register',{email,password:'short'})).status,400);
const data={name:'Test Trade',email,password:'Strong-test-pass9',role:'admin'};
const registered=await call('/api/auth/register',data);assert.equal(registered.status,201);assert.equal(registered.body.user.role,'user');assert.equal(registered.body.user.password,undefined);
assert.equal((await call('/api/auth/register',data)).status,409);
assert.equal((await call('/api/auth/login',{email,password:'incorrect-pass'})).status,401);
const login=await call('/api/auth/login',data);assert.equal(login.status,200);
assert.equal((await call('/api/me',null,login.body.token)).body.email,email);
assert.equal((await call('/api/admin',null,login.body.token)).status,403);
const rejectedUser=await call('/api/auth/admin-login',data);assert.equal(rejectedUser.status,403);assert.equal(rejectedUser.body.token,undefined);
await User.updateOne({email},{$set:{role:'admin'}});
const rejectedAdmin=await call('/api/auth/login',data);assert.equal(rejectedAdmin.status,403);assert.equal(rejectedAdmin.body.token,undefined);
assert.equal((await call('/api/auth/admin-login',{email,password:'incorrect-pass'})).status,401);
const adminLogin=await call('/api/auth/admin-login',data);assert.equal(adminLogin.status,200);
assert.equal((await call('/api/admin',null,adminLogin.body.token)).status,200);
assert.equal((await call('/api/me',null,'bad-token')).status,401);
});
after(async()=>{await User.deleteOne({email});await mongoose.disconnect();await new Promise(r=>server.close(r))});
