// The audio index follows the immutable order of deck 007. Each entry is
// a self-contained clip inside a static file, retrieved with a byte range.
const FrenchAudio=(()=>{
 const files=typeof SOUND_FILES==='undefined'?[]:SOUND_FILES;
 const byWord=new Map(),slots=new Map();
 ORIGINAL_DECK.forEach((c,i)=>{byWord.set(c.word,c);slots.set(c,files[i])});
 const lookup=word=>byWord.get(word);
 const base=c=>ORIGINAL_CARDS.has(c)?c:c?.source==='starter'?lookup(c.word):null;
 const clips=c=>slots.get(base(c));
 const head=c=>["d'accord","d'abord"].includes(c.spoken)?c.spoken:c.word;
 function phrase(c,mask){
  if(mask)return c.word;
  if(ORIGINAL_CARDS.has(c))return c.spoken;
  const a=displayArticle(c);
  return (a?a+(/[’']$/.test(a)?'':' '):'')+c.word;
 }
 function getClip(c,slot){
  const m=clips(c)?.[slot];if(!m)return;
  const [part,from,size]=m;
  const prefix=slot===0?'w':slot===1?'a':'e';
  return {url:'media/'+prefix+String(part).padStart(3,'0')+'.bin',from,size,type:slot>=2?'audio/ogg':'audio/mpeg'};
 }
 const player=new Audio();
 player.preload='auto';
 const recent=new Map();
 let generation=0,active=null,pending=null,objectUrl=null,context=null,node=null;
 function finish(button){
  if(button){button.classList.remove('is-playing');button.removeAttribute('aria-busy')}
  if(active===button)active=null;
 }
 function stop(){
  generation++;
  pending?.abort();pending=null;
  if(node){node.onended=null;node.stop();node=null}
  player.onerror=player.onended=null;player.pause();
  if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=null}
  window.speechSynthesis?.cancel();
  finish(active);
 }
 function device(text,slow,button,n){
  const synth=window.speechSynthesis;
  if(!synth||typeof SpeechSynthesisUtterance!=='function'){
   finish(button);toast('设备没有可用的语音，请联网后再试。');return
  }
  const u=new SpeechSynthesisUtterance(text),v=chooseVoice(frenchVoices(),data.voiceKey);
  u.lang=v?.lang||'fr-FR';u.rate=slow ? .68 : .94;u.pitch=1;
  if(v)u.voice=v;
  u.onend=()=>{if(n===generation)finish(button)};
  u.onerror=e=>{
   if(n!==generation)return;
   finish(button);
   if(!['canceled','interrupted'].includes(e.error))toast('系统朗读暂时不可用，请在设置里切换声音。');
  };
  synth.speak(u);
 }
 async function readClip(clip){
  const {url,from,size}=clip,key=url+'#'+from;
  if(recent.has(key))return recent.get(key);
  const controller=new AbortController();pending=controller;
  const timeout=setTimeout(()=>controller.abort(),9000);
  try{
   const res=await fetch(url,{referrerPolicy:'no-referrer',headers:{Range:'bytes='+from+'-'+(from+size-1)},signal:controller.signal});
   if(!res.ok)throw Error('audio unavailable');
   const bytes=await res.arrayBuffer();
   const result=res.status===206?bytes:bytes.slice(from,from+size);
   if(result.byteLength!==size)throw Error('incomplete audio');
   if(recent.size>=18)recent.delete(recent.keys().next().value);
   recent.set(key,result);return result;
  }finally{
   clearTimeout(timeout);if(pending===controller)pending=null;
  }
 }
 async function play(text,clip,slow,button){
  stop();const n=generation;active=button;
  if(button){button.classList.add('is-playing');button.setAttribute('aria-busy','true')}
  if(data.pronunciationSource==='system'||!clip){device(text,slow,button,n);return}
  const fallback=()=>{
   if(n!==generation)return;
   stop();active=button;
   toast('这段音频暂时无法播放，已切换到系统朗读。');
   device(text,slow,button,generation);
  };
  try{
   // Resume within the tap so Safari can still play after a network wait.
   const AC=window.AudioContext||window.webkitAudioContext;
   if(AC){
    context??=new AC();
    if(context.state!=='running')context.resume().catch(()=>{});
   }
   const bytes=await readClip(clip);
   if(n!==generation)return;
   objectUrl=URL.createObjectURL(new Blob([bytes],{type:clip.type}));
   player.src=objectUrl;player.preservesPitch=true;player.playbackRate=slow ? .76 : 1;
   player.onended=()=>{if(n===generation)finish(button)};
   try{await player.play()}
   catch(error){
    if(n!==generation)return;
    if(!context||context.state!=='running')throw error;
    const decoded=await context.decodeAudioData(bytes.slice(0));
    if(n!==generation)return;
    node=context.createBufferSource();node.buffer=decoded;
    node.playbackRate.value=slow ? .83 : 1;node.connect(context.destination);
    node.onended=()=>{if(n===generation){finish(button);node=null}};
    node.start();
   }
  }catch{fallback()}
 }
 function hasWord(c,withArticle){
  if(data.pronunciationSource==='system')return false;
  const t=withArticle?phrase(c,false):head(c);
  return t===head(c)?!!clips(c)?.[0]:t===base(c)?.spoken&&!!clips(c)?.[1];
 }
 function word(c,button,slow=false,withArticle=false){
  const t=withArticle?phrase(c,false):head(c);
  const withForm=withArticle&&t!==head(c);
  const clip=withForm&&base(c)?.spoken!==t?null:getClip(c,withForm?1:0);
  play(t,clip,slow,button);
 }
 function sentence(c,i,b,slow=false){
  const t=ORIGINAL_CARDS.has(c)?c.examples[i][0]:c.example;
  play(t,ORIGINAL_CARDS.has(c)?getClip(c,i+2):null,slow,b);
 }
 function sample(term,button,slow=false){
  const c=lookup(term);if(c)word(c,button,slow);else play(term,null,slow,button);
 }
 function controls(c,i){
  const row=el('div','example-audio');
  for(const slow of [false,true]){
   const b=el('button','example-listen',slow?'慢读':'听例句');
   b.prepend(soundIcon(slow));b.onclick=()=>sentence(c,i,b,slow);row.append(b);
  }
  return row;
 }
 return {lookup,head,hasWord,word,phrase,sentence,sample,play,controls,stop,available:files.length>0};
})();
