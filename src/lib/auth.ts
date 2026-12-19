import { cookies } from 'next/headers';
import { randomBytes, createHash } from 'crypto';
import bcrypt from 'bcryptjs';
import { db } from './db';
export type User = { id: number; name: string; email: string; role: 'admin'|'customer' };
export const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');
export async function createSession(userId: number) { const token=randomBytes(32).toString('hex'); const expires=new Date(Date.now()+1000*60*60*24*14); await db.query('INSERT INTO sessions (user_id, token_hash, expires_at) VALUES ($1,$2,$3)',[userId,hashToken(token),expires]); (await cookies()).set('rawasy_session',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',expires}); }
export async function getUser(): Promise<User|null> { const token=(await cookies()).get('rawasy_session')?.value; if(!token)return null; const r=await db.query('SELECT u.id,u.name,u.email,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>NOW()',[hashToken(token)]); return r.rows[0]??null; }
export async function requireAdmin(){ const u=await getUser(); if(!u||u.role!=='admin') throw new Error('UNAUTHORIZED'); return u; }
export async function login(email:string,password:string){const r=await db.query('SELECT id,password_hash FROM users WHERE lower(email)=lower($1)',[email]); const u=r.rows[0]; if(!u||!await bcrypt.compare(password,u.password_hash))return null; await createSession(u.id); return u.id;}
export async function logout(){const token=(await cookies()).get('rawasy_session')?.value; if(token)await db.query('DELETE FROM sessions WHERE token_hash=$1',[hashToken(token)]); (await cookies()).delete('rawasy_session');}
