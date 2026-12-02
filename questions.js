/* Mathrope Arena question data. Add your own rows freely.
   Bank row = [question, correct answer, wrong1, wrong2, wrong3, level]  (level: 0 Easy, 1 Medium, 2 Hard)
   Current Affairs (gk_ca) is manual: update the rows below every month. */
(function(){
const LV=['easy','medium','hard'];
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[rnd(0,a.length-1)];
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>b?gcd(b,a%b):a;
function nOpts(ans){const o=new Set([ans]);let g=0;const t=Math.max(1,Math.round(Math.abs(ans)*.1));
  while(o.size<4&&g++<60){const v=ans+pick([1,2,3,5,10,-1,-2,-3,-5,-10,t,-t]);if(v>=0)o.add(v)}
  while(o.size<4)o.add(ans+o.size+10);return sh([...o])}
const T=(q,a,w,exp)=>({q,ans:a,opts:sh([a,...w]),text:true,exp});
const N=(q,a,txt,exp)=>({q,ans:a,opts:nOpts(a),text:!!txt,exp});
const F=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d};
function fOpts(n,d){const a=F(n,d),s=new Set([a]);let g=0,k=1;
  while(s.size<4&&g++<40)s.add(F(Math.max(1,n+pick([-2,-1,1,2])),Math.max(2,d+pick([-1,0,1,2]))));
  while(s.size<4&&k<30){s.add(F(n+k,d+k));k++}return sh([...s])}
const L=i=>String.fromCharCode(65+((i%26)+26)%26);
const WORDS=['CAT','DOG','SUN','MAP','PEN','BOOK','LAMP','TREE','FISH','MILK','PLANT','HOUSE'];
const SETS={fruits:['Apple','Mango','Banana','Orange','Grapes','Papaya'],animals:['Dog','Cat','Horse','Cow','Lion','Tiger'],vehicles:['Car','Bus','Train','Truck','Scooter','Cycle'],colours:['Red','Blue','Green','Yellow','Pink','Purple'],birds:['Eagle','Sparrow','Crow','Parrot','Pigeon','Owl'],mammals:['Bat','Whale','Dolphin','Cow','Tiger','Horse']};

const series=d=>{let s,why;const st=rnd(1,9);
  if(d===0){const k=rnd(2,9);s=[0,1,2,3,4,5].map(i=>st+i*k);why='add '+k+' each time'}
  else if(d===1){if(Math.random()<.5){const r=pick([2,3]);s=[0,1,2,3,4,5].map(i=>st*r**i);why='multiply by '+r}
    else{const a=rnd(2,6),b=rnd(2,6);s=[st];for(let i=1;i<6;i++)s.push(s[i-1]+(i%2?a:b));why='alternately add '+a+' and '+b}}
  else{const t=rnd(0,2);
    if(t===0){const m=rnd(1,8);s=[0,1,2,3,4,5].map(i=>(m+i)**2);why='perfect squares'}
    else if(t===1){const m=rnd(1,3);s=[0,1,2,3,4,5].map(i=>(m+i)**3);why='perfect cubes'}
    else{const c=rnd(1,3);s=[st];for(let i=1;i<6;i++)s.push(s[i-1]+c+i-1);why='the difference increases by 1 each time'}}
  return N(s.slice(0,5).join(', ')+', ?',s[5],true,'Rule: '+why)};

const GEN={
  pct:d=>{if(d===0){const p=pick([10,20,25,50]),n=rnd(1,10)*20;return N(`${p}% of ${n}`,p*n/100)}
    if(d===1){const p=rnd(1,19)*5,n=rnd(1,15)*20;return N(`${p}% of ${n}`,p*n/100)}
    let b,p;do{b=pick([20,25,40,50,80,125,200,250,400]);p=rnd(1,19)*5}while(b*p%100);
    return N(`${b*p/100} is what percent of ${b}? (answer in %)`,p,true)},
  frac:d=>{let q,n,m;
    if(d===0){const e=rnd(4,10),a=rnd(1,e-2),b=rnd(1,e-a-1);q=`${a}/${e} + ${b}/${e}`;n=a+b;m=e}
    else if(d===1){const E=[2,3,4,5,6],b=pick(E),e=pick(E.filter(x=>x!==b)),a=rnd(1,b-1),c=rnd(1,e-1);q=`${a}/${b} + ${c}/${e}`;n=a*e+c*b;m=b*e}
    else{const b=rnd(2,9),e=rnd(2,9),a=rnd(1,b-1),c=rnd(1,e-1);if(Math.random()<.5){q=`${a}/${b} × ${c}/${e}`;n=a*c;m=b*e}else{q=`${a}/${b} ÷ ${c}/${e}`;n=a*e;m=b*c}}
    return{q,ans:F(n,m),opts:fOpts(n,m),text:false}},
  nseries:series,r_series:series,
  r_code:d=>{if(d===2){const w=pick(['CAB','BAD','DEAF','FACE','HEAD','BADGE']);
      return N(`If A=1, B=2, C=3 … Z=26, what is the value of ${w}?`,[...w].reduce((a,c)=>a+c.charCodeAt(0)-64,0),true,'Add the position of each letter.')}
    const k=d===0?rnd(1,2):rnd(3,5),[w1,w2]=sh(WORDS).slice(0,2),c=(w,x)=>[...w].map(ch=>String.fromCharCode((ch.charCodeAt(0)-65+x+260)%26+65)).join('');
    return T(`If ${w1} is coded as ${c(w1,k)}, how is ${w2} coded in the same way?`,c(w2,k),[c(w2,k+1),c(w2,k-1),c(w2,-k)],'Every letter moves '+k+' step(s) forward.')},
  r_dir:d=>{const D=['North','East','South','West'];
    if(d===2){const[a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]);
      return N(`A man walks ${a} m towards the North, turns right and walks ${b} m. How far is he from his starting point? (in m)`,c,true,'Use the Pythagoras theorem.')}
    const n=d===0?2:3,s=rnd(0,3),w=[];let cur=s;
    for(let i=0;i<n;i++){const r=Math.random()<.5;cur=(cur+(r?1:3))%4;w.push(r?'right':'left')}
    return T(`Riya is facing ${D[s]}. She turns ${w.join(', then ')}. Which direction is she facing now?`,D[cur],D.filter(x=>x!==D[cur]),'A right turn is clockwise, a left turn is anticlockwise.')},
  r_odd:d=>{
    if(d===2){const t=rnd(0,2);let g,o,why;
      if(t===0){g=sh([2,3,4,5,6,7,8,9,10,11,12]).slice(0,3).map(x=>x*x);do{o=rnd(10,150)}while(Math.sqrt(o)%1===0);why='the others are perfect squares'}
      else if(t===1){g=sh([3,5,7,11,13,17,19,23]).slice(0,3);o=pick([9,15,21,25,27,33,35]);why='the others are prime numbers'}
      else{const k=rnd(6,9);g=sh([2,3,4,5,6,7,8,9,10]).slice(0,3).map(x=>x*k);o=k*rnd(2,10)+rnd(1,k-1);why='the others are multiples of '+k}
      return T('Find the odd one out.',String(o),g.map(String),o+' is different because '+why+'.')}
    const[A,B]=pick(d===0?[['fruits','animals'],['animals','vehicles'],['colours','fruits'],['vehicles','colours']]:[['birds','mammals'],['mammals','birds']]);
    const o=pick(SETS[B]);return T('Find the odd one out.',o,sh(SETS[A]).slice(0,3),o+' does not belong with the others.')},
  r_pat:d=>{
    if(d===0){const P=sh(['🔴','🔵','🟢','🟡','🟣','🟠']),m=pick([2,3]),seq=Array.from({length:m*2+1},(_,i)=>P[i%m]),a=P[(m*2+1)%m];
      return T(seq.join(' ')+'  ?',a,P.filter(x=>x!==a).slice(0,3),'The pattern repeats every '+m+' symbols.')}
    if(d===1){const a=rnd(0,8),k=rnd(1,3);
      return T([0,1,2,3].map(i=>L(a+i*k)).join(', ')+', ?',L(a+4*k),[L(a+4*k+1),L(a+4*k-1),L(a+4*k+2)],'Each letter moves '+k+' step(s) forward.')}
    const i=rnd(0,6);
    return T([0,1,2].map(j=>L(i+j)+L(25-i-j)).join(', ')+', ?',L(i+3)+L(22-i),[L(i+3)+L(23-i),L(i+4)+L(22-i),L(22-i)+L(i+3)],'The first letter moves forward and the second moves backward.')}
};

const BANK={
gk_hist:[
['Who is known as the Father of the Nation in India?','Mahatma Gandhi','Jawaharlal Nehru','Sardar Patel','B. R. Ambedkar',0],
['In which year did India gain independence?','1947','1942','1950','1935',0],
['Which Mughal emperor built the Taj Mahal?','Shah Jahan','Akbar','Babur','Aurangzeb',0],
['The Quit India Movement was launched in which year?','1942','1930','1920','1947',1],
['The Battle of Plassey was fought in which year?','1757','1857','1526','1764',1],
['Who founded the Mauryan Empire?','Chandragupta Maurya','Ashoka','Bindusara','Harsha',1],
['Who was the last Viceroy of British India?','Lord Mountbatten','Lord Curzon','Lord Dalhousie','Lord Canning',2],
['The Third Battle of Panipat (1761) was fought between the Marathas and whom?','Ahmad Shah Abdali','Nadir Shah','Babur','Ibrahim Lodi',2]],
gk_geo:[
['What is the capital of India?','New Delhi','Mumbai','Kolkata','Chennai',0],
['Which river is considered the holiest in India?','Ganga','Yamuna','Godavari','Narmada',0],
['Which is the largest Indian state by area?','Rajasthan','Madhya Pradesh','Maharashtra','Uttar Pradesh',0],
['Which Indian state has the longest coastline?','Gujarat','Maharashtra','Tamil Nadu','Andhra Pradesh',1],
['Which strait separates India and Sri Lanka?','Palk Strait','Malacca Strait','Bering Strait','Strait of Hormuz',1],
['The Western Ghats are also known as?','Sahyadri','Aravalli','Satpura','Vindhya',1],
['The deepest known point of the Earth’s oceans is in the?','Mariana Trench','Puerto Rico Trench','Java Trench','Tonga Trench',2],
['The Tropic of Cancer passes through how many Indian states?','8','6','7','9',2]],
gk_sci:[
['Which gas do plants absorb for photosynthesis?','Carbon dioxide','Oxygen','Nitrogen','Hydrogen',0],
['What is the chemical formula of water?','H2O','CO2','O2','NaCl',0],
['Which planet is known as the Red Planet?','Mars','Venus','Jupiter','Mercury',0],
['The powerhouse of the cell is the?','Mitochondria','Nucleus','Ribosome','Golgi body',1],
['Which vitamin is made by the skin in sunlight?','Vitamin D','Vitamin A','Vitamin C','Vitamin K',1],
['What is the SI unit of force?','Newton','Joule','Pascal','Watt',1],
['Which element has atomic number 6?','Carbon','Nitrogen','Oxygen','Boron',2],
['The speed of light is approximately?','3 × 10⁸ m/s','3 × 10⁶ m/s','3 × 10⁵ m/s','3 × 10¹⁰ m/s',2]],
gk_const:[
['Who is known as the Father of the Indian Constitution?','Dr. B. R. Ambedkar','Mahatma Gandhi','Jawaharlal Nehru','Sardar Patel',0],
['On which date is Republic Day celebrated in India?','26 January','15 August','2 October','14 November',0],
['The Constitution of India came into effect in which year?','1950','1947','1949','1952',1],
['How many Fundamental Rights does the Constitution currently guarantee?','Six','Seven','Five','Eight',1],
['Who was the first President of India?','Dr. Rajendra Prasad','S. Radhakrishnan','Zakir Husain','V. V. Giri',1],
['Which Article abolishes untouchability?','Article 17','Article 14','Article 21','Article 32',2],
['Directive Principles of State Policy are in which Part of the Constitution?','Part IV','Part III','Part V','Part VI',2],
['Which Article gives the Right to Constitutional Remedies?','Article 32','Article 19','Article 25','Article 44',2]],
gk_ca:[
['Which country hosted the 2024 Summer Olympics?','France','Japan','USA','Brazil',0],
['Which country hosted the FIFA World Cup 2022?','Qatar','Russia','Brazil','Germany',0],
['Who has been the President of India since July 2022?','Droupadi Murmu','Ram Nath Kovind','Pratibha Patil','Pranab Mukherjee',0],
['Chandrayaan-3 (2023) landed near which region of the Moon?','South Pole','North Pole','Equator','Far side centre',1],
['Which city hosted the G20 Summit in 2023 under India’s presidency?','New Delhi','Mumbai','Bengaluru','Jaipur',1],
['Which team won the ICC Men’s T20 World Cup 2024?','India','South Africa','Australia','England',1],
['Aditya-L1, launched in 2023, is India’s first mission to study the?','Sun','Moon','Mars','Venus',2],
['The Nari Shakti Vandan Adhiniyam, 2023 provides what reservation for women in Lok Sabha and Assemblies?','33%','25%','50%','20%',2]],
en_vocab:[
['What does “Enormous” mean?','Very large','Very small','Very fast','Very old',0],
['What does “Brave” mean?','Courageous','Fearful','Lazy','Quiet',0],
['What does “Reluctant” mean?','Unwilling','Eager','Angry','Careful',1],
['What does “Abundant” mean?','Plentiful','Scarce','Fragile','Hidden',1],
['What does “Benevolent” mean?','Kind and generous','Cruel','Jealous','Careless',1],
['What does “Ephemeral” mean?','Lasting a very short time','Lasting forever','Very powerful','Very loud',2],
['What does “Ubiquitous” mean?','Found everywhere','Very rare','Extremely old','Highly secret',2],
['What does “Laconic” mean?','Using very few words','Very talkative','Extremely sad','Very lazy',2]],
en_syn:[
['Synonym of “Begin”','Start','End','Stop','Finish',0],
['Antonym of “Hot”','Cold','Warm','Boil','Burn',0],
['Synonym of “Rapid”','Quick','Slow','Late','Weak',1],
['Antonym of “Ancient”','Modern','Old','Historic','Classic',1],
['Synonym of “Brilliant”','Excellent','Dull','Cloudy','Average',1],
['Synonym of “Candid”','Frank','Secretive','Rude','Shy',2],
['Antonym of “Frugal”','Extravagant','Thrifty','Careful','Modest',2],
['Antonym of “Verbose”','Concise','Wordy','Lengthy','Detailed',2]],
en_gram:[
['She ___ to school every day.','goes','go','going','gone',0],
['They ___ playing football now.','are','is','am','was',0],
['If I ___ a bird, I would fly.','were','am','was being','will be',1],
['He has ___ his homework already.','finished','finish','finishing','finishes',1],
['Choose the correct sentence.','He doesn’t like tea.','He don’t like tea.','He not like tea.','He doesn’t likes tea.',1],
['Neither of the boys ___ present.','was','were','are','have been',2],
['She is senior ___ me.','to','than','from','over',2],
['The committee ___ its decision yesterday.','announced','announce','have announced','were announcing',2]],
en_spell:[
['Which spelling is correct?','Beautiful','Beutiful','Beautifull','Beatiful',0],
['Which spelling is correct?','Friend','Freind','Frend','Friand',0],
['Which spelling is correct?','Receive','Recieve','Receeve','Recive',1],
['Which spelling is correct?','Separate','Seperate','Separete','Seprate',1],
['Which spelling is correct?','Government','Goverment','Governmant','Govermment',1],
['Which spelling is correct?','Embarrass','Embarass','Embarras','Embarrasse',2],
['Which spelling is correct?','Conscience','Consciense','Concience','Conscence',2],
['Which spelling is correct?','Accommodate','Acommodate','Accomodate','Acomodate',2]],
en_sent:[
['Arrange the words: “am / I / student / a”','I am a student.','Am I student a.','A student I am.','Student a am I.',0],
['Arrange the words: “sun / rises / the / east / in / the”','The sun rises in the east.','The east rises in the sun.','In the sun the east rises.','Rises the sun east in the.',0],
['Arrange the words: “has / she / book / read / the”','She has read the book.','She read has the book.','Book the has she read.','The she has read book.',1],
['Arrange the words: “always / early / wakes / up / he”','He always wakes up early.','He wakes always up early.','Always he up wakes early.','Early up he wakes always.',1],
['Which sentence is correct?','She has been working here for two years.','She is working here since two years.','She working here for two years.','She have been work here two years.',1],
['Which sentence is correct?','Hardly had he arrived when it started raining.','Hardly he had arrived when it started raining.','Hardly had he arrived than it started raining.','Hardly he arrived when it had started raining.',2],
['Which is the best formation?','Despite the rain, we enjoyed the trip.','Despite of the rain, we enjoyed the trip.','Despite the rain we are enjoyed the trip.','Despite it rained, we enjoyed the trip.',2],
['Arrange the words: “had / the / left / train / before / reached / we / station / the”','The train had left before we reached the station.','We had left the train before reached the station.','Before the train we had left reached station.','The station had left before we reached the train.',2]],
r_blood:[
['My father’s father is my?','Grandfather','Uncle','Cousin','Nephew',0],
['Pointing to a boy, Anil says, “He is my mother’s son.” How is the boy related to Anil?','Brother','Cousin','Uncle','Father',0],
['A is B’s sister. B is C’s father. How is A related to C?','Aunt','Mother','Grandmother','Sister',0],
['A’s mother is the sister of B. If B is male, how is B related to A?','Maternal uncle','Paternal uncle','Cousin','Grandfather',1],
['Pointing to a woman, Ravi says, “She is the daughter of my father’s only son.” How is she related to Ravi?','Daughter','Sister','Mother','Niece',1],
['P is the brother of Q. Q is the sister of R. R is the father of S. How is P related to S?','Uncle','Father','Grandfather','Brother',2],
['Pointing to a photograph, a man says, “His mother is the only daughter of my mother.” How is the man related to the person in the photograph?','Maternal uncle','Father','Brother','Grandfather',2]],
r_puz:[
['If today is Monday, what day will it be after 3 days?','Thursday','Wednesday','Friday','Tuesday',0],
['How many months of the year have at least 28 days?','All 12','1','2','6',0],
['A, B and C run a race. A beat B, and C finished after B. Who won?','A','B','C','Cannot be determined',1],
['If 3 cats catch 3 mice in 3 minutes, how many cats are needed to catch 100 mice in 100 minutes?','3','100','33','1',1],
['What is the angle between the hands of a clock at 3:15?','7.5°','0°','15°','22.5°',1],
['A father is 4 times as old as his son. After 20 years he will be twice as old as the son. What is the son’s present age?','10','5','15','20',2],
['I have two coins totalling 15 paise. One of them is not a 5-paise coin. What are the coins?','10 paise and 5 paise','Two 5-paise coins','Two 10-paise coins','7 paise and 8 paise',2]],
r_analogy:[
['Doctor : Hospital :: Teacher : ?','School','Market','Court','Farm',0],
['Bird : Fly :: Fish : ?','Swim','Walk','Run','Climb',0],
['Hand : Glove :: Foot : ?','Shoe','Cap','Belt','Scarf',0],
['Pen : Write :: Knife : ?','Cut','Eat','Cook','Draw',1],
['Day : Night :: Summer : ?','Winter','Spring','Rain','Autumn',1],
['Ant : Colony :: Wolf : ?','Pack','Herd','Flock','Swarm',1],
['Author : Book :: Sculptor : ?','Statue','Canvas','Poem','Song',2],
['Thermometer : Temperature :: Barometer : ?','Atmospheric pressure','Humidity','Wind speed','Rainfall',2]]
};

const GROUPS={
 math:{name:'Math Challenge',icon:'🧮',grad:'from-orange-400 to-rose-500',desc:'Numbers, fractions & percentages',cats:{add:'Addition',sub:'Subtraction',mul:'Multiplication',div:'Division',pct:'Percentage',frac:'Fractions',nseries:'Number Series'}},
 reasoning:{name:'Reasoning Challenge',icon:'🧠',grad:'from-sky-400 to-indigo-600',desc:'Logic, codes, patterns & puzzles',cats:{r_series:'Number Series',r_code:'Coding & Decoding',r_blood:'Blood Relations',r_dir:'Direction Test',r_odd:'Odd One Out',r_puz:'Logical Puzzles',r_pat:'Pattern Recognition',r_analogy:'Analogy'}},
 gk:{name:'GK Quiz',icon:'🌍',grad:'from-emerald-400 to-teal-600',desc:'History, geography, science & more',cats:{gk_hist:'Indian History',gk_geo:'Geography',gk_sci:'General Science',gk_const:'Indian Constitution',gk_ca:'Current Affairs'}},
 english:{name:'English Learning',icon:'📚',grad:'from-pink-400 to-fuchsia-600',desc:'Words, grammar & spelling',cats:{en_vocab:'Vocabulary',en_syn:'Synonyms & Antonyms',en_gram:'Grammar',en_spell:'Correct Spelling',en_sent:'Sentence Formation'}}
};

function make(cat,di){
  const d=typeof di==='string'?LV.indexOf(di):di;
  if(GEN[cat])return GEN[cat](d);
  const rows=BANK[cat],w=rows.map(r=>[6,2,1][Math.abs(r[5]-d)]);
  let t=Math.random()*w.reduce((a,b)=>a+b),i=0;while(i<rows.length-1&&(t-=w[i])>0)i++;
  const r=rows[i];return{q:r[0],ans:r[1],opts:sh([r[1],r[2],r[3],r[4]]),text:true};
}
window.QB={GROUPS,make};
})();
