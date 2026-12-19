const languages = [
 ["en","English"],["hi","Hindi"],["te","Telugu"],["ta","Tamil"],["kn","Kannada"],["ml","Malayalam"],["bn","Bengali"],["mr","Marathi"],["gu","Gujarati"],["pa","Punjabi"],["ur","Urdu"],["es","Spanish"],["fr","French"],["de","German"],["it","Italian"],["pt","Portuguese"],["ru","Russian"],["ja","Japanese"],["ko","Korean"],["zh","Chinese"],["ar","Arabic"],["tr","Turkish"],["nl","Dutch"],["id","Indonesian"],["th","Thai"],["vi","Vietnamese"]
];
const source=document.querySelector("#sourceLang"), target=document.querySelector("#targetLang");
for(const [code,name] of languages){source.add(new Option(name,code));target.add(new Option(name,code));}
source.value="en";target.value="te";
const input=document.querySelector("#sourceText"), output=document.querySelector("#translatedText"), button=document.querySelector("#translateBtn"), message=document.querySelector("#message"), status=document.querySelector("#status");
input.addEventListener("input",()=>document.querySelector("#charCount").textContent=`${input.value.length} / 5000`);
document.querySelector("#swapBtn").onclick=()=>{const old=source.value;source.value=target.value;target.value=old;const a=input.value;input.value=output.value;output.value=a;input.dispatchEvent(new Event("input"));};
document.querySelector("#clearBtn").onclick=()=>{input.value="";output.value="";input.dispatchEvent(new Event("input"));message.textContent="";status.textContent="Ready";};
button.onclick=async()=>{
 const text=input.value.trim();message.textContent="";
 if(!text){message.textContent="Please enter some text to translate.";input.focus();return;}
 if(source.value===target.value){output.value=text;message.textContent="Source and target languages are the same.";return;}
 button.disabled=true;button.textContent="Translating…";status.textContent="Working";
 try{
   const url=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(source.value)}|${encodeURIComponent(target.value)}`;
   const response=await fetch(url);if(!response.ok)throw new Error("Translation service is unavailable.");
   const data=await response.json();
   if(data.responseStatus!==200)throw new Error(data.responseDetails||"Could not translate this text.");
   output.value=data.responseData?.translatedText||"";
   if(!output.value)throw new Error("No translation was returned.");
   status.textContent="Translated";
 }catch(error){message.textContent=error.message+" Please try again.";status.textContent="Error";}
 finally{button.disabled=false;button.innerHTML='Translate text <span>→</span>';}
};
document.querySelector("#copyBtn").onclick=async()=>{if(!output.value)return message.textContent="Nothing to copy.";try{await navigator.clipboard.writeText(output.value);message.style.color="#059669";message.textContent="Translation copied.";setTimeout(()=>{message.textContent="";message.style.color="";},1800);}catch{message.textContent="Clipboard access is unavailable.";}}; 
function speak(text,lang){if(!text.trim())return; if(!("speechSynthesis" in window)){message.textContent="Text-to-speech is not supported in this browser.";return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;speechSynthesis.speak(u);}
document.querySelector("#listenSource").onclick=()=>speak(input.value,source.value);
document.querySelector("#listenResult").onclick=()=>speak(output.value,target.value);