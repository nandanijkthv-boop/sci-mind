const subjects=[["Physics","⚛️","Mechanics, electricity, optics"],["Chemistry","🧪","Atoms, reactions, organic chemistry"],["Mathematics","📐","Algebra, calculus, probability"],["Biology","🧬","Cells, genetics, ecology"],["Informatics Practices","💻","Python, SQL, data handling"],["Physical Education","🏃","Fitness, sports science"],["Yoga","🧘","Asana, pranayama, wellness"],["English","📖","Literature, writing, grammar"]];
const $=id=>document.getElementById(id);const subjectCards=$("subjectCards");
subjects.forEach(([n,e,d])=>{let el=document.createElement("div");el.className="subject";el.innerHTML=`<div class="emoji">${e}</div><b>${n}</b><small>${d}</small>`;el.onclick=()=>{go("tutor");$("tutorSubject").value=n;$("tutorTopic").focus()};subjectCards.append(el);["tutorSubject","visualSubject","examSubject"].forEach(id=>{let o=document.createElement("option");o.textContent=n;$ (id).append(o)})});
function go(view){document.querySelectorAll(".view").forEach(x=>x.classList.toggle("active",x.id===view));document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.view===view));$("pageTitle").textContent=({home:"Dashboard",tutor:"AI Tutor",classroom:"Visual Classroom",exam:"Board Exam Centre",jokes:"Fun Break"})[view];window.scrollTo(0,0)}
document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>go(b.dataset.view));document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));$("classPick").onchange=()=>{document.querySelectorAll(".muted").forEach(()=>{});};
$("themeBtn").onclick=()=>document.body.classList.toggle("dark");
let lastAnswer="",lastLesson="",lastExam="";

async function callAI(message, subject, topic, mode) {
  const base = "http://localhost:11434";

  const systemMessage = `
You are SCI-MIND AI, a friendly CBSE Class 11 and 12 tutor.

Student's class: ${$("classPick").value}
Subject: ${subject}
Topic: ${topic}
Learning mode: ${mode}

Explain concepts clearly and step by step.
Use NCERT-aligned explanations.
Include examples from daily life.
For exam preparation, include important points and model answers.
Use simple English and Hindi when helpful.
Never pretend an AI-generated question is an official previous-year question.
  `;

  const response = await fetch(base + "/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "qwen2.5:7b",
      messages: [
        { role: "system", content: systemMessage },
        { role: "user", content: message }
      ],
      stream: false
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Ollama connection failed");
  }

  return data.message?.content || "No answer returned.";
}

function showLoading(el,msg){$(el).textContent=msg}
$("askBtn").onclick=async()=>{let q=$("prompt").value.trim();if(!q)return alert("Write your question first.");showLoading("answer","Connecting to SCI-MIND AI…");try{lastAnswer=await callAI(q,$("tutorSubject").value,$("tutorTopic").value,"tutor");$("answer").textContent=lastAnswer}catch(e){$("answer").textContent="Could not connect: "+e.message+"\n\nCheck that the Cloudflare Worker is deployed, its Gemini API key secret is set, and its URL is correct."}};
$("makeLesson").onclick=async()=>{let topic=$("visualTopic").value.trim();if(!topic)return alert("Enter a chapter or concept.");$("lessonOut").textContent="Creating your lesson storyboard…";try{lastLesson=await callAI("Create a 5-scene teaching storyboard for this topic. For each scene include: visual/animation direction, whiteboard content, 3D-style model idea, simple explanation, English narration and Hindi narration. Finish with 3 recap questions. Do not claim to create an actual video file.",$("visualSubject").value,topic,"visual");$("lessonOut").innerHTML="";lastLesson.split(/\n(?=Scene\s*\d|SCENE\s*\d)/i).forEach((part,i)=>{let d=document.createElement("div");d.className="lesson-scene";d.innerHTML=`<div class="scene-no">LESSON SCENE ${i+1}</div><p></p>`;d.querySelector("p").textContent=part;$("lessonOut").append(d)})}catch(e){$("lessonOut").textContent="Could not connect: "+e.message}};
$("makeExam").onclick=async()=>{let topic=$("examTopic").value.trim();if(!topic)return alert("Enter a chapter.");$("examOut").textContent="Preparing board practice…";try{lastExam=await callAI("Create "+$("examType").value+" for CBSE "+$("classPick").value+". Use NCERT-aligned concepts, clear marking points and model answers. Do not invent claims that questions are official PYQs. Clearly label these as AI-generated practice.",$("examSubject").value,topic,"exam");$("examOut").textContent=lastExam}catch(e){$("examOut").textContent="Could not connect: "+e.message}};
function speak(text){if(!text)return;if(!("speechSynthesis"in window))return alert("Speech is not supported in this browser.");speechSynthesis.cancel();let parts=text.match(/.{1,850}(\s|$)/g)||[text];parts.forEach(p=>{let u=new SpeechSynthesisUtterance(p);u.lang=/[\u0900-\u097F]/.test(p)?"hi-IN":"en-IN";speechSynthesis.speak(u)})}
$("speakAnswer").onclick=()=>speak(lastAnswer);$("speakLesson").onclick=()=>speak(lastLesson);$("speakExam").onclick=()=>speak(lastExam);
const jokes=[["⏰","My alarm clock and I have a toxic relationship. It keeps shouting, and I keep ignoring it!","Mere alarm aur mere beech ajeeb rishta hai. Woh chillata rehta hai aur main ignore karti rehti hoon!"],["📱","I picked up my phone for five minutes. Two hours later, I was still researching absolutely nothing!","Phone paanch minute ke liye uthaya tha. Do ghante baad bhi main kuch khaas nahi dekh rahi thi!"],["📚","Homework is like a software update. It always appears when you have other plans!","Homework software update jaisa hai—hamesha tab aata hai jab kuch aur karna ho!"],["🛏️","My bed and I are perfect for each other. The only problem is my alarm clock!","Mera bed aur main ekdum perfect hain. Bas alarm clock beech mein aa jaata hai!"],["🧠","I told my brain to focus. It opened 27 unrelated tabs!","Maine dimaag ko focus karne bola. Usne 27 alag-alag thoughts khol diye!"]];let ji=0;function renderJoke(){let j=jokes[ji];$("jEmoji").textContent=j[0];$("jEnglish").textContent=j[1];$("jHindi").textContent=j[2]}$("jNext").onclick=()=>{ji=(ji+1)%jokes.length;renderJoke()};$("jSpeak").onclick=()=>speak($("jEnglish").textContent+". "+$("jHindi").textContent);renderJoke();
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"));
