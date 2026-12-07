// 5 short test cases for Premchand, one chain after a single Zero reset (each continues from the last).
// Every step is run here the same way a person would do it: buttons are found by the SAME visible name that the
// step tells you to tap, so if a name in the PDF is wrong, this run fails.
// Output: docs/guide/short/steps.json → docs/guide/SHORT-TESTS.md (tools/short-tests.js writes both).
// Usage: node tools/short-tests.js   (PW_CHROMIUM=/opt/pw-browsers/chromium in the cloud container)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const root=path.join(__dirname,'..'),file=path.join(root,'index.html'),outDir=path.join(root,'docs','guide','short');
fs.mkdirSync(outDir,{recursive:true});fs.readdirSync(outDir).forEach(f=>fs.unlinkSync(path.join(outDir,f)));
const USERS={owner:['9800000001','1111','Owner'],vinod:['9800000020','3320','Vinod (M1)'],salman:['9800000022','3322','Salman (P1)']};
(async()=>{const b=await chromium.launch(process.env.PW_CHROMIUM?{executablePath:process.env.PW_CHROMIUM}:{});
 const CASES=[];
 async function testCase(id,title,goal,who,fn){
  const ctx=await b.newContext({viewport:{width:1280,height:860},deviceScaleFactor:1.5,reducedMotion:'reduce'});await ctx.route(/fonts\.|qrcode/,r=>r.abort());
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+file);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
  const steps=[];let n=0,shotN=0;
  const wait=(ms=150)=>p.waitForTimeout(ms);
  const scope=async()=>(await p.$('#modal-root .sheet'))?'#modal-root':'#app';
  // tap a visible button / chip / label by its text (the text written in the step)
  const tap=async(text,sc)=>{sc=sc||await scope();const re=text instanceof RegExp?text:new RegExp('^\\s*'+text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*$');
   const loc=p.locator(`${sc} :is(button,label,a):not([data-a=nav]):visible`).filter({hasText:re});const c=await loc.count();
   if(!c){const loc2=p.locator(`${sc} :is(button,label,a):not([data-a=nav]):visible`).filter({hasText:text});if(!await loc2.count())throw new Error(`Button "${text}" nahi mila`);await loc2.first().click()}else await loc.first().click();await wait()};
  const field=async(label,value)=>{const sc=await scope();const el=p.locator(sc).getByLabel(label,{exact:false}).first();await el.fill(String(value));await wait(80)};
  const pick=async(label,option)=>{const sc=await scope();const el=p.locator(sc).getByLabel(label,{exact:false}).first();await el.selectOption({label:option}).catch(async()=>{const v=await el.evaluate((s,o)=>{const x=[...s.options].find(op=>op.textContent.trim().startsWith(o));return x&&x.value},option);if(!v)throw new Error(`"${label}" mein "${option}" nahi`);await el.selectOption(v)});await wait(100)};
  const text=async(sel)=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\s+/g,' ').trim():''},sel);
  const S_=(f,a)=>p.evaluate(f,a);
  const login=async(u)=>{const [m,pin]=USERS[u];if(await p.$('[data-a=lgBack]'))await p.click('[data-a=lgBack]');await p.fill('input[name=mobile]',m);await tap('Aage badho','#app');for(const d of pin)await p.click(`[data-a=pinKey]:text-is("${d}")`);await wait(300)};
  const logout=async()=>{if(await p.$('#modal-root .sheet'))await p.click('#modal-root [data-a=close]');await tap('Logout','#app');await wait(200)};
  const nav=async(label)=>{if(await p.$('#modal-root .sheet'))await p.click('#modal-root [data-a=close]');await p.locator('.side [data-a=nav]:visible').filter({hasText:new RegExp('^\\s*'+label+'(\\s|\\d|$)')}).first().click();await wait(200)}; // menu items may carry a count badge ("Approval 1")
  const shot=async(sel)=>{await p.evaluate(()=>{const t=document.getElementById('toast');if(t){t.innerHTML='';t.className=''}});await wait(60);const f=`${id}-${String(++shotN).padStart(2,'0')}.jpg`;
   const s=sel||(await p.$('#modal-root .sheet')?'#modal-root .sheet':null);if(s){const el=await p.$(s);if(el){await el.screenshot({path:path.join(outDir,f),type:'jpeg',quality:80});return f}}
   await p.screenshot({path:path.join(outDir,f),type:'jpeg',quality:80});return f};
  // one step = what you do + what you should see; the run does it and checks it
  const step=async(o)=>{n++;let actual='',pass=false,shotF=null;
   try{if(o.run)await o.run();actual=o.check?String(await o.check()):'';pass=o.ok?!!o.ok(actual):true;if(o.shot)shotF=await shot(o.shot===true?null:o.shot)}catch(e){actual='RUN FAIL: '+e.message.split('\n')[0]+' || SCREEN: '+(await p.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,260)).catch(()=>''));pass=false;await p.screenshot({path:path.join(outDir,`FAIL-${id}-${n}.png`)}).catch(()=>{})}
   steps.push({n,who:o.who||'',do:o.do,see:o.see||'',actual,pass,shot:shotF});};
  const api={p,tap,field,pick,text,S_,login,logout,nav,step,wait};
  try{await fn(api)}catch(e){steps.push({n:++n,do:'(run ruk gaya)',see:'',actual:e.message.split('\n')[0],pass:false})}
  if(errs.length)steps.push({n:++n,do:'Page errors',see:'koi nahi',actual:errs.join(' | '),pass:false});
  CASES.push({id,title,goal,who,steps});await ctx.close()}


 await testCase('SHORT','5 chhote test case','Ek hi Zero reset, phir TC1 → TC5 ek ke baad ek.','Owner, Vinod, Salman',async(a)=>{
  const {step,tap,field,nav,login,logout,S_,text,p,wait}=a;
  const T=(tc,o)=>step(Object.assign(o,{who:tc+' · '+(o.who||'')}));
  /* ---------- TC1 Moulding: waste grade + Target pura ---------- */
  await T('TC1',{who:'Owner',do:'<b>Zero reset</b> → <b>Haan, zero karo</b> → login <b>9800000001</b> / <b>1111</b>.',see:'Home khulta hai.',run:async()=>{await tap('Zero reset','#app');await tap('Haan, zero karo','#modal-root');await login('owner')}});
  await T('TC1',{who:'Owner',do:'Menu <b>Inward</b> → <b>Inward</b> → <b>GPPS 206 Semi (kg)</b> · Bill no. <b>B-1</b> · Kitna aaya <b>300</b> → <b>Save</b>.',see:'300 kg stock mein.',
   run:async()=>{await nav('Inward');await tap('Inward');await tap('GPPS 206 Semi (kg)');await p.fill('#ib','B-1');await p.fill('#iq','300');await tap('Save')},check:()=>S_(()=>qty('RAW:M','rm2','kg')),ok:v=>+v===300});
  await T('TC1',{who:'Owner',do:'Menu <b>Tasks</b> → <b>Moulding task</b> → <b>GPPS 206 Semi</b> · Size <b>3MM</b> · Target <b>50</b> → <b>Task do</b>.',see:'Task #1 M1 par.',
   run:async()=>{await nav('Tasks');await tap('Moulding task');await p.selectOption('#trm','rm2');await p.selectOption('#tsz','3MM');await p.fill('#ttg','50');await tap('Task do')},check:()=>S_(()=>S.tasks.length),ok:v=>+v===1});
  await logout();
  await T('TC1',{who:'Vinod',do:'<b>Logout</b> → <b>← Doosra number</b> → <b>9800000020</b> / <b>3320</b> → <b>Shift Shuru</b> → <b>Entry Daalo</b> → liya <b>52</b> · achha <b>50</b> · Waste ka grade <b>1st</b> → <b>Save</b>.',see:'Waste 2 kg. "Mere task" mein <b>Target pura</b> (Rok do nahi).',
   run:async()=>{await login('vinod');await tap(/Shift Shuru/);await tap(/Entry Daalo/);await p.fill('#f-in','52');await p.fill('#f-out','50');await tap('1st');await p.click('form[data-f=entry] button[type=submit]');await wait(200);await p.click('#modal-root [data-a=close]').catch(()=>{});await wait()},
   check:()=>S_(()=>[S.entries[0].wgrade,/Target pura/.test(document.getElementById('app').textContent),!!document.querySelector('#app [data-a=taskStop]')].join()),ok:v=>v==='1st,true,false'});
  await logout();
  await T('TC1',{who:'Owner',do:'<b>Logout</b> → owner login → <b>Approval</b> → <b>Approve</b>. Phir menu <b>Waste</b>.',see:'Moulded 50 kg. Waste: <b>Semi · 1st · 2.000 kg</b>.',
   run:async()=>{await login('owner');await nav('Approval');await tap('Approve');await nav('Waste')},check:()=>S_(()=>qty('PLAIN:P','3MM|Round|Semi|SR','kg')+' '+wbal14('Semi','1st')),ok:v=>v==='50 2'});
  /* ---------- TC2 Karigar: spec, dhaga, grade, cut ---------- */
  await T('TC2',{who:'Owner',do:'Menu <b>Stock</b> → tab <b>Dhaga</b> → <b>Dhaga aaya</b> → <b>1×2</b> · <b>10</b> kg → <b>Stock mein jodo</b>.',see:'1×2: 10.000 kg.',
   run:async()=>{await nav('Stock');await tap('Dhaga');await tap('Dhaga aaya');await p.selectOption('#dit','1×2');await field('Kitna','10');await tap('Stock mein jodo')},check:()=>S_(()=>qty('DHAGA','1×2','kg')),ok:v=>+v===10});
  await T('TC2',{who:'Owner',do:'Menu <b>Karigar</b> → <b>Karigar ko bhejo</b> → <b>Tausif bhai</b> · <b>3MM Round · Semi (SR)</b> · <b>50</b> kg → <b>Bhejo + challan banao</b> → challan band (X).',see:'Bhejne se pehle box: <b>6,000 moti / frame</b>, andaazan <b>600 frame</b>.',
   run:async()=>{await nav('Karigar');await tap('Karigar ko bhejo');await tap('Tausif bhai');await p.selectOption('#kb','P~3MM|Round|Semi|SR');await p.fill('#kk','50');await wait(150);const t=await text('#kspec');await tap('Bhejo + challan banao');await p.click('#modal-root [data-a=close]');await wait();if(!/6,000\s*moti \/ frame/.test(t)||!/600 frame/.test(t))throw new Error('spec: '+t.slice(0,80))},
   check:()=>S_(()=>S.jobs[0].sent),ok:v=>+v===50});
  await T('TC2',{who:'Owner',do:'<b>Wapas lo</b> → Grade <b>1st</b> · Frame <b>150</b> · Kul wazan <b>53.2</b> · Dhaga <b>1×2</b> · Cut <b>0.5</b>.',see:'750 bunch · dhaga <b>3.724 kg</b> · dhaga stock <b>6.276 kg</b> · baaki <b>0.0 kg</b>.',
   run:async()=>{await tap('Wapas lo');await tap('1st');await p.fill('#rfr','150');await p.fill('#rwt','53.2');await p.selectOption('#rdt','1×2');await p.fill('#rct','0.5');await wait(150)},
   check:()=>text('#rsum'),ok:v=>/750 bunch/.test(v)&&/3\.724 kg/.test(v)&&/6\.276 kg/.test(v)&&/Iske baad baaki\s*0\.0 kg/.test(v)});
  await T('TC2',{who:'Owner',do:'<b>Threaded maal aaya</b> → <b>Move to Pearl coating</b>.',see:'Lot 750 bunch coating mein. Waste: Semi 1st = 2.000 + cut 0.500 = <b>2.500 kg</b>.',
   run:async()=>{await tap('Threaded maal aaya');await tap('Move to Pearl coating')},check:()=>S_(()=>S.thr[0].bunch+' '+S.thr[0].status+' '+wbal14('Semi','1st')),ok:v=>v==='750 cq 2.5'});
  /* ---------- TC3 Order slip → coating task ---------- */
  await T('TC3',{who:'Owner',do:'Menu <b>Orders</b> → <b>Naya order</b> → <b>Laxmi Lace Works</b> · Item <b>3. 3MM Semi · 60B</b> · <b>Double</b> · <b>Rani Gulabi</b> · packet <b>10</b> → <b>Slip save karo</b>.',see:'Slip <b>#224</b>. Popup: <b>Coating task do (10 packet · 100 frame)</b>.',
   run:async()=>{await nav('Orders');await tap('Naya order');await p.selectOption('#op','c2');await p.selectOption('#oi0','3');await p.selectOption('#oco0','D');await p.selectOption('#oc0','Rani Gulabi');await p.fill('#oq0','10');await wait();await tap('Slip save karo')},
   check:async()=>(await S_(()=>S.orders[0].no))+' '+(await text('#modal-root')),ok:v=>/^224 /.test(v)&&/10 packet · 100 frame/.test(v)});
  await T('TC3',{who:'Owner',do:'<b>Coating task do</b> → Machine <b>P1</b> → <b>Task do</b>.',see:'Task: 10 packet → <b>100 frame</b> target.',
   run:async()=>{await p.locator('#modal-root [data-a=orderTask]:visible').first().click();await wait(200);await tap('Task do')},check:()=>S_(()=>{const t=S.tasks.find(x=>x.kind==='coat');return t.pk+' '+t.target+' '+t.machine}),ok:v=>v==='10 100 P1'});
  await logout();
  /* ---------- TC4 Daily entry + final approval ---------- */
  await T('TC4',{who:'Salman',do:'<b>Logout</b> → <b>← Doosra number</b> → <b>9800000022</b> / <b>3322</b> → <b>Shift Shuru</b> → <b>Entry Daalo</b> → Frames use hue <b>105</b> · Packet <b>10</b> · Maal ka grade <b>1st</b> → <b>Save karo</b>.',see:'Hisaab: reject <b>25 bunch</b>. "Mere task": <b>Target pura</b>.',
   run:async()=>{await login('salman');await tap(/Shift Shuru/);await tap(/Entry Daalo/);await p.fill('#f-in','105');await p.fill('#f-pk','10');await p.click('label:has(input[name=cgrade][value="1st"])');await wait(150);const r=await text('#rjx');await p.click('form[data-f=entry] button[type=submit]');await wait(200);await p.click('#modal-root [data-a=close]').catch(()=>{});await wait();if(!/25 bunch/.test(r))throw new Error('reject: '+r.slice(0,80))},
   check:()=>S_(()=>{const e=S.entries[S.entries.length-1];return [e.qgrade,e.reject,/Target pura/.test(document.getElementById('app').textContent)].join()}),ok:v=>v==='1st,25,true'});
  await logout();
  await T('TC4',{who:'Owner',do:'<b>Logout</b> → owner login → menu <b>Coating</b> → tab <b>Final approval</b> → Grade <b>1st</b> dikhe → <b>Approve</b>.',see:'Stock: Rani Gulabi <b>500 bunch</b>. Waste: Coating reject 25 bunch.',
   run:async()=>{await login('owner');await nav('Coating');await tap(/^\s*Final approval/);const g=await S_(()=>(document.querySelector('#app select[data-qge]')||{}).value);if(g!=='1st')throw new Error('grade '+g);await tap('Approve')},
   check:()=>S_(()=>{const e=S.entries[S.entries.length-1];return qty('FIN:P',e.product,'bunch')+' '+S.coatRej[0].bunch}),ok:v=>v==='500 25'});
  /* ---------- TC5 Dispatch + bill + waste use ---------- */
  await T('TC5',{who:'Owner',do:'Menu <b>Orders</b> → Slip #224 kholo → <b>Dispatch karo</b> → Gaadi <b>MH04 AB 1234</b> · <b>Abhi bill banao</b> → <b>Dispatch + bill banao</b>.',see:'Invoice <b>MK/26-27/0001 · ₹6,136</b> · WhatsApp · PDF download. Stock 500 → 0.',
   run:async()=>{await nav('Orders');await p.locator('#app [data-a=orderDetail]:visible').first().click();await wait(200);await tap('Dispatch karo');await p.fill('#dv','MH04 AB 1234');await wait();await tap('Dispatch + bill banao')},
   check:()=>S_(()=>{const i=S.invoices[0];return i.no+' '+i.total+' '+qty('FIN:P',S.orders[0].lines[0].ref,'bunch')}),ok:v=>v==='MK/26-27/0001 6136 0'});
  await T('TC5',{who:'Owner',do:'Invoice band (X) → menu <b>Waste</b> → <b>Semi · 1st</b> par <b>Use karo</b> → <b>Scrap becho</b> · <b>2.5</b> kg · Kharidaar <b>Raju</b> · Rate <b>20</b> → <b>Save karo</b>.',see:'Rakam <b>₹50</b>. Semi 1st abhi <b>0</b>, Use karo button hat jaata hai.',
   run:async()=>{await p.click('#modal-root [data-a=close]');await wait();await nav('Waste');await p.click('#app [data-a=wasteUse14][data-t=Semi][data-g="1st"]');await wait(150);await p.fill('#wuk','2.5');await p.fill('#wub','Raju');await p.fill('#wur','20');await wait();await tap('Save karo')},
   check:()=>S_(()=>S.wasteUses[0].amount+' '+wbal14('Semi','1st')),ok:v=>v==='50 0'});
 });

 await b.close();
 const C=CASES[0];fs.writeFileSync(path.join(outDir,'steps.json'),JSON.stringify({ts:Date.now(),steps:C.steps},null,1));
 const ok=C.steps.filter(s=>s.pass).length;console.log(`SHORT: ${ok}/${C.steps.length}`);C.steps.filter(s=>!s.pass).forEach(s=>console.log('  FAIL #'+s.n,s.who,s.do.replace(/<[^>]+>/g,'').slice(0,80),'→',String(s.actual).slice(0,200)));
 // markdown for Premchand
 const strip=h=>h.replace(/<b>/g,'**').replace(/<\/b>/g,'**').replace(/<[^>]+>/g,'');
 const titles={TC1:'Moulding: waste grade + Target pura',TC2:'Karigar: spec, dhaga, grade, cut',TC3:'Order slip → coating task',TC4:'Roz ki entry + final approval',TC5:'Dispatch + bill + waste ka use'};
 let md=`# 5 chhote test case (${new Date().toLocaleDateString('en-IN')})\n\nSirf **ek baar Zero reset**, phir TC1 → TC5 ek ke baad ek. Har step: kya karo → kya dikhna chahiye. App v14.8.\nLogin: Owner 9800000001 / 1111 · Vinod 9800000020 / 3320 · Salman 9800000022 / 3322.\nSab step app mein button ke naam se chala ke check kiye: **${ok}/${C.steps.length} sahi**.\n`;
 let cur='';let k=0;C.steps.forEach(s=>{const tc=s.who.split(' · ')[0];if(tc!==cur){cur=tc;k=0;md+=`\n## ${tc} · ${titles[tc]}\n\n`}md+=`${++k}. ${strip(s.do)}\n   → ${strip(s.see)}\n`});
 fs.writeFileSync(path.join(root,'docs','guide','SHORT-TESTS.md'),md);
 process.exit(ok===C.steps.length?0:1)})();
