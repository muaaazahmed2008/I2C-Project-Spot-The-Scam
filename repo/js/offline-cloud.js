window.scoutCloud=async(action,data={})=>{
 if(action==='session'||action==='signout'||action==='save')return null;
 if(action==='signup'||action==='signin')throw new Error('Offline file: use Continue as a guest. Secure accounts are available in the hosted version.');
 if(action==='coach')return {ok:true,answer:'Scout: check the real sender domain, look for urgency and unusual payments, never share passwords or OTPs, and verify requests through a trusted contact.'};
 if(action==='mission'){
  const counts={phish:10,sites:3,mal:5,chat:4};
  const cases=window.MissionGenerator.take(data.module,data.difficulty,counts[data.module]);
  return {ok:true,cases};
 }
};window.spotTheScamAI={generate:difficulty=>scoutCloud('mission',{module:'phish',difficulty}),training:data=>scoutCloud('mission',data),ask:data=>scoutCloud('coach',data)};
