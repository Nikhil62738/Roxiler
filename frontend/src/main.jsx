import React from 'react';import{createRoot}from'react-dom/client';import{BrowserRouter}from'react-router-dom';import{AuthProvider}from'./context/AuthContext';import App from'./App';import'./styles.css';
import {Toaster} from 'react-hot-toast';

async function removeStaleDevelopmentWorkers(){
  if(!import.meta.env.DEV||!('serviceWorker' in navigator))return false;
  const registrations=await navigator.serviceWorker.getRegistrations();
  if(!registrations.length||sessionStorage.getItem('srp:worker-cleanup'))return false;
  await Promise.all(registrations.map((registration)=>registration.unregister()));
  sessionStorage.setItem('srp:worker-cleanup','done');
  window.location.reload();
  return true;
}

removeStaleDevelopmentWorkers().then((reloading)=>{
  if(reloading)return;
  createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter><AuthProvider><App/><Toaster position="top-right"/></AuthProvider></BrowserRouter></React.StrictMode>);
}).catch((error)=>{
  console.error('Could not clear an old development service worker:',error);
  createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter><AuthProvider><App/><Toaster position="top-right"/></AuthProvider></BrowserRouter></React.StrictMode>);
});
