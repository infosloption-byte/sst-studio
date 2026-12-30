import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Content-Type":"application/json"};
const reply=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers:cors});
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return reply(405,{error:"Method not allowed"});
 const url=Deno.env.get("SUPABASE_URL")!,anon=Deno.env.get("SUPABASE_ANON_KEY")!,service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,authorization=req.headers.get("Authorization")||"";
 if(!authorization.startsWith("Bearer "))return reply(401,{error:"Authentication required"});
 const caller=createClient(url,anon,{global:{headers:{Authorization:authorization}}}),{data:{user},error:authError}=await caller.auth.getUser();
 if(authError||!user)return reply(401,{error:"Invalid session"});
 const db=createClient(url,service),{data:profile}=await db.from("sst_admin_profiles").select("role,is_active,email").eq("user_id",user.id).maybeSingle();
 if(!profile?.is_active||profile.role!=="owner")return reply(403,{error:"Owner permission required"});
 let body:any;try{body=await req.json()}catch{return reply(400,{error:"Invalid JSON"})}
 const audit=async(action:string,targetId:string|null,targetEmail:string|null,metadata:Record<string,unknown>={})=>{await db.from("sst_security_audit").insert({actor_id:user.id,actor_email:user.email,action,target_user_id:targetId,target_email:targetEmail,metadata})};
 if(body.action==="invite"){
  const email=String(body.email||"").trim().toLowerCase(),role=String(body.role||"admin");
  if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)||!["admin","editor","viewer"].includes(role))return reply(400,{error:"Valid email and role required"});
  const {data,error}=await db.auth.admin.inviteUserByEmail(email,{redirectTo:body.redirectTo});
  if(error||!data.user)return reply(400,{error:error?.message||"Invitation failed"});
  const {error:insertError}=await db.from("sst_admin_profiles").insert({user_id:data.user.id,email,role,invited_by:user.id,mfa_required:true});
  if(insertError){await db.auth.admin.deleteUser(data.user.id);return reply(500,{error:"Admin profile creation failed"});}
  await audit("admin.invited",data.user.id,email,{role});return reply(200,{ok:true,userId:data.user.id});
 }
 if(body.action==="update-admin"){
  const id=String(body.userId||"");if(!id||id===user.id)return reply(400,{error:"Select another admin"});
  const {data:target}=await db.from("sst_admin_profiles").select("email,role").eq("user_id",id).maybeSingle();if(!target)return reply(404,{error:"Admin not found"});
  const patch:any={updated_at:new Date().toISOString()};if(typeof body.isActive==="boolean")patch.is_active=body.isActive;if(typeof body.mfaRequired==="boolean")patch.mfa_required=body.mfaRequired;if(["admin","editor","viewer"].includes(body.role))patch.role=body.role;
  const {error}=await db.from("sst_admin_profiles").update(patch).eq("user_id",id);if(error)return reply(400,{error:error.message});
  if(body.isActive===false)await db.auth.admin.updateUserById(id,{ban_duration:"876000h"});if(body.isActive===true)await db.auth.admin.updateUserById(id,{ban_duration:"none"});
  await audit("admin.updated",id,target.email,patch);return reply(200,{ok:true});
 }
 if(body.action==="revoke-sessions"){
  const id=String(body.userId||"");const {data:target}=await db.from("sst_admin_profiles").select("email").eq("user_id",id).maybeSingle();if(!target)return reply(404,{error:"Admin not found"});
  const {error}=await db.from("sst_admin_sessions").update({revoked_at:new Date().toISOString()}).eq("user_id",id).is("revoked_at",null);if(error)return reply(400,{error:error.message});
  await db.auth.admin.signOut(id,"global");await audit("admin.sessions_revoked",id,target.email);return reply(200,{ok:true});
 }
 if(body.action==="remove-admin"){
  const id=String(body.userId||"");if(!id||id===user.id)return reply(400,{error:"Cannot remove your own account"});
  const {data:target}=await db.from("sst_admin_profiles").select("email,role").eq("user_id",id).maybeSingle();if(!target)return reply(404,{error:"Admin not found"});if(target.role==="owner")return reply(400,{error:"Owner accounts cannot be removed here"});
  const {error}=await db.auth.admin.deleteUser(id);if(error)return reply(400,{error:error.message});await audit("admin.removed",id,target.email);return reply(200,{ok:true});
 }
 return reply(400,{error:"Unknown action"});
});