/* Local prerecorded French speech. No generation service is called. */
let audioSession = null;
function audioRole(s) {
  return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}
function findHDAudio(text,context='',speaker='') {
  const k=ipaKey(text);
  if(!Object.prototype.hasOwnProperty.call(HD_AUDIO_INDEX,k))return null;
  const clips=HD_AUDIO_INDEX[k], role=audioRole(speaker), ctx=String(context||'');
  return clips.find(c=>ctx&&role&&c[1]===ctx+'_'+role)
    ||clips.find(c=>ctx&&c[1]===ctx)
    ||clips.find(c=>ctx&&c[1].startsWith(ctx+'_'))
    ||clips.find(c=>role&&c[1].endsWith('_'+role))
    ||clips[0];
}
function stopAudio(){
  const old=audioSession;audioSession=null;
  if(old?.audio){old.audio.onended=null;old.audio.onerror=null;old.audio.pause();old.audio.removeAttribute?.('src');}
  if(old?.device&&'speechSynthesis' in window)speechSynthesis.cancel();
}
function speakDevice(text,rate,session,next){
  if(audioSession!==session)return;
  if(!('speechSynthesis' in window)){toast('No French audio available on this device.');next();return}
  try{
    const voices=frenchVoices(),v=voices.find(x=>x.voiceURI===st.voiceURI)||voices[0];
    if(!v){toast('No French fallback voice available. Enable one in your device settings.');next();return}
    const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang.replace(/_/g,'-');u.rate=rate;
    session.device=true;session.utterance=u;
    u.onend=()=>{if(audioSession===session){session.device=false;next()}};
    u.onerror=e=>{if(audioSession!==session)return;session.device=false;if(!['canceled','interrupted'].includes(e.error))toast('French audio is unavailable on this device.');next()};
    speechSynthesis.speak(u);
  }catch{session.device=false;toast('French audio is unavailable on this device.');next()}
}
function playSpeech(input,rate=1,context='',speaker='',forceDevice=false){
  stopAudio();
  if(!st.voice){toast('Audio is disabled in your profile.');return}
  const items=(Array.isArray(input)?input:[{text:input,context,speaker}]).filter(x=>typeof x?.text==='string'&&x.text.trim());
  if(!items.length)return;
  const session={audio:null,device:false};audioSession=session;
  let index=0;
  function next(){
    if(audioSession!==session)return;
    if(index>=items.length){stopAudio();return}
    const item=items[index++],clip=forceDevice?null:findHDAudio(item.text,item.context,item.speaker);
    if(!clip||typeof Audio!=='function'){speakDevice(item.text,rate,session,next);return}
    let completed=false;
    const fallback=()=>{
      if(completed||audioSession!==session)return;completed=true;
      if(session.audio){session.audio.onended=null;session.audio.onerror=null;session.audio.pause()}
      speakDevice(item.text,rate,session,next);
    };
    try{
      const a=session.audio||(session.audio=new Audio());
      a.onended=()=>{if(completed||audioSession!==session)return;completed=true;next()};
      a.onerror=fallback;a.src=clip[0];a.playbackRate=rate;a.preservesPitch=true;
      if('webkitPreservesPitch' in a)a.webkitPreservesPitch=true;
      const p=a.play();if(p?.catch)p.catch(fallback);
    }catch{fallback()}
  }
  next();
}
function speak(text,rate=1,context='',speaker=''){playSpeech(text,rate,context,speaker)}
function testFallbackVoice(){playSpeech('Bonjour ! Comment ça va ?',1,'','',true)}
function playAudioRequest(encoded,rate){playSpeech(JSON.parse(decodeURIComponent(encoded)),rate)}
