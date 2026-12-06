import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as users from '../repositories/users.js';
import { HttpError } from '../utils/http.js';
export async function register(data){const exists=await users.findByEmail(data.email);if(exists)throw new HttpError(409,'An account with this email already exists');const id=await users.createUser({...data,password:await bcrypt.hash(data.password,12),role:'USER'});return {token:issue({id,role:'USER'}),user:await users.findById(id)};}
export async function login({email,password}){const user=await users.findByEmail(email);if(!user||!await bcrypt.compare(password,user.password))throw new HttpError(401,'Email or password is incorrect');return{token:issue(user),user:await users.findById(user.id)};}
function issue(user){return jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'7d'});}
export async function changePassword(userId,{currentPassword,newPassword}){const hash=await users.passwordHash(userId);if(!hash||!await bcrypt.compare(currentPassword,hash))throw new HttpError(400,'Current password is incorrect');await users.setPassword(userId,await bcrypt.hash(newPassword,12));}
export async function updateProfile(userId,data){const existing=await users.findByEmail(data.email);if(existing&&existing.id!==userId)throw new HttpError(409,'That email address is already in use');return users.updateProfile(userId,data);}
