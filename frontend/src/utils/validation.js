import {z} from 'zod';
export const passwordPattern=/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;
export const passwordHint='8–16 characters, with at least one uppercase letter and one special character.';
export const loginSchema=z.object({email:z.string().trim().email('Enter a valid email address'),password:z.string().min(1,'Password is required')});
export const registrationSchema=z.object({name:z.string().trim().min(20,'Use at least 20 characters').max(60,'Use no more than 60 characters'),email:z.string().trim().email('Enter a valid email address'),address:z.string().trim().max(400,'Use no more than 400 characters'),password:z.string().min(8).max(16).regex(/[A-Z]/,'Include an uppercase letter').regex(/[^A-Za-z0-9]/,'Include a special character')});
