/* Supabase integration candidate. The public config accepts only a publishable key. */
let accountSession=null,accountLoading=true,accountMode='login',accountError='',accountNotice='',accountBusy=false;
let syncDirty=false,syncBusy=false,syncError='',syncConflict=false;
let cloud=null,cloudUser=null,authEpoch=0,recoveryMode=false,configured=false;
let emailRevealed=false,deletePanelOpen=false,accountActionBusy=false,accountActionMessage='',accountActionError=false;
const legacyKey='envrai-v1';
const cfg=ENVRAI_ACCOUNT_CONFIG;
function validateConfig(){
 try {const u=new URL(cfg.projectUrl);return u.protocol==='https:'&&u.hostname.endsWith('.supabase.co')&&u.pathname==='/'&&!u.username&&!u.password&&!u.search&&!u.hash&&typeof cfg.publishableKey==='string'&&/^sb_publishable_[A-Za-z0-9_-]+$/.test(cfg.publishableKey)&&['https://learnenvrai.com/','http://127.0.0.1:8765/'].includes(cfg.redirectUrl)&&window.location?.origin===new URL(cfg.redirectUrl).origin&&typeof window.supabase?.createClient==='function'}catch{return false}
}
const plainObject=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const safeId=v=>typeof v==='string'&&/^[a-zA-Z0-9_:-]{1,140}$/.test(v)&&!['__proto__','constructor','prototype'].includes(v);
const cleanString=(v,n)=>typeof v==='string'?Array.from(v).slice(0,n).join(''):'';
const bounded=(v,max=1000000000000000,min=0)=>Number.isSafeInteger(v)&&v>=min&&v<=max?v:min;
function normalizedState(source){
 const out=JSON.parse(JSON.stringify(initial));if(!plainObject(source))return out;
 for(const k of ['done','mistakes','toolDone','recapDismissed','vocabSaved','vocabKnown','immersionDone','labDone']){
  if(Array.isArray(source[k]))out[k]=[...new Set(source[k].filter(safeId))];
 }
 for(const k of ['saved','seen','idiomSeen','cultureDone']){
  if(Array.isArray(source[k]))out[k]=[...new Set(source[k].filter(v=>Number.isSafeInteger(v)&&v>=0&&v<10000))];
 }
 for(const k of ['voice','showTranslations','welcomeSeen'])if(typeof source[k]==='boolean')out[k]=source[k];
 if(typeof source.voiceURI==='string')out.voiceURI=cleanString(source.voiceURI,400);
 out.displayName=cleanDisplayName(source.displayName);
 const lesson=all.find(l=>l.id===source.active);
 if(lesson){out.active=lesson.id;const cp=source.checkpoint;if(plainObject(cp))out.checkpoint={step:bounded(cp.step,lesson.questions.length+2),choice:bounded(cp.choice,2,-1),checked:cp.checked===true,score:bounded(cp.score,lesson.questions.length)}}
 if(plainObject(source.levelResult)&&courses.some(c=>c.id===source.levelResult.course))out.levelResult={score:bounded(source.levelResult.score,12),course:source.levelResult.course};
 if(Array.isArray(source.vocabPersonal)){
  const used=new Set();out.vocabPersonal=source.vocabPersonal.filter(w=>plainObject(w)&&safeId(w.id)&&!used.has(w.id)&&used.add(w.id)&&typeof w.fr==='string'&&w.fr.trim()).map(w=>({id:w.id,fr:cleanString(w.fr,160),en:cleanString(w.en,300),example:cleanString(w.example,300),notes:cleanString(w.notes,400),group:'My words',personal:true}));
 }
 for(const k of ['lessonQuestionCounts','recapDone','vocabSchedule','practiceDraws']){
  if(!plainObject(source[k]))continue;
  for(const [id,val] of Object.entries(source[k]))if(safeId(id)){
    if(k==='lessonQuestionCounts')out[k][id]=bounded(val,1000);
    else if(plainObject(val)&&k==='recapDone')out[k][id]={score:bounded(val.score,1000),total:bounded(val.total,1000)};
    else if(plainObject(val)&&k==='vocabSchedule')out[k][id]={stage:bounded(val.stage,5,-1),due:bounded(val.due)};
    else if(plainObject(val)&&k==='practiceDraws'&&Array.isArray(val.queue))out[k][id]={length:bounded(val.length,10000),queue:val.queue.filter(v=>Number.isSafeInteger(v)&&v>=0&&v<10000)};
  }
 }
 return out;
}
function legacyProgress(){try{const source=JSON.parse(localStorage.getItem(legacyKey)||'null');return plainObject(source)?normalizedState(source):null}catch{return null}}
function cloudCheck(result){if(result.error){const e=new Error(result.error.message||'Unable to connect.');e.code=result.error.code;throw e}return result.data}
function registeredDisplayName(user){const m=user?.user_metadata||{};return cleanDisplayName(m.display_name)||cleanDisplayName(m.given_name)||cleanDisplayName(m.name)||cleanDisplayName(m.full_name)}
async function insertInitialProfile(owner,name,legacy=null){
 const state={...normalizedState(legacy),displayName:name,welcomeSeen:false};
 const result=await cloud.from('envrai_progress').insert({user_id:owner,state}).select('user_id,state,revision').single();
 if(result.error?.code==='23505'){
  const row=cloudCheck(await cloud.from('envrai_progress').select('user_id,state,revision').eq('user_id',owner).maybeSingle());
  if(!row)throw Error('Unable to load existing profile.');
  return row;
 }
 return cloudCheck(result);
}
function accountView(){
 const intro='<section class="welcome-intro"><div class="welcome-brand">'+logo()+'</div><p class="welcome-tag">Learn French. For real.</p><div class="welcome-orbit" aria-hidden="true"><span>é.</span></div><h1>French, for the<br>way you live.</h1><p>Real conversations, useful expressions, and a little confidence — at your own pace.</p></section>';
 if(accountLoading)return '<main class="account-loading"><div class="welcome-brand">'+logo()+'</div><p>Checking your account…</p></main>';
 if(!configured)return '<main class="welcome-screen">'+intro+'<section class="welcome-panel"><h2>Accounts are not connected yet.</h2><p class="muted">Open learnenvrai.com using HTTPS. Existing learning progress has not been changed.</p></section></main>';
 const register=accountMode==='register'&&cfg.signupEnabled!==false,reset=accountMode==='reset';
 let html;
 if(recoveryMode){
  html='<h2>Choose a new password</h2><form class="display-name-form account-form" onsubmit="changeAccountPassword(event)"><label for="account-password">New password</label><input id="account-password" type="password" required minlength="12" maxlength="128" autocomplete="new-password"><button class="primary" type="submit">Update password</button></form>';
 }else if(cloudUser&&!accountSession){
  const name=registeredDisplayName(cloudUser),legacy=legacyProgress();
  html='<h2>'+(accountError?'Unable to load your account':name?'Bonjour, '+esc(name)+'.':'Set up your profile')+'</h2>';
  if(accountError)html+='<p class="muted">Your progress has not been replaced.</p><button class="secondary" onclick="loadCloudUser()">Retry</button>';
  else {
   html+='<form class="display-name-form account-form" onsubmit="createCloudProfile(event)">'+(!name?'<label for="account-name">First name or nickname</label><input id="account-name" required maxlength="40" autocomplete="nickname" placeholder="Alex">':'')+(legacy?'<p class="muted">We found learning progress saved in this browser.</p><label class="account-import"><input type="checkbox" id="account-import"> Import the learning progress saved in this browser</label>':'')+'<button class="primary" type="submit" id="account-submit">Continue</button></form>';
  }
  html+='<button class="quiet" onclick="signOutAccount()">Sign out</button>';
 }else{
  html='<h2>'+(register?'Create your account':reset?'Reset your password':'Welcome to En Vrai.')+'</h2><p class="muted">'+(register?'Save your progress and learn on any device.':reset?'We’ll send you a reset link.':'Sign in to continue learning.')+'</p><form class="display-name-form account-form" onsubmit="submitAccount(event)">'+(register?'<label for="account-name">First name or nickname</label><input id="account-name" required maxlength="40" autocomplete="nickname" placeholder="Alex">':'')+'<label for="account-email">Email address</label><input id="account-email" required type="email" autocomplete="email" maxlength="254">'+(reset?'':'<label for="account-password">Password</label><input id="account-password" required type="password" '+(register?'minlength="12" autocomplete="new-password"':'autocomplete="current-password"')+' maxlength="128">')+'<button class="primary" type="submit" id="account-submit">'+(register?'Create account':reset?'Send reset link':'Sign in')+'</button></form>';
  if(!reset)html+='<button class="welcome-account account-google" '+(cfg.googleEnabled?'onclick="signInGoogle()"':'disabled')+'>Continue with Google'+(cfg.googleEnabled?'':' <span>Coming later</span>')+'</button>';
  html+=(register||reset||cfg.signupEnabled!==false?'<button class="quiet account-switch" onclick="switchAccountMode(\''+(register||reset?'login':'register')+'\')">'+(register||reset?'Back to sign in':'New here? Create an account')+'</button>':'')+(register||reset?'':'<button class="quiet account-switch" onclick="switchAccountMode(\'reset\')">Forgot password?</button>');
 }
 return '<main class="welcome-screen">'+intro+'<section class="welcome-panel">'+html+'<p class="account-error" id="account-error" role="alert">'+esc(accountError)+'</p><p class="notice" id="account-notice" aria-live="polite">'+esc(accountNotice)+'</p><p class="account-data-link"><a href="data.html?v=0.76.5">Privacy &amp; account data</a></p></section></main>';
}
function switchAccountMode(mode){if(accountBusy||mode==='register'&&cfg.signupEnabled===false)return;accountMode=mode;accountError='';accountNotice='';render()}
function setAccountError(message){accountError=message;let el=document.getElementById('account-error');if(el)el.textContent=message}
function setAccountNotice(message){accountNotice=message;let el=document.getElementById('account-notice');if(el)el.textContent=message}
async function submitAccount(event){
 event.preventDefault();if(!cloud||accountBusy)return;accountBusy=true;setAccountError('');setAccountNotice('');
 const btn=document.getElementById('account-submit');if(btn)btn.disabled=true;
 try{
  const email=document.getElementById('account-email').value.trim(),password=document.getElementById('account-password')?.value;
  if(accountMode==='register'){
   if(cfg.signupEnabled===false)throw Error('Registration is temporarily closed.');
   const name=cleanDisplayName(document.getElementById('account-name').value);if(!name)throw Error('Choose a name.');
   const data=cloudCheck(await cloud.auth.signUp({email,password,options:{data:{display_name:name},emailRedirectTo:cfg.redirectUrl}}));
   if(!data.session)setAccountNotice('Check your email to confirm your account, then sign in.');else await loadCloudUser();
  }else if(accountMode==='reset'){
   cloudCheck(await cloud.auth.resetPasswordForEmail(email,{redirectTo:cfg.redirectUrl}));
   setAccountNotice('If an account exists for this address, a reset link will be sent.');
  }else{cloudCheck(await cloud.auth.signInWithPassword({email,password}));await loadCloudUser()}
 }catch(e){setAccountError(e.message||'Connection unavailable.')}
 finally{accountBusy=false;if(btn)btn.disabled=false}
}
async function signInGoogle(){
 if(!cloud||!cfg.googleEnabled||accountBusy)return;
 try{cloudCheck(await cloud.auth.signInWithOAuth({provider:'google',options:{redirectTo:cfg.redirectUrl}}))}catch(e){setAccountError(e.message)}
}
async function changeAccountPassword(event){
 event.preventDefault();if(!recoveryMode||accountBusy)return;accountBusy=true;
 try{cloudCheck(await cloud.auth.updateUser({password:document.getElementById('account-password').value}));recoveryMode=false;await cloud.auth.signOut({scope:'local'});clearAccount();accountNotice='Password updated. Sign in with your new password.';render()}
 catch(e){setAccountError(e.message)}
 finally{accountBusy=false}
}
function clearAccount(){
 resetAccountPanel();
 authEpoch++;cloudUser=null;accountSession=null;accountLoading=false;accountMode='login';accountError='';accountNotice='';recoveryMode=false;syncDirty=false;syncBusy=false;syncError='';syncConflict=false;st=JSON.parse(JSON.stringify(initial));page='welcome';current=null;
}
function acceptAccount(account){
 resetAccountPanel();
 accountSession=account;accountLoading=false;accountError='';accountNotice='';syncDirty=false;syncBusy=false;syncError='';syncConflict=false;
 st=normalizedState(account.state);welcomeFlow=!st.welcomeSeen;page=welcomeFlow?'welcome':'home';current=null;isReview=false;vocabStudying=false;vocabStudyDone=false;vocabEdit=null;toolFilter='All';toolIndex=-1;toolChoice=-1;toolChecked=false;
 restoreIdiomHistory();render();window.scrollTo(0,0);
}
async function loadCloudUser(force=false){
 if(!cloud||recoveryMode)return;
 const generation=++authEpoch;
 try{
  const {data:sessionData,error:sessionError}=await cloud.auth.getSession();
  if(generation!==authEpoch)return;
  if(sessionError)throw sessionError;
  if(!sessionData?.session){clearAccount();render();return}
  const {user}=cloudCheck(await cloud.auth.getUser());
  if(generation!==authEpoch)return;
  if(!user){clearAccount();render();return}
  if(accountSession?.id===user.id&&!force)return;
  accountSession=null;cloudUser=user;accountLoading=true;accountError='';render();
  const row=cloudCheck(await cloud.from('envrai_progress').select('user_id,state,revision').eq('user_id',user.id).maybeSingle());
  if(generation!==authEpoch)return;
  if(row){const state=normalizedState(row.state);if(!state.displayName)throw Error('Account data is invalid.');acceptAccount({id:user.id,state,revision:row.revision})}
  else {
   const name=registeredDisplayName(user);
   if(name&&!legacyProgress()){
    const created=await insertInitialProfile(user.id,name);
    if(generation!==authEpoch||cloudUser?.id!==user.id)return;
    acceptAccount({id:user.id,state:created.state,revision:created.revision});
   }else{accountLoading=false;render()}
  }
 }catch(e){if(generation===authEpoch){accountLoading=false;accountError='Unable to load your account. Verify that the progress table has been initialized, then retry.';render()}}
}
async function createCloudProfile(event){
 event.preventDefault();if(!cloudUser||accountBusy)return;
 const name=registeredDisplayName(cloudUser)||cleanDisplayName(document.getElementById('account-name')?.value);if(!name){setAccountError('Choose a name.');return}
 const owner=cloudUser.id;accountBusy=true;
 try{
  const legacy=document.getElementById('account-import')?.checked?legacyProgress():null;
  const data=await insertInitialProfile(owner,name,legacy);if(cloudUser?.id===owner)acceptAccount({id:owner,state:data.state,revision:data.revision});
 }catch(e){setAccountError(e.message||'Unable to save profile.')}
 finally{accountBusy=false}
}
async function initAccounts(){
 configured=validateConfig();if(!configured){accountLoading=false;render();return}
 cloud=window.supabase.createClient(cfg.projectUrl,cfg.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
 cloud.auth.onAuthStateChange((event,session)=>{
  if(event==='SIGNED_OUT'){clearAccount();render();return}
  if(event==='PASSWORD_RECOVERY'){clearAccount();recoveryMode=true;accountLoading=false;render();return}
  if((event==='SIGNED_IN'||event==='INITIAL_SESSION')&&session?.user?.id!==accountSession?.id){
   if(accountSession&&session?.user?.id!==accountSession.id){clearAccount();accountLoading=true;render()}
   setTimeout(()=>{if(!recoveryMode)void loadCloudUser()},0);
  }
 });
 await loadCloudUser();
}
function accountSyncText(){return syncConflict?'Progress conflict: another device saved first.':syncError?syncError:syncBusy||syncDirty?'Saving progress…':''}
function syncBanner(){return '<div class="account-sync" id="account-sync" aria-live="polite">'+syncBannerContent()+'</div>'}
function syncBannerContent(){
 const message=accountSyncText();if(!message)return '';
 return '<span>'+esc(message)+'</span>'+(syncConflict?'<button class="quiet" onclick="downloadUnsavedProgress()">Download this progress</button><button class="quiet" onclick="reloadAccountProgress()">Load server progress</button>':syncError?'<button class="quiet" onclick="flushProgress()">Retry</button><button class="quiet" onclick="downloadUnsavedProgress()">Download this progress</button>':'');
}
function updateSyncBanner(){let el=document.getElementById('account-sync');if(el)el.innerHTML=syncBannerContent()}
function queueProgress(){if(!accountSession)return;syncDirty=true;updateSyncBanner();void flushProgress()}
async function flushProgress(){
 if(!accountSession||syncBusy||syncConflict||!syncDirty)return;
 const owner=accountSession;syncBusy=true;syncError='';updateSyncBanner();
 try{
  while(syncDirty&&owner===accountSession){
   syncDirty=false;
   const revision=cloudCheck(await cloud.rpc('envrai_save_progress',{expected_user:owner.id,expected_revision:owner.revision,next_state:normalizedState(st)}));
   if(owner!==accountSession)return;
   if(revision===null||revision===undefined){syncConflict=true;throw Error('Progress conflict')}
   owner.revision=revision;
  }
 }catch(e){if(owner===accountSession){syncDirty=true;syncError='Progress not saved. Check your connection.'}}
 finally{if(owner===accountSession){syncBusy=false;updateSyncBanner()}}
}
function downloadUnsavedProgress(){
 if(!accountSession)return;
 const blob=new Blob([JSON.stringify({format:'en-vrai-progress',schema:1,exportedAt:new Date().toISOString(),state:normalizedState(st)},null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='en-vrai-progress-backup.json';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
async function reloadAccountProgress(){
 if(!confirm('Load the server version? Unsaved changes in this tab will be discarded. Download a backup first if needed.'))return;
 syncConflict=false;syncDirty=false;await loadCloudUser(true);
}
async function signOutAccount(){
 if(accountActionBusy)return;
 if(syncBusy){alert('Wait until progress has finished saving.');return}
 if(syncDirty&&!confirm('Your latest changes are not saved. Sign out anyway?'))return;
 try{cloudCheck(await cloud.auth.signOut({scope:'local'}));clearAccount();render()}
 catch(e){if(accountSession)alert('Unable to sign out. Try again.');else setAccountError('Unable to sign out. Try again.')}
}
window.addEventListener('beforeunload',event=>{if(syncDirty||syncBusy){event.preventDefault();event.returnValue=''}});


function resetAccountPanel(){emailRevealed=false;deletePanelOpen=false;accountActionMessage='';accountActionError=false}
function currentAccountEmail(){return accountSession&&cloudUser?.id===accountSession.id&&typeof cloudUser.email==='string'?cloudUser.email:''}
function accountSettingsView(){
 const email=currentAccountEmail();
 return '<section class="panel account-settings"><h2>Your account</h2><div class="settingsrow"><div><strong>Email address</strong><div class="account-masked" id="account-email-value">'+(emailRevealed&&email?esc(email):'••••••••••••')+'</div></div><button class="secondary" onclick="toggleAccountEmail()" aria-controls="account-email-value" aria-expanded="'+emailRevealed+'" '+(!email?'disabled':'')+'>'+(emailRevealed?'Hide':'Reveal')+'</button></div><div class="settingsrow"><div><strong>Password</strong><div class="account-masked">••••••••••••</div></div><button class="secondary" onclick="requestAccountPasswordReset()" '+(!email||accountActionBusy?'disabled':'')+'>Change</button></div><div class="account-settings-actions"><button class="secondary" onclick="signOutAccount()" '+(accountActionBusy?'disabled':'')+'>Sign out</button><button class="account-danger" onclick="openAccountDeletion()" '+(accountActionBusy?'disabled':'')+'>Delete your account</button></div>'+(deletePanelOpen?'<form class="account-delete-form display-name-form" onsubmit="submitAccountDeletion(event)"><h3>Delete your account?</h3><p>This permanently removes your account and all saved learning progress. It cannot be undone.</p><label for="delete-account-password">Current password</label><input id="delete-account-password" type="password" autocomplete="current-password" maxlength="128" required><label for="delete-account-confirm">Type DELETE to confirm</label><input id="delete-account-confirm" autocomplete="off" spellcheck="false" maxlength="6" required><div class="account-settings-actions"><button class="secondary" type="button" onclick="cancelAccountDeletion()" '+(accountActionBusy?'disabled':'')+'>Cancel</button><button class="account-danger" id="delete-account-submit" type="submit" '+(accountActionBusy?'disabled':'')+'>Permanently delete account</button></div></form>':'')+'<p class="account-action-message'+(accountActionError?' account-error':'')+'" id="account-action-message" role="status">'+esc(accountActionMessage)+'</p></section>';
}
function toggleAccountEmail(){if(!currentAccountEmail())return;emailRevealed=!emailRevealed;render()}
function openAccountDeletion(){if(!accountSession||accountActionBusy)return;emailRevealed=false;deletePanelOpen=true;accountActionMessage='';accountActionError=false;render();document.getElementById('delete-account-password')?.focus?.()}
function cancelAccountDeletion(){if(accountActionBusy)return;deletePanelOpen=false;accountActionMessage='';accountActionError=false;render()}
function accountActionStatus(message,isError=false){accountActionMessage=message;accountActionError=isError;const el=document.getElementById('account-action-message');if(el){el.textContent=message;el.classList?.toggle('account-error',isError)}}
async function requestAccountPasswordReset(){
 const email=currentAccountEmail();
 if(!email||accountActionBusy)return;
 if(!confirm('Send a password reset email to your account address?'))return;
 accountActionBusy=true;accountActionStatus('Sending reset email…');
 try{cloudCheck(await cloud.auth.resetPasswordForEmail(email,{redirectTo:cfg.redirectUrl}));accountActionStatus('Check your email to change your password.')}
 catch(e){accountActionStatus('Could not send the reset email. Please try again.',true)}
 finally{accountActionBusy=false;if(page==='profile')render()}
}
async function submitAccountDeletion(event){
 event.preventDefault();
 const owner=accountSession?.id,email=currentAccountEmail(),pwd=document.getElementById('delete-account-password'),typed=document.getElementById('delete-account-confirm');
 if(!owner||!email||accountActionBusy||!deletePanelOpen)return;
 if(typed?.value!=='DELETE'){accountActionStatus('Type DELETE to confirm.',true);return}
 if(syncBusy){accountActionStatus('Wait until the current save has finished.',true);return}
 const password=pwd?.value;if(!password)return;
 if(!confirm('Permanently delete this account and all of its learning progress?'))return;
 accountActionBusy=true;const btn=document.getElementById('delete-account-submit');if(btn)btn.disabled=true;
 accountActionStatus('Verifying your password…');
 try{
  const verified=cloudCheck(await cloud.auth.signInWithPassword({email,password}));
  if(pwd)pwd.value='';
  if(verified?.user?.id!==owner||accountSession?.id!==owner)throw Error('Account changed. Sign in again.');
  accountActionStatus('Deleting your account…');
  const deleted=cloudCheck(await cloud.rpc('envrai_delete_my_account',{expected_user:owner}));
  if(deleted!==true)throw Error('Deletion not confirmed.');
  try{await cloud.auth.signOut({scope:'local'})}catch{}
  clearAccount();accountNotice='Your account has been deleted.';render();
 }catch(e){if(pwd)pwd.value='';accountActionStatus('Account deletion could not be completed. Verify your password and try again, or contact support.',true)}
 finally{accountActionBusy=false;if(btn)btn.disabled=false}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&emailRevealed){emailRevealed=false;if(page==='profile')render()}});
