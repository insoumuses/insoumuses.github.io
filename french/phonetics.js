// Use the supplied transcription as the constraint. Never infer an IPA from spelling.
const Phonetics=(()=>{
 const sounds={
  'ks':['先发一个很短的 /k/，立刻接 /s/，中间不加元音。','taxi','expliquer'],
  'ɡz':['先发 /ɡ/，再接一个声带振动的 /z/，两个音紧挨着读。','examen','exercice'],
  'ɛi':['这个词的两个元音都要读出来。先张口发 /ɛ/，再把嘴角拉开，发 /i/。','pays','paysage'],
  'ij':['先清楚地发 /i/，然后舌面微抬，顺势带出 /j/。比较 fille /fij/ 和 ville /vil/。','fille','famille'],
  'wɛ̃':['从圆唇快速滑到 /ɛ̃/，气流同时通过口鼻。最后不用再发 n。','loin','moins'],
  'waj':['先从圆唇滑到 /a/，再迅速接上 /j/，像 voyage 中间的过渡音。','voyage','envoyer'],
  'ɛj':['先张口发 /ɛ/，接着抬起舌面滑向 /j/。','payer','crayon'],
  'ej':['先发 /e/，接着抬起舌面滑向 /j/。','essayer','payer'],
  'a':['嘴巴自然张开，舌尖轻抵下齿，发短而清楚的音。','chat','table'],
  'ɑ':['口腔打开，舌身稍靠后。很多法语使用者也把它读得接近 /a/。','pâte','âge'],
  'i':['嘴角微微向两边展开，舌面前部抬起，保持这个口形。','ici','lit'],
  'y':['先发 /i/，舌头留在前面不动，双唇慢慢收圆。接近普通话的 ü。','tu','rue'],
  'u':['嘴唇收圆，舌身向后抬，接近普通话的“乌”。和 /y/ 比，舌头更靠后。','tout','roue'],
  'e':['嘴角略展开，开口比 /i/ 大一点。保持口形，收尾时别滑向 /i/。','été','café'],
  'ɛ':['从 /e/ 开始，把下巴再放低一点。听听 mère 和 été 里开口的差别。','mère','lait'],
  'ə':['舌头放松，嘴唇稍圆，轻轻带过。语速快时，有些位置的这个音会省去。','je','petit'],
  'ø':['先发 /e/，舌头不动，把嘴唇收圆。和 /œ/ 相比开口更小。','peu','deux'],
  'œ':['先摆出 /ɛ/ 的舌位，再把嘴唇收圆。比 /ø/ 多张开一点。','peur','heure'],
  'o':['嘴唇收成小圆，舌身稍后抬，整个音保持稳定。','eau','beau'],
  'ɔ':['从 /o/ 开始把下巴放低，嘴唇保持圆形。','porte','pomme'],
  'ɑ̃':['下巴放低，舌头稍靠后，让气流同时通过口鼻。末尾不用补 n 或 ng。','dans','temps'],
  'ɔ̃':['圆唇，舌身靠后，让声音从口鼻一起出来。收尾时舌尖不碰上齿。','bon','nom'],
  'ɛ̃':['嘴角稍展开，下巴放松，像发 /ɛ/ 一样让鼻腔也共鸣。末尾不补 n。','pain','matin'],
  'œ̃':['嘴唇稍圆，发 /œ/ 的同时让鼻腔共鸣。法国不少地区把它读得很接近 /ɛ̃/。','un','lundi'],
  'w':['从圆唇的 /u/ 很快滑向后面的元音，中间不停顿。','oui','ouest'],
  'wa':['先收圆嘴唇，立刻滑向 /a/，一口气读完。','moi','voiture'],
  'ɥ':['先摆出 /y/ 的圆唇口形，舌头靠前，迅速滑向后面的元音。','nuit','huit'],
  'j':['从 /i/ 的舌位快速滑过，像“呀”开头的音。音标里的 j 和法语字母 j 读法不同。','bien','fille'],
  'ʁ':['舌尖放松，舌后部靠近小舌，让气流轻轻擦过。保持喉咙放松。','rue','rouge'],
  'ʃ':['嘴唇略向前，舌面前部接近上腭，送出连续气流，声带不振动。','chat','chercher'],
  'ʒ':['先摆出 /ʃ/ 的口形，再让声带振动。把手轻放在喉咙上就能感觉到。','je','jour'],
  'ɲ':['舌面中前部贴住硬腭，气流从鼻腔出来。听起来接近一个连在一起的“尼”音头。','montagne','ligne'],
  'ŋ':['用舌根贴住软腭，气流从鼻腔出去。常见于英语借词的 -ing。','parking','camping'],
  'k':['舌后部抵住软腭再松开，送气要轻，末尾不添元音。','qui','café'],
  'ɡ':['舌后部轻抵软腭再松开，同时让声带振动。','gare','guitare'],
  's':['上下齿稍靠近，气流从舌尖附近擦过，声带不振动。','sac','poisson'],
  'z':['保持 /s/ 的口形，再让声带振动。','maison','zéro'],
  'f':['上齿轻贴下唇，吹出气流，声带放松。','faire','photo'],
  'v':['像发 /f/ 一样用上齿轻碰下唇，同时让声带振动。','vie','vous'],
  'l':['舌尖抵上齿后面，气流从舌头两侧通过。词尾也收得干净。','lire','ville'],
  'n':['舌尖抵上齿后面，让气流从鼻腔出去。这个辅音和鼻化元音要分开听。','nous','nez'],
  'm':['双唇合上，让声音从鼻腔出来，再自然放开。','maman','ami'],
  'p':['合上双唇再轻轻松开，气流短促，别用力送气。','pas','pain'],
  'b':['双唇先合拢，声带振动，再放开双唇。','bon','beau'],
  'd':['舌尖轻抵上齿后面，声带振动，迅速松开。','dans','deux'],
  't':['舌尖轻抵上齿后面再松开，送气比普通话的 t 轻。','tu','tout']
 };
 const spellings={
  'eau':'o','œu':'œ ø','eu':'ø œ y','eû':'y ø','au':'o ɔ','ou':'u w','où':'u','oû':'u','aoû':'u','oi':'wa','oî':'wa',
  'ain':'ɛ̃','aim':'ɛ̃','ein':'ɛ̃','aon':'ɑ̃','en':'ɑ̃ ɛ̃','em':'ɑ̃','an':'ɑ̃','am':'ɑ̃','in':'ɛ̃','im':'ɛ̃','yn':'ɛ̃','ym':'ɛ̃','oin':'wɛ̃','on':'ɔ̃','om':'ɔ̃','un':'œ̃','um':'œ̃',
  'ai':'ɛ e ə','aî':'ɛ','oy':'waj','ay':'ɛj ej','ei':'ɛ e','er':'e','ez':'e','es':'e ɛ','et':'ɛ e','ea':'ɛ','ed':'e',
  'ch':'ʃ k','sch':'ʃ','sh':'ʃ','ph':'f','gn':'ɲ','ng':'ŋ','qu':'k','xc':'ks','gu':'ɡ','ge':'ʒ','ç':'s','th':'t','rh':'ʁ','ck':'k','ill':'ij j','il':'j','sc':'s','ss':'s',
  'a':'a ɑ','â':'a ɑ','à':'a','b':'b','c':'k s','d':'d','e':'ə ɛ e a','é':'e ɛ','è':'ɛ','ê':'ɛ e','ë':'ɛ e','f':'f','g':'ɡ ʒ','h':'','i':'i j ij','î':'i','ï':'i j','j':'ʒ','k':'k','l':'l','m':'m','n':'n','o':'o ɔ','ô':'o ɔ','œ':'œ e','p':'p','q':'k','r':'ʁ','s':'s z','t':'t s','u':'y ɥ œ','û':'y','ù':'y','v':'v','w':'w v','x':'ks ɡz s z','y':'i j','z':'z'
 };
 const endings=new Set(['er','ez','et','es','ed']);
 const byInitial={};
 for(const [letters,ipa] of Object.entries(spellings)){
  if(ipa)(byInitial[letters[0]]??=[]).push([letters,ipa.split(' ')]);
 }
 const doubles={b:'b',c:'k',d:'d',f:'f',g:'ɡ',l:'l',m:'m',n:'n',p:'p',r:'ʁ',s:'s',t:'t',z:'z'};
 for(const [ch,ipa] of Object.entries(doubles))if(ch!=='s')byInitial[ch].push([ch+ch,[ipa]]);
 for(const opts of Object.values(byInitial))opts.sort((a,b)=>b[0].length-a[0].length);
 const fixed={
  'monsieur':[['m','m'],['on','ə'],['s','s'],['i','j'],['eu','ø'],['r','']],
  'pays':[['p','p'],['ay','ɛi'],['s','']],
  'sept':[['s','s'],['e','ɛ'],['p',''],['t','t']],
  'fils':[['f','f'],['i','i'],['l',''],['s','s']],
  'temps':[['t','t'],['em','ɑ̃'],['ps','']],
  'août':[['aoû','u'],['t','']],
  'automne':[['au','o'],['t','t'],['o','ɔ'],['m',''],['n','n'],['e','']],
  'longtemps':[['l','l'],['on','ɔ̃'],['g',''],['t','t'],['em','ɑ̃'],['ps','']],
  'compter':[['c','k'],['om','ɔ̃'],['p',''],['t','t'],['er','e']]
 };
 function align(word,ipa){
  const w=word.toLowerCase().normalize('NFC'),p=ipa.replace(/^\/|\/$/g,'').replace(/g/g,'ɡ');
  if(!/^[a-zçéèêàâùëîïôûœ]+$/.test(w)||!p||w.length>50)return null;
  if(Object.hasOwn(fixed,w)&&fixed[w].map(v=>v[1]).join('')===p)return fixed[w];
  const misses=new Set();
  function match(i,j){
   if(i===w.length)return j===p.length?[]:null;
   const key=i+','+j;
   if(misses.has(key))return null;
   if(j===p.length&&/^(e|es|s|t|x|z|d|p|ps|ts|ds|r|c|gt|pt|l|g|b|f)$/.test(w.slice(i)))return [[w.slice(i),'']];
   for(const [letters,options] of byInitial[w[i]]||[]){
    if(!w.startsWith(letters,i))continue;
    const next=i+letters.length;
    if(endings.has(letters)&&next!==w.length)continue;
    if(letters==='ea'&&w!=='steak')continue;
    if(letters==='ge'&&!/[aouâ]/.test(w[next]||''))continue;
    if(letters==='gu'&&!/[eéièêëîy]/.test(w[next]||''))continue;
    for(const sound of options){
     if(!p.startsWith(sound,j)||p[j+sound.length]==='\u0303')continue;
     const rest=match(next,j+sound.length);
     if(rest)return [[letters,sound],...rest];
    }
   }
   if(w[i]==='h'||w[i]==='e'&&i>0){
    const rest=match(i+1,j);if(rest)return [[w[i],''],...rest];
   }
   misses.add(key);return null;
  }
  return match(0,0);
 }
 function segment(word,ipa){
  const aligned=align(word,ipa);
  if(aligned)return {aligned,parts:aligned};
  const pieces=ipa.replace(/g/g,'ɡ').match(/wa|[ɑɛœɔ]\u0303|[aɑieɛəœøouywjɥʁʃʒɲŋkɡszfvlnmpbdt]/gu)||[];
  return {aligned:null,parts:pieces.map(x=>['',x])};
 }
 return {align,segment,sounds};
})();
