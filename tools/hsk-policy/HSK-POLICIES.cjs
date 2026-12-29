"use strict";
// Pure source transformation. The input files are data, never loaded as modules.
const stamp = 'December 28, 2026';
const names = {terms:'Terms of Use',privacy:'Privacy Policy'};
const publicHome = 'https://www.wangmethodoflearning.com/tools/hsk/';
const copies = {
  "terms": [
    [
      "About this app",
      "These Terms of Use cover the HSK 1-6 Companion App, part of the WMOL Learning System. Wang Method LLC provides the app under the name Wang Method of Learning (WMOL). Store listings may identify the developer as William Wang or Wang Method Of Learning. Your receipt identifies the seller for your purchase.",
      "For App Store downloads, Apple’s standard end user license agreement applies to the software license. These terms describe WMOL’s study content, access and related services.",
      "Use the app for independent Chinese study, vocabulary review, sentence practice, listening and speaking practice. WMOL is independent of the HSK exam administrators. They do not sponsor, endorse or approve this app. Practice results cannot guarantee fluency, a particular score, admission, certification or employment."
    ],
    [
      "Free study and Premium",
      "Guided study is available through HSK 5. HSK 6 is in development. Check the lessons marked free in your installed version before purchasing. Older versions and store product names can describe access differently. If your version offers a two-week preview per level, it includes Weeks 1 and 2 of each available level from HSK 1 through HSK 5. These free lessons do not start a paid subscription.",
      "Premium unlocks the additional material described in your purchase screen. Early access content, features and availability can change as we improve the app. Base your purchase on what is available today."
    ],
    [
      "Your account and devices",
      "You can study as a guest. Where connected access is available, use Apple or Google to sign in to WMOL. Use the same sign-in method and WMOL account when connecting another device. Your store login and checkout email alone do not link a purchase to a WMOL account.",
      "Connected access supports up to two devices per account. Disconnect a device you no longer use before adding a replacement. A replacement waiting period may apply as shown in the app. Keep your account and access codes private. A purchase linked to one account cannot automatically be transferred to another."
    ],
    [
      "Progress, downloads and offline study",
      "Guest progress is saved on your device. In builds with progress sync, signing in starts automatic sync of supported study records. Reconnect before switching devices so recent changes can be saved. Updates, sign-in, downloads, access checks and synchronization need an internet connection.",
      "Downloaded lessons can be used offline while your access remains valid. Some downloads may remain on your device but lock when access ends. Clearing storage, resetting the app or removing it can erase local work, including changes that have not synced."
    ],
    [
      "Subscriptions and cancellation",
      "Check the price, currency, billing period and renewal terms before confirming. A monthly subscription renews automatically until canceled. Manage an Apple purchase in Apple subscriptions, a Google Play purchase in Play subscriptions, and a web purchase through the subscription management link in your billing email or the web billing portal.",
      "Signing out, disconnecting a device, using a school code, deleting your WMOL account or uninstalling the app does not cancel billing. Cancel through the original purchase channel to stop renewal. Access generally continues until the end of the paid period."
    ],
    [
      "Restoring access and refunds",
      "For a store purchase, use the original store account and Restore Purchases. For connected access, use the linked WMOL account and refresh access. Recreating an account with the same email does not guarantee recovery of an earlier purchase.",
      "Request store refunds through Apple or Google Play. For web billing or a missing purchase, contact WangMethodOfLearning@gmail.com. Refunds, reversals, expiration or revocation can end the related access. Applicable consumer rights remain in effect."
    ],
    [
      "School access",
      "Where available, an eligible school code assigns one learner a seat for one year under the school’s agreement, with up to two connected devices. Re-entering the same code does not extend the original expiry or grant another learner a seat. A school seat is separate from any personal subscription. Check your renewal settings if you already pay for access."
    ],
    [
      "Referral codes",
      "Where offered, a referral code is optional. It does not change the purchase price or unlock lessons. The referring person or organization may receive compensation for qualifying purchases. School access does not require a purchase referral."
    ],
    [
      "Signing out, disconnecting and deleting",
      "Signing out ends the current session. Disconnecting removes a device from connected access. To request deletion of your WMOL account and associated data, use Delete Account where available in Settings or contact WangMethodOfLearning@gmail.com. You can make the request without reinstalling the app. See the Privacy Policy for verification, retention and local data details. Deleting a WMOL account leaves your Apple or Google account intact."
    ],
    [
      "Acceptable use",
      "You may not misuse the app, copy or scrape app content, resell or redistribute premium materials, reverse engineer the app, bypass paywalls, interfere with app access, or use the app or its content to create competing products or derivative datasets without permission."
    ],
    [
      "Intellectual property",
      "The app’s content, learning structure, study plans, app design, wording, organization, premium content, software, branding, and related materials are owned by Wang Method LLC or its licensors, except for third-party materials used with permission or under applicable rights."
    ],
    [
      "Availability and warranties",
      "We try to keep the app useful and reliable, but the app may contain errors, interruptions, inaccurate content, incomplete content, unavailable downloads, or compatibility issues. The app is provided “as is” and “as available” to the fullest extent permitted by law."
    ],
    [
      "Limits on liability",
      "To the fullest extent permitted by law, Wang Method LLC and its contributors will not be liable for indirect, incidental, consequential, special, exemplary, or punitive damages, or for lost data, lost progress, exam outcomes, learning outcomes, business losses, or subscription issues handled by app marketplaces."
    ],
    [
      "Changes and contact",
      "We may revise these terms as the app changes. We will post updates here with a revised date. Contact WangMethodOfLearning@gmail.com for questions, accessible formats, purchase support or to report an error or misuse."
    ]
  ],
  "privacy": [
    [
      "Who this covers",
      "Wang Method LLC provides the HSK 1-6 Companion App as part of the WMOL Learning System under the name Wang Method of Learning (WMOL). This policy covers guest study and the connected features available in your version. You can study as a guest. Sign-in, sync, school access and web billing depend on the version and platform you use."
    ],
    [
      "Studying on your device",
      "The app saves your study plan, lesson progress, answers, practice and review history, paused sessions, preferences, reminders, downloaded materials and cached access status on your device. It uses these records to resume lessons, schedule review and make downloaded content available offline. If you enter a name for greetings, you may use a nickname.",
      "While you study as a guest, progress stays on the device. Purchases, content downloads and support requests can still involve online services. We cannot retrieve or export information that exists only on your device."
    ],
    [
      "Google and Apple sign-in",
      "If you choose Google or Apple sign-in, the provider authenticates you. Supabase processes and stores your provider identifier, email address or Apple relay address, available basic profile details such as your name or profile image if provided, and account and session information. WMOL uses this information to identify the account, recognize returning users, secure access and connect eligible devices and purchases. We do not receive your Google or Apple password.",
      "Our access service on Cloudflare uses a WMOL account identifier to connect your signed-in session with device records, study records where sync is available and a RevenueCat customer identifier. We use Google account information for these account features and support. We do not sell Google user data or use it for advertising. You can revoke access in your Google Account settings. Revoking access does not by itself delete your WMOL records."
    ],
    [
      "Sync and connected devices",
      "In versions with sync, signing in starts automatic synchronization. Study records from this device, including earlier progress, may then be associated with your account. These records may include level and lesson identifiers, completion, answers, results, saved practice sessions, review history, timestamps and study settings. WMOL uses Cloudflare storage to restore your place and reconcile changes between connected devices when they are online.",
      "Account and device identifiers, device labels, session and connection times, and access records help us verify purchases, enforce device limits, manage replacements and prevent misuse. Signing out or disconnecting a device may leave local copies. If you share a device, review and clear local data before handing it to someone else."
    ],
    [
      "Speaking practice and microphone access",
      "The app asks for microphone permission if you choose to record a speaking exercise. It uses the recording for playback on your device. Speaking practice does not require sending a voice recording to WMOL for grading. If you attach audio to a support message, we receive that attachment. Manage microphone access and device backups in your device settings."
    ],
    [
      "Downloads and reminders",
      "The app may connect to Cloudflare to retrieve lesson lists, protected packs and access keys. Downloaded content may stay on your device after access expires. Network services may process IP addresses, request times, device or browser information and security logs to deliver content and protect the service.",
      "If you allow reminders, the app schedules local notifications on your device. You can turn them off in your device settings."
    ],
    [
      "Purchases and restoring access",
      "Apple and Google process store purchases. Where web checkout is available, RevenueCat and its payment processor handle checkout, billing details, receipts and subscription management. WMOL does not receive your full card number.",
      "RevenueCat and WMOL use customer and device identifiers, product and transaction references, store, subscription status, purchase and expiration times, renewals, cancellations and refunds to verify and restore access, resolve billing issues and prevent duplicate claims. A support ID helps locate a purchase record. It is not proof of ownership."
    ],
    [
      "School access and referrals",
      "When you redeem a school code, WMOL may store the code reference, institution, assigned account, device associations, redemption date, seat status and expiry to administer the seat. The school agreement governs reporting and retention. Ask your school or contact us about what your program can see. Redeeming a code does not cancel a personal subscription.",
      "Where referral tracking is enabled, WMOL may store purchase events even without a code. These may include customer and transaction identifiers, product, store, dates, amounts, currency and refund status. If you enter an eligible code, WMOL links it to the purchase to verify eligibility and reconcile referral payments. A referral code does not give the referrer access to your study history."
    ],
    [
      "Support, service providers and sharing",
      "When you contact us, we receive your address, message and any screenshots, recordings, support identifiers or other attachments you send. We use them to respond, resolve problems, improve the app and document support requests. Avoid sending passwords, private keys, payment details or other people’s information.",
      "WMOL shares the information needed to operate these features with the providers described above. We may also disclose information when required by law or to investigate abuse and protect users. External services such as your email app or Discord apply their own policies when you open them. WMOL does not sell personal information or use study progress for third-party advertising."
    ],
    [
      "Children’s privacy",
      "The app is intended for general language-learning audiences and is not directed to children under 13. Children under 13 should use the app only with a parent or legal guardian and should not enter a real name, email address, or other personal information into the app or support messages without parent or guardian permission.",
      "If you believe a child has shared personal information with us, contact us so we can investigate and address the request."
    ],
    [
      "Account deletion and privacy requests",
      "To request deletion of your HSK account and associated data without installing the app, email WangMethodOfLearning@gmail.com with the subject “HSK account deletion”. Identify the account using its sign-in email or relay address. Do not send a password or verification code. We may ask you to verify ownership before we act. We will confirm the status of your request and explain any records we must retain. You can also use Delete Account in Settings where available.",
      "You may use the same contact to ask for access, correction, export or deletion of data we control. Account deletion covers the WMOL sign-in, linked devices and associated cloud study records, subject to the retention limits below. It does not delete your Google or Apple account or cancel a subscription. Manage billing through the original purchase provider.",
      "To remove local data, use the available reset controls, clear app storage or remove the app on each device. Review backups separately. Deleting a local copy does not remove a cloud account or records on other devices."
    ],
    [
      "Retention and security",
      "We retain sign-in details, including the provider ID and account email, and synchronized study records while needed to maintain your account and handle requests. Purchase ownership references, device claim records, referral and school records, security logs, receipts and support correspondence may remain after account deletion for restoration, accounting, dispute resolution, security, fraud prevention or legal obligations. Stores, billing services and schools may retain separate records under their policies or agreements.",
      "The app uses reasonable technical measures designed to protect app functionality and downloaded content, including encrypted storage for certain downloaded content packs and hash verification for content integrity. No method of storage or transmission is perfectly secure."
    ],
    [
      "Updates, accessibility and contact",
      "We will update this policy when our data practices change and post the revision date here. For privacy questions, accessibility help, an alternative format or to report a problem, email WangMethodOfLearning@gmail.com."
    ]
  ]
};
function stop(msg) {throw Object.assign(new Error(msg),{safe:true})}
const paragraphs = k => copies[k].map(([h,...body])=>h+'\n\n'+body.join('\n\n'));
function plain(k,withTitle) {
  return [withTitle?names[k]:'','Last updated '+stamp,...paragraphs(k)].filter(Boolean).join('\n\n');
}
function kindOf(key) {
  if(!key||/url|uri|date|version|label|contact|title|styles?|button|testID|caption|dialogOpen|clicked|href|icon|link|event|route/i.test(key)) return;
  const t=/terms(?:ofuse|ofservice)?|tosText/i.test(key),p=/privac(?:y|ies)/i.test(key);
  return t!==p ? (t?'terms':'privacy') : undefined;
}
function space(src,i){
  while(i<src.length){
    if(/\s/.test(src[i])){i++;continue}
    if(src.startsWith('//',i)){let n=src.indexOf('\n',i+2);i=n<0?src.length:n+1;continue}
    if(src.startsWith('/*',i)){let n=src.indexOf('*/',i+2);if(n<0)throw Error();i=n+2;continue}
    break
  }return i
}
// Parse plain strings, arrays and keyed records. Reject expressions, spreads and interpolation.
function parse(src,start,depth=0){
  let i=space(src,start);const begin=i,ch=src[i++];if(depth>8||i>=src.length)throw Error();
  if(ch==='"'||ch==="'"||ch.charCodeAt(0)===96){
    let value='';
    for(;i<src.length;i++){
      let c=src[i];
      if(c===ch)return {begin,end:i+1,value,quote:ch};
      if(c==='\\'){
        const y=src[++i];if(y==='u'&&/^[a-f\d]{4}/i.test(src.slice(i+1,i+5))){value+=String.fromCharCode(parseInt(src.slice(i+1,i+5),16));i+=4}
        else if(y==="n"||y==="r"||y==="t")value+=({n:'\n',r:'\r',t:'\t'})[y];
        else if(y===ch||y==='\\'||y==='/'||y==='"'||y==="'")value+=y;
        else throw Error()
      } else if(ch.charCodeAt(0)===96&&c==='$'&&src[i+1]==='{')throw Error();
      else if(ch.charCodeAt(0)!==96&&/[\n\r]/.test(c))throw Error();
      else value+=c;
    }throw Error()
  }
  if(ch!=='['&&ch!=='{')throw Error();
  const array=ch==='[',end=array?']':'}',items=[],value=array?[]:Object.create(null);
  while(i<src.length){
    i=space(src,i);if(src[i]===end)return {begin,end:i+1,value,items};
    if(items.length>250)throw Error();
    let key=items.length;
    if(!array){
      let m=/^[A-Za-z_$][\w$]*/.exec(src.slice(i,i+100));
      if(m){key=m[0];i+=key.length}else{let parsed=parse(src,i,depth+1);if(!parsed.quote)throw Error();key=parsed.value;i=parsed.end}
      if(Object.prototype.hasOwnProperty.call(value,key)||key==='__proto__')throw Error();
      i=space(src,i);if(src[i++]!==':')throw Error()
    }
    let item=parse(src,i,depth+1);item.key=key;items.push(item);value[key]=item.value;
    i=space(src,item.end);
    if(src[i]===',')i++;else if(src[i]!==end)throw Error()
  }throw Error()
}
const str=x=>typeof x==='string';
const keyed=x=>x!==null&&!Array.isArray(x)&&typeof x==='object';
const getKey=(obj,r)=>Object.keys(obj).find(x=>r.test(x));
function suitable(v,k){
  const txt=JSON.stringify(v);
  if(txt.length<340||txt.length>65000||/<(p|div|h[1-6]|section|ul)\b|className=|BEGIN PRIVATE KEY|\.workers\.dev|supabase\.co|pay\.rev\.cat|AWS SAA|Security\+ Companion|SHRM Companion/i.test(txt))return false;
  const anchors=k==='privacy'?[/privacy|personal information|personal data/i,/collect|stor(?:e|age)|process/i,/study|device|progress|record/i,/microphone|contact|retention|support|delet/i]:[/terms|use of|educational|agreement/i,/subscri|purchase|payment|premium/i,/ownership|licen[sc]|intellectual|guarantee|liability|rights|warrant|misuse|prohibited/i,/study|app|learning|access/i];
  return anchors.filter(r=>r.test(txt)).length>=3
}
function renderString(v,k){
  let withTitle=/^\s*(?:HSK[^\n]*?[-|·]\s*)?(?:terms of use|privacy policy|terms of service)(?:\b|$)/i.test(v)
  return plain(k,withTitle);
}
function remakeArray(a,k,includeStamp=true){
  if(!a.length)throw Error();
  const base=copies[k].map(([h,...p])=>[h,p.slice()]);
  if(includeStamp)base.unshift(['Last updated',[stamp]]);
  if(a.every(str)){
    let rows=base.map(([h,p])=>h+'\n\n'+p.join('\n\n'));
    if(a[0].trim().toLowerCase()===names[k].toLowerCase())rows.unshift(names[k]);return rows
  }
  if(a.every(v=>Array.isArray(v)&&v.length===2&&str(v[0])&&str(v[1])))return base.map(([h,p])=>[h,p.join('\n\n')]);
  if(a.every(v=>Array.isArray(v)&&v.length===2&&str(v[0])&&Array.isArray(v[1])&&v[1].every(str)))return base;
  if(!a.every(keyed))throw Error();
  const h=getKey(a[0],/^(heading|title|label|header|name|h)$/i),p=getKey(a[0],/^(text|body|content|paragraphs|details|lines|copy|description|p|items)$/i);
  if(!h||!p||a.some(v=>Object.keys(v).length!==2||!str(v[h])))throw Error();
  if(a.every(v=>str(v[p])))return base.map(([title,lines])=>({[h]:title,[p]:lines.join('\n\n')}));
  if(a.every(v=>Array.isArray(v[p])&&v[p].every(str)))return base.map(([title,lines])=>({[h]:title,[p]:lines}));
  throw Error()
}
function emit(node,value,src){
  if(str(value)&&node.quote&&node.quote.charCodeAt(0)===96&&value.indexOf(String.fromCharCode(96))===-1&&!value.includes('$'+'{')&&!value.includes('\\'))return node.quote+value+node.quote;
  return JSON.stringify(value,null,2)
}
function change(src,label){
  if(!/\bHSK\b|HSK_|hsk-|hsk[A-Z]|HSK[A-Z]/i.test(src))stop(label+' does not identify HSK.');
  let edits=[],marks={terms:[],privacy:[]},unsupported=0,ends=[],shapes=[];
  const set=(node,value)=>edits.push({a:node.begin,b:node.end,newText:emit(node,value,src)});
  const fields= /^(title|heading|header|label|name|id|key|updated|lastUpdated|lastUpdatedAt|date|effectiveDate|updatedAt|version|sections|blocks|paragraphs|body|lines|items|content|text|url|href|intro|subtitle|description|summary|lastUpdatedLabel)$/i;
  const updated=/^(updated|lastUpdated|lastUpdatedAt|date|effectiveDate|updatedAt|lastUpdatedLabel)$/i;
  function rewrite(node,k){
    const v=node.value;let before=edits.length;
    if(/(?:2026-12-(?:29|30|31)|Dec(?:ember)?\s+(?:29|30|31),?\s+2026)/i.test(JSON.stringify(v)))stop(label+' appears to have a later revision.');
    if(/(?:last updated|effective(?: date)?)[^0-9]{0,30}(?:\d{1,2},?\s+)?20(?:2[7-9]|[3-9][0-9])/i.test(JSON.stringify(v)))stop(label+' appears to have a later revision.');
    try{
      if(str(v))set(node,renderString(v,k));
      else if(Array.isArray(v))set(node,remakeArray(v,k));
      else if(keyed(v)){
        if(Object.keys(v).some(x=>!fields.test(x)))throw Error();
        const body=node.items.find(n=>/^(sections|blocks|paragraphs|body|lines|items|content|text)$/i.test(n.key)&&suitable(n.value,k));
        if(!body)throw Error();
        let hasDate=false;
        for(const prop of node.items){
          if(prop===body)continue;
          const x=prop.key, y=prop.value;if(!str(y))throw Error();
          if(updated.test(x)){set(prop,formatDate(y));hasDate=true}
          else if(/^(title|heading|header|label|name)$/i.test(x)&&/terms|privacy/i.test(y))set(prop,names[k]);
          else if(/^(intro|subtitle|description|summary)$/i.test(x))set(prop,k==='terms'?'How you can use the HSK 1-6 Companion App.':'How the HSK 1-6 Companion App handles your information.');
          else if(/^(url|href)$/i.test(x)&&y.startsWith(publicHome))set(prop,publicHome+k+'/');
          else if(y.length>85)throw Error()
        }
        if(Array.isArray(body.value))set(body,remakeArray(body.value,k,!hasDate));
        else if(str(body.value))set(body,hasDate?paragraphs(k).join('\n\n'):plain(k,false));
        else throw Error();
      }else throw Error();
      marks[k].push([node.begin,node.end]);
    }catch{edits.length=before;unsupported++}
  }
  function formatDate(v){
    if(/^\d{4}-\d\d-\d\d$/.test(v))return '2026-12-28';
    let z=v.match(/^((?:last updated|updated|effective)(?: on)?\s*[:·-]?\s*)?/i);return (z?.[1]||'')+stamp;
  }
  // Only plain assignments or named data properties are candidates.
  const re=/(?:^|[\n\r{,;])\s*(?:(?:export\s+)?(?:const|let|var)\s+)?["']?([A-Za-z_$][\w$]*(?: [Oo]f [Uu]se| [Pp]olicy)?)["']?\s*(?::\s*[^=;\r\n{}"'<>]{1,85})?\s*([=:])\s*/gm;
  for(let m;(m=re.exec(src));){
    let key=m[1],k=kindOf(key),offset=re.lastIndex;
    const isDate=/^(?=.*(?:terms|privacy|polic|legal))(?=.*(?:date|updated|effective))/i.test(key);
    const isWeb=/(url|href|link)$/i.test(key)&&kindOf(key.replace(/(url|href|link)$/i,''));
    if((!k&&!isDate&&!isWeb)||ends.some(([a,b])=>a<=offset&&offset<b))continue;
    let outer=/^Object\.freeze\(\s*/.exec(src.slice(offset,offset+100));
    if(outer)offset+=outer[0].length;
    let node;try{node=parse(src,offset)}catch{continue}
    let tail=src.slice(node.end,node.end+160);
    if(outer){if(!/^\s*(?:as const\s*)?\)/.test(tail))continue;tail=tail.replace(/^\s*(?:as const\s*)?\)/,'')}
    if(Array.isArray(node.value)&&node.value.every(str))tail=tail.replace(/^[ \t]*\.join\(\s*["'](?:\\n|\s)*["']\s*\)/,'');
    if(!/^(?:[ \t]*(?:as\s+const\b|satisfies\s+[\w.]+)?[ \t]*(?:[,;}\]\r\n]|$|\/\/))/.test(tail))continue;
    if(isWeb){
      if(str(node.value)&&[publicHome,publicHome.slice(0,-1),publicHome+'#terms',publicHome+'#privacy'].includes(node.value))set(node,publicHome+isWeb+'/');
      continue;
    }
    if(isDate){if(str(node.value)&&node.value.length<65&&/20\d\d/.test(node.value))set(node,formatDate(node.value));continue}
    if(!k||!suitable(node.value,k))continue;
    shapes.push(k+' '+(str(node.value)?'text':Array.isArray(node.value)?'list':'record'));
    ends.push([node.begin,node.end]);rewrite(node,k)
  }
  if(unsupported||!marks.terms.length||!marks.privacy.length||marks.terms.length!==marks.privacy.length||marks.terms.length>3)
    stop(label+' needs a different policy layout. Recognized '+(shapes.join(', ')||'no complete pair')+'.');
  edits.sort((a,b)=>b.a-a.a);
  let out=src,last=src.length;
  for(const e of edits){if(e.b>last)stop(label+' overlapping sections.');last=e.a;
    let parsed=parse(e.newText+' ',0);if(parsed.end!==e.newText.length)stop(label+' text verification failed.');
    out=out.slice(0,e.a)+e.newText+out.slice(e.b)
  }
  for(const k of ['terms','privacy'])for(const row of copies[k])for(const p of row)if(!out.includes(p)&&!out.includes(JSON.stringify(p).slice(1,-1)))stop(label+' content check failed.');
  return out
}

const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const log=[];
const say=line=>{log.push(line);console.log(line)};
function reg(p){
  return fs.existsSync(p)&&fs.lstatSync(p).isFile()&&!fs.lstatSync(p).isSymbolicLink()
}
function checkdirs(root,rel){
  let cur=root;for(const seg of rel.split('/').slice(0,-1)){
    cur=path.join(cur,seg);
    if(!fs.existsSync(cur)||!fs.lstatSync(cur).isDirectory()||fs.lstatSync(cur).isSymbolicLink())return false
  }return reg(path.join(root,rel))
}
function read(p){
  if(!reg(p)||fs.statSync(p).size>24000000)stop('Expected a regular HSK source file.');
  let buf=fs.readFileSync(p),str=buf.toString('utf8');
  if(!Buffer.from(str).equals(buf)||str.includes('\u0000'))stop('Unexpected source file encoding.');
  return str
}
function applyFiles(launcher,undo){
  if(!launcher||path.basename(launcher).toLowerCase()!=='wire-hsk.cmd'||!reg(launcher))stop('Select WIRE-HSK.cmd in the extracted HSK package.');
  const root=fs.realpathSync(path.dirname(path.resolve(launcher)));
  const candidates=['App','', 'HSK/App','HSK'].filter(f=>{
    return checkdirs(root,(f?f+'/':'')+'mobile/lib/hsk-policies.ts')&&checkdirs(root,(f?f+'/':'')+'desktop/preview.tsx');
  });
  if(candidates.length>1)stop('Multiple sets of HSK source files in this folder. Choose a single extracted package.');
  const base=candidates.length===1?path.join(root,candidates[0]):null;
  if(!base||fs.lstatSync(base).isSymbolicLink())stop('Could not find both HSK mobile and desktop sources beside this launcher.');
  const pairs=[['mobile/lib/hsk-policies.ts','Mobile'],['desktop/preview.tsx','Desktop']].map(([rel,label])=>{
    let file=path.join(base,rel),old=read(file);
    return {rel,label,file,old,oldId:hash(old),backupName:label+'.original'}
  });
  const safe=path.join(process.env.LOCALAPPDATA||require('node:os').homedir(),'WMOL','HSK-Policy-Backups',hash(base.toLowerCase()).slice(0,20),'20261228');
  const state=path.join(safe,'manifest.json');
  let existing=reg(state)?JSON.parse(read(state)):null;
  if(undo){
    if(!existing)stop('No backup found for this selection.');
    for(let [i,p] of pairs.entries()){
      let info=existing[i];p.next=read(path.join(safe,p.backupName));
      if(!info||hash(p.next)!==info.oldId||![info.oldId,info.newId].includes(p.oldId))stop('Restore stopped to preserve a newer source change.');
    }
  }else{
    for(const p of pairs){
      p.next=change(p.old,p.label);
      if(change(p.next,p.label)!==p.next)stop(p.label+' produced an inconsistent second result.');
      p.newId=hash(p.next);
      say('PASS | '+p.label+' Terms of Use and Privacy Policy identified.');
    }
    if(pairs.every(p=>p.next===p.old))return 'CURRENT | Both app sources already have the December 28 policy text.';
    if(existing){
      for(let [i,p] of pairs.entries()){
        let info=existing[i];
        if(!info||info.newId!==p.newId||![info.oldId,info.newId].includes(p.oldId)||hash(read(path.join(safe,p.backupName)))!==info.oldId)stop('Backup differs from the selected source. Preserved both.');
      }
    }else{
      fs.mkdirSync(safe,{recursive:true});
      for(let p of pairs){
        const copy=path.join(safe,p.backupName);fs.writeFileSync(copy,p.old,{flag:'wx',mode:0o600});
        if(read(copy)!==p.old)stop('Could not confirm both backups.');
      }
      fs.writeFileSync(state,JSON.stringify(pairs.map(({oldId,newId})=>({oldId,newId}))),{flag:'wx',mode:0o600});
    }
  }
  // Stage both siblings, then replace only the exact input versions just read.
  const done=[],temps=[];
  function temp(p,value){
    let f=p.file+'.'+crypto.randomBytes(9).toString('hex')+'.tmp';
    fs.writeFileSync(f,value,{flag:'wx',mode:fs.statSync(p.file).mode});temps.push(f);
    if(read(f)!==value)stop('Temporary copy verification failed.');return f
  }
  try{
    for(const p of pairs)if(p.next!==p.old)p.tmp=temp(p,p.next);
    for(const p of pairs){
      if(read(p.file)!==p.old)stop('A source file changed while the updater was running.');
      if(p.tmp){fs.renameSync(p.tmp,p.file);done.push(p)}
    }
    for(const p of pairs)if(read(p.file)!==p.next)stop('Readback failed.');
  }catch(err){
    let ok=true;for(let p of done.reverse()){
      try{if(read(p.file)!==p.next){ok=false;continue}
        fs.renameSync(temp(p,p.old),p.file);if(read(p.file)!==p.old)ok=false
      }catch{ok=false}
    }
    stop(ok?'Update stopped. No changes from this run remain.':'Restore incomplete. Preserve your backups in LocalAppData / WMOL / HSK-Policy-Backups.');
  }finally{for(let t of temps){try{if(fs.existsSync(t))fs.unlinkSync(t)}catch{}}}
  return undo?'RESTORED | Original HSK mobile and desktop source files verified.':'UPDATED | iOS and Android mobile source, Windows and macOS desktop source. Both notices verified. Original files backed up.'
}
// Match visible headings and paragraphs in order. Masked email addresses are
// reported separately. The checker never decodes the site's email protection.
function comparePublic(html,key) {
  const email='WangMethodOfLearning@gmail.com';
  const mask='[email protected]';
  const textOnly=s=>s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&')
    .replace(/&#(?:39|x27);|&apos;/gi,"'").replace(/&rsquo;|&#8217;/g,'’')
    .replace(/&ldquo;|&#8220;/g,'“').replace(/&rdquo;|&#8221;/g,'”')
    .replace(/&nbsp;|&#160;|&#xa0;/gi,' ').replace(/\s+/g,' ').trim();
  const rows=Array.from(html.matchAll(/<(h2|p)\b[^>]*>([\s\S]*?)<\/\1\s*>/gi),m=>[m[1].toLowerCase(),textOnly(m[2])]);
  const starts=rows.flatMap(([tag,line],i)=>tag==='p'&&/^Last updated\b/i.test(line)?[i]:[]);
  if(starts.length!==1)return {match:false};
  const content=rows.slice(starts[0]);
  const expected=[['p','Last updated '+stamp],...copies[key].flatMap(([title,...body])=>[['h2',title],...body.map(p=>['p',p])])];
  if(content.length!==expected.length)return {match:false};
  let masked=false;
  const match=expected.every(([tag,line],i)=>{
    const [actual,v]=content[i];
    if(actual!==tag)return false;
    if(v===line)return true;
    if(line.includes(email)&&v===line.replaceAll(email,mask)){masked=true;return true}
    return false
  });
  return {match,masked}
}
function inspectPage(html,part,label,need){
  const clean=html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'').replace(/<!--[\s\S]*?-->/g,'');
  const pending='OPEN | '+label+' page does not show the expected revision.';
  if(!need.every(s=>clean.includes(s)))return pending;
  let results=[];
  if(part){
    const articles=[...clean.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article\s*>/gi)];
    if(articles.length!==1)return pending;
    results.push(comparePublic(articles[0][1],part.slice(0,-1)));
    if(part==='privacy/'&&!/\bid=["']account-deletion["']/i.test(articles[0][1]))return pending
  }else{
    const boxes=[...clean.matchAll(/<div\b[^>]*\bdata-hsk-policy=["'](terms|privacy)["'][^>]*>([\s\S]*?)<\/div\s*>/gi)];
    if(boxes.length!==2||new Set(boxes.map(m=>m[1])).size!==2)return pending;
    for(const [,key,inner] of boxes)results.push(comparePublic(inner,key));
  }
  if(results.some(r=>!r.match))return pending;
  return 'PASS | '+label+' public wording matches.'+(results.some(r=>r.masked)?' Site masks the email address. Address not checked.':'')
}
async function siteCheck(){
  const checks=[['','Home',['WMOL Learning System','/tools/hsk/privacy/','/tools/hsk/terms/']],['privacy/','Privacy',[stamp,'Google and Apple sign-in','account-deletion']],['terms/','Terms',[stamp,'School access','Referral codes']]];
  return Promise.all(checks.map(async ([part,label,need])=>{
    try{
      const res=await fetch(publicHome+part,{headers:{'Cache-Control':'no-cache'},signal:AbortSignal.timeout(10000),redirect:'error',credentials:'omit'});
      if(!res.ok)return 'OPEN | '+label+' HTTP '+res.status;
      const html=await res.text();
      return inspectPage(html,part,label,need);
    }catch{return 'OPEN | '+label+' page could not be checked.'}
  }))
}
async function main(){
  const undo=process.argv[3]==='restore',launcher=process.argv[2];
  say('WMOL HSK | Policy update | '+stamp);
  const site=undo?Promise.resolve([]):siteCheck();
  try{say(applyFiles(launcher,undo))}catch(err){say('STOP | '+(err.safe?err.message:'The selected files could not be prepared. Check the extracted folder and write access.'));process.exitCode=1}
  const results=await site;
  for(const s of results)say(s);
  if(!undo && results.every(s=>s.startsWith('PASS'))){
    say('Google Branding | WMOL Learning System');
    say('Home     '+publicHome);
    say('Privacy  '+publicHome+'privacy/');
    say('Terms    '+publicHome+'terms/');
  }
  say('No app build, login, deployment or purchase. No app data uploaded.');
  const report=path.join(__dirname,'HSK-POLICY-STATUS.txt');
  try{if((!fs.existsSync(report)||reg(report)&&read(report).startsWith('WMOL HSK | Policy update | ')))fs.writeFileSync(report,log.join('\r\n')+'\r\n')}catch{}
}
if(require.main===module)main().catch(()=>{console.log('STOP | Could not finish this run. Keep the backup files.');process.exitCode=1});
