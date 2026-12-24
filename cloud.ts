import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL;
const key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const cloudConfigured=Boolean(url&&key);
export const supabase=cloudConfigured?createClient(url,key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
export type CloudProject={id:string;title:string;description:string;updated_at:string};
export type CloudScene={id:string;project_id:string;scene_number:number;title:string;script:string;visual_prompt:string;duration_seconds:number};
export async function listProjects(){if(!supabase)throw Error('Supabase not configured');const {data,error}=await supabase.from('projects').select('id,title,description,updated_at').order('updated_at',{ascending:false});if(error)throw error;return data as CloudProject[];}
export async function createProject(title:string){if(!supabase)throw Error('Supabase not configured');const {data:{user},error:authError}=await supabase.auth.getUser();if(authError||!user)throw Error('Please sign in');const {data,error}=await supabase.from('projects').insert({user_id:user.id,title}).select('id,title,description,updated_at').single();if(error)throw error;return data as CloudProject;}
export async function getScenes(projectId:string){if(!supabase)throw Error('Supabase not configured');const {data,error}=await supabase.from('scenes').select('id,project_id,scene_number,title,script,visual_prompt,duration_seconds').eq('project_id',projectId).order('scene_number');if(error)throw error;return data as CloudScene[];}
export async function saveScene(projectId:string,scene:{id?:string;scene_number:number;title:string;script:string;visual_prompt:string;duration_seconds:number}){if(!supabase)throw Error('Supabase not configured');const payload={project_id:projectId,scene_number:scene.scene_number,title:scene.title,script:scene.script,visual_prompt:scene.visual_prompt,duration_seconds:scene.duration_seconds};const {data,error}=await supabase.from('scenes').upsert(payload,{onConflict:'project_id,scene_number'}).select().single();if(error)throw error;return data;}
