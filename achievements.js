/* Private collection in the UI; definitions are shipped with the static app. */
const ACH_RARITIES={common:'Common',uncommon:'Uncommon',rare:'Rare',epic:'Epic',legendary:'Legendary'};
const achievementDefs=[];
function achievement(id,rarity,title,description,metric,threshold=1){achievementDefs.push({id,rarity,title,description,metric,threshold})}
achievement('first_steps','common','First Steps','Complete your first lesson.','lessons');
achievement('five_lessons','common','On Your Way','Complete 5 lessons.','lessons',5);
achievement('survival_perfect','common','Survivor','Complete a Survival French lesson without mistakes.','perfect_survival');
achievement('first_vocab','common','Word Collector','Save your first vocabulary entry.','vocab');
achievement('ten_vocab','common','A Little Notebook','Save 10 vocabulary entries.','vocab',10);
achievement('first_slang','common','Street French','Discover a slang expression.','slang');
achievement('first_idiom','common','Beyond the Words','Discover an idiom.','idioms');
achievement('saved_slang','common','Worth Remembering','Save a slang expression.','savedSlang');
achievement('first_immersion','common','In the Moment','Complete your first immersion.','immersions');
achievement('first_lab','common','Experimenter','Complete a Practice Lab exercise type.','lab');
achievement('first_recap','common','Fresh in Mind','Complete your first recap.','recaps');
achievement('first_culture','common','Bonjour, la France','Complete your first culture activity.','culture');
achievement('first_sound','common','Sound Check','Complete a pronunciation topic.','sounds');
achievement('first_grammar','common','Making Sense','Complete a grammar topic.','grammar');
achievement('first_recalled','common','I Remember!','Mark a vocabulary entry as remembered.','known');

achievement('ten_lessons','uncommon','Building Confidence','Complete 10 lessons.','lessons',10);
achievement('everyday_perfect','uncommon','Everyday Ease','Complete an Everyday French lesson without mistakes.','perfect_everyday');
achievement('three_perfect','uncommon','Clean Run','Complete 3 distinct lessons without mistakes.','perfect',3);
achievement('twentyfive_vocab','uncommon','Expanding Horizons','Save 25 vocabulary entries.','vocab',25);
achievement('ten_recalled','uncommon','Word by Word','Remember 10 vocabulary entries.','known',10);
achievement('five_slang','uncommon','Local Lingo','Discover 5 slang expressions.','slang',5);
achievement('five_idioms','uncommon','Turn of Phrase','Discover 5 idioms.','idioms',5);
achievement('three_immersions','uncommon','Conversation Starter','Complete 3 immersions.','immersions',3);
achievement('three_lab','uncommon','Mix It Up','Complete 3 Practice Lab exercise types.','lab',3);
achievement('perfect_recap','uncommon','Sharp Memory','Complete a recap without mistakes.','perfectRecaps');
achievement('three_sounds','uncommon','All Ears','Complete 3 pronunciation topics.','sounds',3);
achievement('three_grammar','uncommon','Grammar in Action','Complete 3 grammar topics.','grammar',3);

achievement('real_perfect','rare','Flawless French','Complete a Real French lesson without mistakes.','perfect_real');
achievement('twenty_lessons','rare','A Real Journey','Complete 20 lessons.','lessons',20);
achievement('survival_complete','rare','Ready to Go','Complete all 19 original Survival French lessons.','survival',19);
achievement('ten_perfect','rare','Steady and Sure','Complete 10 distinct lessons without mistakes.','perfect',10);
achievement('fifty_vocab','rare','Little Lexicon','Save 50 vocabulary entries.','vocab',50);
achievement('twentyfive_recalled','rare','Words That Stick','Remember 25 vocabulary entries.','known',25);
achievement('five_immersions','rare','Out and About','Complete 5 immersions.','immersions',5);
achievement('all_lab','rare','Lab Explorer','Complete all 6 Practice Lab exercise types.','lab',6);
achievement('five_recaps','rare','Back for More','Complete 5 recaps.','recaps',5);
achievement('all_culture','rare','Culture Curious','Complete all 6 original culture activities.','culture',6);

achievement('everyday_complete','epic','Everyday Expert','Complete all 19 original Everyday French lessons.','everyday',19);
achievement('thirtyfive_lessons','epic','Across France','Complete 35 lessons.','lessons',35);
achievement('twenty_perfect','epic','Precision Practice','Complete 20 distinct lessons without mistakes.','perfect',20);
achievement('hundred_vocab','epic','Walking Dictionary','Save 100 vocabulary entries.','vocab',100);
achievement('fifty_recalled','epic','Words for Life','Remember 50 vocabulary entries.','known',50);
achievement('all_immersions','epic','Immersed','Complete all 10 original immersions.','immersions',10);
achievement('all_sounds','epic','Sound of French','Complete all 15 original pronunciation topics.','sounds',15);
achievement('all_grammar','epic','Grammar Guru','Complete all 13 original grammar topics.','grammar',13);

achievement('real_complete','legendary','Keep It Real','Complete all 19 original Real French lessons.','real',19);
achievement('all_lessons','legendary','En Vrai Graduate','Complete all 57 original lessons.','lessons',57);
achievement('all_perfect','legendary','En Vrai Master','Complete all 57 original lessons without mistakes.','perfect',57);
achievement('all_recaps','legendary','Memory Master','Complete 18 original recaps without mistakes.','perfectRecaps',18);
achievement('hundred_recalled','legendary','Living Lexicon','Remember 100 vocabulary entries.','known',100);

const achievementIds=new Set(achievementDefs.map(a=>a.id));
let achievementRates={},achievementRatesOwner=null,achievementRatesRequest=0;
function achievementMetrics(s){
  const count=(arr)=>new Set(arr||[]).size;
  const done=new Set(s.done||[]), perfect=new Set(s.perfectLessons||[]);
  const validDone=all.filter(l=>done.has(l.id)),validPerfect=all.filter(l=>perfect.has(l.id)&&done.has(l.id));
  const tools=new Set(s.toolDone||[]);
  const recaps=Object.values(s.recapDone||{});
  return {lessons:validDone.length,perfect:validPerfect.length,
    survival:validDone.filter(x=>x.course==='survival').length,everyday:validDone.filter(x=>x.course==='everyday').length,real:validDone.filter(x=>x.course==='real').length,
    perfect_survival:validPerfect.filter(x=>x.course==='survival').length,perfect_everyday:validPerfect.filter(x=>x.course==='everyday').length,perfect_real:validPerfect.filter(x=>x.course==='real').length,
    vocab:count([...(s.vocabSaved||[]),...(s.vocabPersonal||[]).map(x=>x.id)]),known:count(s.vocabKnown),slang:count(s.seen),idioms:count(s.idiomSeen),savedSlang:count(s.saved),
    immersions:count(s.immersionDone),lab:count(s.labDone),recaps:recaps.length,
    perfectRecaps:count(s.perfectRecaps),culture:count(s.cultureDone),sounds:[...tools].filter(x=>x.startsWith('pronunciation:')).length,grammar:[...tools].filter(x=>x.startsWith('grammar:')).length};
}
function syncAchievements(notify=true){
  if(!accountSession)return [];
  const metrics=achievementMetrics(st),unlocked=new Set(st.achievements||[]),fresh=[];
  for(const a of achievementDefs)if(!unlocked.has(a.id)&&metrics[a.metric]>=a.threshold){unlocked.add(a.id);fresh.push(a)}
  st.achievements=[...unlocked];
  if(fresh.length&&notify&&document.body&&typeof document.createElement==='function'){
    toast(fresh.length===1?'Achievement unlocked! '+fresh[0].title:fresh.length+' achievements unlocked!');
  }
  return fresh;
}
function migrateAchievements(){
  // Previous perfect recaps can be proven from their retained scores.
  const before=(st.perfectRecaps||[]).length;
  st.perfectRecaps=[...new Set([...(st.perfectRecaps||[]),...Object.entries(st.recapDone||{}).filter(([,v])=>v.total>0&&v.score===v.total).map(([id])=>id)])];
  if(syncAchievements(false).length||st.perfectRecaps.length!==before)queueProgress();
}
function resetAchievementRates(){achievementRates={};achievementRatesOwner=null;achievementRatesRequest++}
async function loadAchievementRates(){
  if(!accountSession||!cloud||typeof cloud.rpc!=='function')return;
  const owner=accountSession.id,request=++achievementRatesRequest;
  achievementRatesOwner=owner;achievementRates={};
  if(!st.achievements?.length)return;
  try{
    const result=await cloud.rpc('envrai_achievement_rates');
    if(request!==achievementRatesRequest||accountSession?.id!==owner||result.error||!Array.isArray(result.data))return;
    const unlocked=new Set(st.achievements);
    for(const row of result.data)if(unlocked.has(row.achievement_id)&&achievementIds.has(row.achievement_id)&&typeof row.percent==='number'&&Number.isFinite(row.percent)&&row.percent>=0&&row.percent<=100)achievementRates[row.achievement_id]=row.percent;
    const el=document.getElementById('achievement-collection');if(page==='profile'&&el)el.innerHTML=achievementCards();
  }catch{/* An unavailable optional statistics function must never block learning. */}
}
function achievementIcon(rarity){
  return ({common:'✓',uncommon:'✧',rare:'◇',epic:'✦',legendary:'♜'})[rarity]||'◇';
}
function achievementCards(){
  const unlocked=new Set(st.achievements||[]);
  const cards=achievementDefs.filter(a=>unlocked.has(a.id));
  if(!cards.length)return '<p class="muted achievement-empty">Your achievements will appear here as you learn.</p>';
  const rates=achievementRatesOwner===accountSession?.id?achievementRates:{};
  return '<div class="achievement-grid">'+cards.map(a=>'<article class="achievement-card rarity-'+a.rarity+'"><div class="achievement-icon" aria-hidden="true">'+achievementIcon(a.rarity)+'</div><div class="achievement-copy"><h3>'+esc(a.title)+'</h3><p>'+esc(a.description)+'</p><div class="achievement-meta"><span class="achievement-rarity">'+ACH_RARITIES[a.rarity]+'</span>'+(Object.hasOwn(rates,a.id)?'<span>'+rates[a.id]+'% of learners</span>':'')+'</div></div></article>').join('')+'</div>';
}
function achievementsView(){
  const count=(st.achievements||[]).filter(id=>achievementIds.has(id)).length;
  return '<section class="achievement-section" aria-label="Achievements"><div class="sectionhead"><h2>Achievements</h2><span>'+count+' / '+achievementDefs.length+' unlocked</span></div><div class="achievement-progress" role="progressbar" aria-label="Achievements unlocked" aria-valuemin="0" aria-valuemax="'+achievementDefs.length+'" aria-valuenow="'+count+'"><span style="width:'+(count/achievementDefs.length*100)+'%"></span></div><div id="achievement-collection">'+achievementCards()+'</div></section>';
}
