import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const reply=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json","cache-control":"no-store"}});
Deno.serve(async(req:Request)=>{
  if(req.method!=="GET") return reply(405,{error:"Method not allowed"});
  const expected="info.sloption@gmail.com";
  const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const {data:owners,error:lookupError}=await db.from("sst_admin_profiles").select("user_id").eq("role","owner").limit(1);
  if(lookupError)return reply(500,{error:"Could not verify owner bootstrap state"});
  if(owners?.length)return reply(409,{error:"An SST owner is already configured"});
  const {data:listed,error:listError}=await db.auth.admin.listUsers({page:1,perPage:1000});
  if(listError)return reply(500,{error:"Could not check the owner account"});
  let authUser=listed.users.find(u=>u.email?.toLowerCase()===expected);
  if(!authUser){const {data,error}=await db.auth.admin.inviteUserByEmail(expected);if(error||!data.user)return reply(400,{error:error?.message||"Owner invitation failed"});authUser=data.user;}
  const {error:profileError}=await db.from("sst_admin_profiles").upsert({user_id:authUser.id,email:expected,display_name:"SST Owner",role:"owner",is_active:true,mfa_required:true},{onConflict:"user_id"});
  if(profileError)return reply(500,{error:"Could not create the owner profile"});
  await db.from("sst_security_audit").insert({actor_id:authUser.id,actor_email:expected,action:"owner.bootstrap",target_user_id:authUser.id,target_email:expected,metadata:{method:"single-owner-bootstrap"}});
  return reply(200,{ok:true,message:"Owner account configured. Check the inbox for the Supabase invitation email.",email:expected});
});