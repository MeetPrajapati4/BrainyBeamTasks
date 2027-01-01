import React,{createContext,useState,useCallback} from 'react';
export const Auth=createContext(null);
export function AuthProvider({children}){const [session,setSession]=useState(null);const logout=useCallback(()=>setSession(null),[]);return <Auth.Provider value={{user:session?.user,token:session?.token,setSession,logout}}>{children}</Auth.Provider>}
