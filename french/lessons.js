const SOUND_LESSONS=[
 ['元音',[
  ['u /y/ 和 ou /u/','先发 i，把嘴唇收成小圆，舌头别后退，就得到 /y/。保持圆唇，舌头往后收，就变成 /u/。','tu','tout','rue','roue'],
  ['é、-er 和 -ez','é 常读 /e/。动词原形的 -er 和 vous 变位里常见的 -ez 也常读 /e/。mer 里的 r 则要读出来。','été','parler','nez','mer'],
  ['è、ê 和 ai','è、ê 常读 /ɛ/，嘴比发 /e/ 时张得更开。ai 也常有这个读音，具体看词里的音标。','mère','tête','lait','maison'],
  ['eu 和 œu','读 /ø/ 时嘴唇小而圆，读 /œ/ 时下巴再放低一点。比较 peu 和 peur。','peu','deux','peur','cœur'],
  ['o、au 和 eau','eau 通常合读成一个 /o/，au 也常读 /o/。pomme 的 /ɔ/ 开口更大。','eau','château','auto','pomme'],
  ['轻读的 e','je、petit 里的 /ə/ 发音短而轻，在自然语流里有时会省略。词尾不带重音符号的 e 常不单独发音。','je','petit','table'],
  ['a 和 i','先放松下巴发 /a/，再把嘴角向两边舒展、抬起舌面发 /i/。试着一口气读 ami。','chat','ici','ami']
 ]],
 ['鼻音',[
  ['an、en、am、em','这些字母组合常读 /ɑ̃/。嘴自然张开，让气流同时通过口鼻，收尾不用补一个 n。','dans','enfant','chambre','temps'],
  ['on 和 om','嘴唇收圆，保持鼻腔共鸣，发 /ɔ̃/。把 bon 和 banc 连着听，注意嘴唇的变化。','bon','nom','banc','bonjour'],
  ['in、im、ain、ein','这些组合常读 /ɛ̃/，嘴角比发 /ɑ̃/ 时稍展开。对比 vin 和 vent。','matin','important','pain','plein'],
  ['un 和 um','un 的传统读法是 /œ̃/，嘴唇稍圆。法国不少地区会把 /œ̃/ 和 /ɛ̃/ 读得很接近。','un','lundi','brun','parfum'],
  ['什么时候不用鼻音','n 或 m 后面接元音，或双写成 nn、mm 时，前面的元音通常不鼻化。对比 bon 和 bonne 的读法 /bɔ̃/、/bɔn/。','bon','année','ami','pomme']
 ]],
 ['滑音',[
  ['oi 和 oin','oi 通常读 /wa/，从圆唇一下滑到开口。oin 常读 /wɛ̃/，把后半段换成鼻化元音。','moi','oiseau','loin','moins'],
  ['ui 和 oui','nuit 的 /ɥ/ 从 /y/ 的舌位起步，oui 的 /w/ 从 /u/ 的舌位起步。都要很快滑向 /i/。','nuit','huit','oui','lui'],
  ['i 后接元音','在 bien 和 pied 里，i 很快滑向下一个元音，读 /j/。这个音短，和字母 j 在 jour 里的读音不同。','bien','pied','chien','jour'],
  ['ill 和词尾的 il','fille 和 famille 的 ill 听起来是 /ij/。元音后的 -il 常读 /j/，如 soleil。ville、mille 里的 ll 读 /l/。','fille','ville','famille','soleil']
 ]],
 ['辅音',[
  ['ch 和 j','ch 常读 /ʃ/，声带放松。j 读 /ʒ/，口形相似，多了声带振动。','chat','chercher','je','jour'],
  ['c 和 ç','c 在 e、i、y 前常读 /s/，在 a、o、u 前常读 /k/。ç 让 c 在 a、o、u 前也能读 /s/。','cinéma','café','garçon','leçon'],
  ['g 和 gu','g 在 e、i、y 前常读 /ʒ/，在 a、o、u 前常读 /ɡ/。guitare 里的 u 让 g 保留 /ɡ/ 的读音。','gilet','gare','guitare','langue'],
  ['单写 s 和双写 ss','两个元音字母之间，单写 s 常读 /z/，双写 ss 常读 /s/。听听 poisson 和 poison。','maison','poisson','poison'],
  ['ph、gn 和 qu','ph 通常读 /f/，gn 常读 /ɲ/，qu 常读 /k/。先把两个字母当成一组来认。','photo','montagne','qui','musique'],
  ['法语 r','舌尖放松，稍抬舌根，让气流轻轻摩擦。先试单词开头的 r，再听词尾的 r。','rue','rouge','mer','bonjour'],
  ['词尾哪些字母不读','词尾的 s、t、d、x 经常不读。具体到单词要看音标，例如 bus 的 s 和 sept 的 t 都发音。','petit','grand','deux','bus','sept']
 ]],
 ['连读',[
  ['联诵时多出一个音','les 单独读 /le/。在 les enfants 里，s 遇到后面的元音，读作 /z/，连成 /le.zɑ̃.fɑ̃/。','lit',0,'les enfants'],
  ['主语代词和动词','vous avez 里的 s 要和后面的 a 联诵，读 /vu.za.ve/。听完整句，再模仿开头这三个音节。','heure',1,'Vous avez'],
  ['un 后面的 n','un ami 连在一起读 /œ̃.na.mi/。先保留 un 的鼻化元音，再把 /n/ 带到 ami 前面。','apprendre',1,'un ami'],
  ['数字后面的联诵','deux 单独读 /dø/，deux ans 里 x 要读成 /z/。试着跟读 depuis deux ans。','étudier',0,'deux ans'],
  ['连音和联诵的区别','une 里的 /n/ 本来就读，遇到 amie 时顺势连过去，读 /y.na.mi/。这种情况叫连音。','ami',1,'une amie'],
  ['et 后面不联诵','et elle 里 et 的 t 保持不发音，读 /e.ɛl/。听听这句话里两个相邻的元音。','an',0,'et elle'],
  ['嘘音 h 阻止联诵','haricot 开头的 h 自己不发音，也挡住了前面的联诵。les haricots 里听不到 /z/。','tremper',0,'les haricots']
 ]]
];
const SOUND_PAIRS=[
 ['tu','tout','两个音都要圆唇。tu 的舌头靠前，tout 的舌头靠后。'],
 ['rue','roue','辨别 /y/ 和 /u/，注意 r 之后的元音。'],
 ['sur','sous','sur 结尾有 /ʁ/，sous 的 s 不发音。'],
 ['vin','vent','vin 的 /ɛ̃/ 嘴角稍展开，vent 的 /ɑ̃/ 开口更大。'],
 ['son','sans','son 的 /ɔ̃/ 要圆唇，sans 的 /ɑ̃/ 嘴更开。'],
 ['banc','bon','banc 发 /ɑ̃/，bon 发 /ɔ̃/。注意两个鼻化元音的口形。'],
 ['poisson','poison','ss 读 /s/，两个元音之间的单个 s 在这里读 /z/。'],
 ['deux','doux','deux 的 /ø/ 舌位更靠前，doux 的 /u/ 舌位更靠后。'],
 ['fille','ville','留意开头的清辅音与浊辅音，结尾也有 /j/ 和 /l/ 的区别。'],
 ['jour','joue','听词尾，jour 比 joue 多一个 /ʁ/。'],
 ['beau','bon','beau 从口腔发音，bon 有鼻腔共鸣。'],
 ['pain','bain','听开头的辅音，/p/ 不振动声带，/b/ 要振动。']
];
