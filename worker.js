// Cloudflare Worker: secure Gemini API proxy for SCI-MIND AI
// Add GEMINI_API_KEY as a Worker Secret. Never put the key in GitHub/frontend.
const cors = {
 "Access-Control-Allow-Origin": "*",
 "Access-Control-Allow-Methods": "POST, OPTIONS",
 "Access-Control-Allow-Headers": "Content-Type"
};
export default {
 async fetch(request, env) {
  if (request.method === "OPTIONS") return new Response(null,{headers:cors});
  const headers={"Content-Type":"application/json",...cors};
  if (new URL(request.url).pathname !== "/chat") return new Response(JSON.stringify({error:"Use the /chat endpoint."}),{status:404,headers});
  if (request.method !== "POST") return new Response(JSON.stringify({error:"POST required."}),{status:405,headers});
  if (!env.GEMINI_API_KEY) return new Response(JSON.stringify({error:"Server setup incomplete: GEMINI_API_KEY secret is missing."}),{status:503,headers});
  try {
   const body=await request.json();
   const prompt=String(body.prompt||"").slice(0,8000);
   if(!prompt.trim()) return new Response(JSON.stringify({error:"Please enter a question."}),{status:400,headers});
   const system=`You are SCI-MIND AI, a friendly and careful CBSE/NCERT study tutor for ${body.grade||"Class 11/12"}. Subject: ${String(body.subject||"").slice(0,80)}. Topic: ${String(body.topic||"").slice(0,160)}. Mode: ${String(body.mode||"tutor")}. Explain accurately in accessible ${body.mode==="tutor"?"student-friendly": "structured teaching"} language. If bilingual is requested in the user's prompt, provide English and Hindi. Use headings, examples, step-by-step reasoning and board-answer keywords where relevant. Never claim AI-generated questions are official previous-year questions. If syllabus inclusion is uncertain, tell the student to verify the current CBSE session syllabus. Add one short, clean, relatable daily-life joke only when it naturally fits; never interrupt the explanation with many jokes.`;
   const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(env.GEMINI_API_KEY),{
    method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({system_instruction:{parts:[{text:system}]},contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{temperature:0.65,maxOutputTokens:4000,thinkingConfig:{thinkingBudget:0}}})
   });
   const data=await response.json();
   if(!response.ok) return new Response(JSON.stringify({error:data.error?.message||"Gemini service returned an error."}),{status:502,headers});
   const text=data.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("\n")||"No response generated.";
   return new Response(JSON.stringify({text}),{headers});
  } catch(e) { return new Response(JSON.stringify({error:"Request failed: "+e.message}),{status:500,headers}); }
 }
};
