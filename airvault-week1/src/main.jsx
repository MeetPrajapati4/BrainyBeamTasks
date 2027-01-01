import React from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom';
import {AuthProvider} from '@airvault/auth';
import {Header,Footer} from '@airvault/shared-ui';
import {Home,About} from '@airvault/public-website';
import {UserLogin,Register,UserDashboard} from '@airvault/user-panel';
import {AdminLogin,AdminDashboard} from '@airvault/web-admin';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@airvault/shared-ui/styles.css';
function App(){return <AuthProvider><BrowserRouter><Header/><main><Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/about" element={<About/>}/>
  <Route path="/login" element={<UserLogin/>}/>
  <Route path="/register" element={<Register/>}/>
  <Route path="/account" element={<UserDashboard/>}/>
  <Route path="/admin" element={<AdminLogin/>}/>
  <Route path="/admin/dashboard" element={<AdminDashboard/>}/>
  <Route path="*" element={<section className="categories"><h1>Page not found</h1><Link to="/">Back home</Link></section>}/>
</Routes></main><Footer/></BrowserRouter></AuthProvider>}
createRoot(document.getElementById('root')).render(<App/>);
