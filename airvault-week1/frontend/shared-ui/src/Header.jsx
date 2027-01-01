import React,{useContext} from 'react';
import {Link} from 'react-router-dom';
import {Auth} from '@airvault/auth';
export function Header(){const {user,logout}=useContext(Auth);return <header><Link className="brand" to="/">â—ˆ AirVault<span>TRADE SUPPLY</span></Link><nav><Link to="/">Home</Link><Link to="/about">About</Link>{user?<><Link to={user.role==='admin'?'/admin/dashboard':'/account'}>My account</Link>{user.role==='admin'&&<Link to="/admin/dashboard">Admin</Link>}<button className="btn btn-outline-light" onClick={logout}>Sign out</button></>:<Link className="btn btn-light" to="/login">Trade sign in â†—</Link>}</nav></header>}
