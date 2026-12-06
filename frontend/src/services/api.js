import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000/api'});
api.interceptors.request.use((config)=>{const token=localStorage.getItem('srp_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config;});
api.interceptors.response.use((response)=>response,(error)=>{if(error.response?.status===401&&localStorage.getItem('srp_token')){localStorage.removeItem('srp_token');window.dispatchEvent(new Event('srp:unauthorized'));}return Promise.reject(error);});
export function messageOf(error){return error.response?.data?.error||error.response?.data?.message||'Something went wrong. Please try again.';}
export default api;
