function soundIcon(slow=false){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','19');svg.setAttribute('height','19');svg.setAttribute('aria-hidden','true');
 const path=document.createElementNS(svg.namespaceURI,'path');
 path.setAttribute('d',slow?'M3 12a9 9 0 1 0 9-9m0 4v5l3 2M3 4v5h5M3 9l4-4':'M3 9h4l5-4v14l-5-4H3ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14');
 path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','1.8');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');path.setAttribute('fill','none');svg.append(path);return svg;
}
function soundButton(label,fn,slow=false){
 const b=el('button','sound-btn',label);b.type='button';b.prepend(soundIcon(slow));b.onclick=()=>fn(b);return b;
}
function cardAudio(c,mask){
 const row=el('div','pron-tools');
 function voice(slow){
  const b=soundButton(slow?'慢读':'听读',button=>{
   rememberEncounter(c);stats();FrenchAudio.word(c,button,slow,!mask);
  },slow);
  b.setAttribute('aria-label',slow?'慢读法语单词':'朗读法语单词');return b;
 }
 const split=el('button','split-btn','发音拆解');
 split.setAttribute('aria-haspopup','dialog');split.onclick=()=>openSounds(c,split);
 row.append(voice(false),voice(true),split);return row;
}
function openSounds(initial,trigger){
 const modal=$('#modalBackdrop'),box=modal.querySelector('.modal'),body=$('#modalBody'),title=$('#modalTitle');
 historyFocusTarget=trigger;FrenchAudio.stop();
 title.textContent='发音练习';modal.classList.add('show','sound-mode');
 body.replaceChildren();box.scrollTop=0;
 const tabs=el('div','sound-tabs'),content=el('div','sound-content');
 body.append(tabs,content);
 let word=initial||current()||FrenchAudio.lookup('bonjour'),chapter=0;
 const buttons=['拆读查词','发音规则','听音选词'].map((label,i)=>{
  const b=el('button','',label);b.onclick=()=>tab(i);tabs.append(b);return b;
 });
 function tab(index){
  FrenchAudio.stop();
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
  content.replaceChildren();box.scrollTop=0;
  [lookup,lessons,quiz][index]();
 }
 function sample(term){
  const c=FrenchAudio.lookup(term);
  const b=soundButton('',btn=>FrenchAudio.sample(term,btn));
  b.classList.add('sample');const label=el('span','fr-label',term);label.lang='fr';
  b.append(label);if(c)b.append(el('small','ipa',c.ipa));return b;
 }
 function lookup(){
  const search=el('input','pron-search'),results=el('div','pron-results'),view=el('section','analysis');
  search.type='search';search.placeholder='输入法语单词，如 bonjour';search.setAttribute('aria-label','查词库读音');
  search.autocomplete='off';search.spellcheck=false;search.setAttribute('autocapitalize','none');
  const clean=t=>t.toLowerCase().replaceAll('’',"'").normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('œ','oe');
  const choose=c=>{FrenchAudio.stop();search.value='';results.replaceChildren();search.blur();word=c;draw()};
  search.oninput=()=>{
   results.replaceChildren();const value=search.value.trim().toLowerCase(),key=clean(value);
   if(!key)return;
   const matches=ORIGINAL_DECK.filter(c=>clean(FrenchAudio.head(c)).startsWith(key)||clean(c.word).startsWith(key))
    .sort((a,b)=>Number(b.word===value)-Number(a.word===value)||a.word.length-b.word.length).slice(0,6);
   if(!matches.length)results.append(el('p','','词库里没找到，试试只输入开头几个字母。'));
   matches.forEach(c=>{
    const pick=el('button','pick-word');pick.append(el('span','fr-label',FrenchAudio.head(c)),el('span','ipa',c.ipa),el('small','',c.level));
    pick.onclick=()=>choose(c);results.append(pick);
   });
  };
  search.onkeydown=e=>{if(e.key==='Enter')results.querySelector('button')?.click()};
  content.append(search,results,view);
  function draw(){
   view.replaceChildren();const c=word,t=FrenchAudio.head(c);
   const intro=el('div','word-demo');
   const text=el('div','pron-name',t);text.lang='fr';
   intro.append(text,el('div','ipa',c.ipa||''));
   const listen=el('div','pron-tools');
   for(const slow of [false,true]){
    const b=soundButton(slow?'慢读':'听单词',button=>{
     if(c===current()){rememberEncounter(c);stats()}
     FrenchAudio.word(c,button,slow);
    },slow);
    listen.append(b);
   }
   intro.append(listen);view.append(intro);
   const {aligned,parts}=Phonetics.segment(t,c.ipa||'');
   if(!parts.length){view.append(el('p','','这张卡没有音标。可以听完整读音，或在上面查词。'));return}
   const line=el('div','phoneme-row'),panel=el('div','phoneme-note');
   view.append(el('p','split-caption',aligned?'点字母，看看这部分怎么发音':'按音标练习，点一个音看口形'),line,panel);
   const chips=parts.map(([group,phone],i)=>{
    const b=el('button','phone-chip'+(!phone?' silent':''));
    if(group)b.append(el('strong','fr-label',group));
    b.append(el('span','ipa',phone?'/'+phone+'/':'不读'));b.onclick=()=>select(i);line.append(b);return b;
   });
   function select(i){
    const [group,phone]=parts[i];chips.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    panel.replaceChildren();
    let info=Phonetics.sounds[phone];
    if(!phone){
     info=group==='h'?['这里的 h 不单独发音。能否和前一个词联诵，要看它属于哪一种 h。可以听听 hôtel 和 haricot。','hôtel','haricot']:
      group==='e'?['这里的 e 在词卡标出的读法里不单独发音。听前面的辅音怎样收尾。','table','porte']:
      ['在这个词的读法里，这部分没有单独的音。换成其他词形或发生联诵时，读音可能改变。','petit','temps'];
    }
    if(!info)return;
    const heading=el('strong','cue-title',group?(phone?group+' 读 /'+phone+'/':group+' 在这里不发音'):'/'+phone+'/ 的口形');
    const examples=el('div','listen-set');
    for(const s of info.slice(1))if(s!==t)examples.append(sample(s));
    panel.append(heading,el('p','',info[0]),examples);
   }
   const focus=parts.findIndex(([g,p])=>p&&(g.length>1||/[̃ʃʒɲøœɥy]/u.test(p)));
   select(focus>=0?focus:Math.max(0,parts.findIndex(([,p])=>/[aeəuoiɛɔ]/.test(p))));
   const foot=el('div','reference-row');
   const link=el('a','', '法语维基词典 · 更多读音');
   link.href='https://fr.wiktionary.org/wiki/'+encodeURIComponent(t)+'#fr';link.target='_blank';link.rel='noopener noreferrer';
   if(ORIGINAL_CARDS.has(c))foot.append(link);
   const rules=el('button','jump-rules','查看发音规则');rules.onclick=()=>tab(1);foot.append(rules);view.append(foot);
  }
  draw();
 }
 function lessons(){
  const menu=el('div','lesson-nav'),list=el('div','lesson-list');
  const groups=SOUND_LESSONS.map(([label],i)=>{
   const b=el('button','',label);b.onclick=()=>{chapter=i;draw()};menu.append(b);return b;
  });
  function draw(){
   FrenchAudio.stop();list.replaceChildren();box.scrollTop=0;
   groups.forEach((b,i)=>b.setAttribute('aria-pressed',String(chapter===i)));
   for(const [name,tip,...items] of SOUND_LESSONS[chapter][1]){
    const entry=el('details','lesson'),summary=el('summary','',name);entry.open=!list.childElementCount;
    summary.onclick=()=>{if(!entry.open)for(const v of list.children)v.open=false};
    entry.append(summary,el('p','',tip));const words=el('div','listen-set');
    if(typeof items[1]==='number'){
     const [key,index,focus]=items,c=FrenchAudio.lookup(key);
     if(c){
      const [fr,zh]=c.examples[index],pos=fr.indexOf(focus);
      const sentence=el('div','lesson-phrase');sentence.lang='fr';
      sentence.append(document.createTextNode(fr.slice(0,pos)),el('mark','',focus),document.createTextNode(fr.slice(pos+focus.length)));
      entry.append(sentence,el('div','lesson-zh',zh),FrenchAudio.controls(c,index,sentence));
     }
    }else for(const term of items)words.append(sample(term));
    entry.append(words);list.append(entry);
   }
  }
  content.append(menu,list);draw();
 }
 function quiz(){
  const pool=SOUND_PAIRS.slice();let step=0,hits=0;
  function next(){
   FrenchAudio.stop();content.replaceChildren();
   const [left,right,hint]=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
   const term=Math.random()<.5?left:right;
   const block=el('div','quiz');
   block.append(el('div','quiz-meta','第 '+(++step)+' / 3 题'),el('h3','','你听到的是哪个词？'));
   const play=soundButton('播放',b=>{FrenchAudio.sample(term,b);play.lastChild.textContent='再听一遍';choices.forEach(c=>c.disabled=false)});
   const choicesBox=el('div','choices'),result=el('div','quiz-answer');result.setAttribute('aria-live','polite');
   const choices=[left,right].map(label=>{
    const b=el('button','fr-label',label);b.lang='fr';b.disabled=true;
    b.onclick=()=>{
     const rightAnswer=label===term;if(rightAnswer)hits++;
     choices.forEach((option,i)=>{option.disabled=true;option.onclick=null;if([left,right][i]===term)option.classList.add('correct')});
     play.onclick=()=>FrenchAudio.sample(term,play);
     result.append(el('strong','',rightAnswer?'听对了！是 '+term:'刚刚读的是 '+term),el('p','',hint));
     const examples=el('div','listen-set');examples.append(sample(left),sample(right));result.append(examples);
     const action=el('button','main-button',step<3?'下一题':'答对 '+hits+' / 3 · 再练一轮');
     action.onclick=()=>{if(step===3)tab(2);else next()};result.append(action);
    };
    choicesBox.append(b);return b;
   });
   block.append(play,choicesBox,result);content.append(block);
  }
  next();
 }
 tab(initial?0:1);$('#modalClose').focus({preventScroll:true});
}
