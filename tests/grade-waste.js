// v14.8 test (Zahid bhai review 7 Dec: R5 Rok do, R3 grade 1st/2nd/3rd/Another, R6 moulding waste grade, waste use).
// Usage: node tests/grade-waste.js [path-to-html]   (default: index.html)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const file=path.resolve(process.argv[2]||path.join(__dirname,'..','index.html'));
 const b=await chromium.launch(process.env.PW_CHROMIUM?{executablePath:process.env.PW_CHROMIUM}:{});const out=[];const fails=[];
 const ok=(tag,name,cond,got)=>{if(!cond)fails.push(`${tag}: ${name} (got ${JSON.stringify(got)})`)};
 const near=(a,b2,e=1e-6)=>Math.abs(a-b2)<e;
 for(const [w,tag] of [[1366,'desktop'],[390,'phone']]){
  const ctx=await b.newContext({viewport:{width:w,height:900}});await ctx.route(/fonts\.|qrcode/,r=>r.abort());
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+file);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
  const c=async s=>{await p.click(s);await p.waitForTimeout(100)};
  const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
  const sheetOv=()=>p.evaluate(()=>{const s=document.querySelector('#modal-root .sheet');return !!s&&s.scrollWidth>s.clientWidth+1});

  // ---- R6 moulding waste grade (operator), Another with a new name ----
  await p.evaluate(()=>{S.user='admin';move('RAW:M','rm2','kg',300);taskModal()});await p.selectOption('#trm','rm2');await p.selectOption('#tsz','3MM');await p.fill('#ttg','50');await c('form[data-f=task] button[type=submit]');
  await p.evaluate(()=>{closeModal();S.user='stM1';S.shift.M1={start:Date.now(),stop:null,down:0,ended:false};render();entryModal()});await p.waitForTimeout(100);
  await p.fill('#f-in','52');await p.fill('#f-out','50');await p.waitForTimeout(60);
  const mOv=await sheetOv();ok(tag,'moulding entry fits',!mOv,mOv);
  await c('form[data-f=entry] button[type=submit]');
  const m0=await p.evaluate(()=>[S.entries.length,document.getElementById('ferr').textContent]);ok(tag,'R6 waste grade required',m0[0]===0&&/Grade chuno/.test(m0[1]),m0);
  await p.click('label:has(input[name=wgrade][value=__other])');await p.waitForTimeout(60);
  const otherVis=await p.evaluate(()=>!document.querySelector('[name=wgrade_other]').hidden);ok(tag,'Another shows a name box',otherVis,otherVis);
  await p.fill('[name=wgrade_other]','Kaala');await c('form[data-f=entry] button[type=submit]');
  const m1=await p.evaluate(()=>{const e=S.entries[S.entries.length-1];return [e&&e.wgrade,S.cfg14.grades.join()]});ok(tag,'R6 saved grade "Kaala", remembered',m1[0]==='Kaala'&&m1[1]==='Kaala',m1);
  // R5 moulding: target 50 kg reached by a pending entry → no Rok do / Shuru karo
  await p.evaluate(()=>{closeModal();render()});
  const mc=await p.evaluate(()=>{const s=[...document.querySelectorAll('#app [data-a=taskStop],#app [data-a=taskStart]')].length;return [s,/Target pura/.test(document.getElementById('app').textContent)]});
  ok(tag,'R5 moulding target reached: "Target pura", no Rok do',mc[0]===0&&mc[1],mc);
  await p.evaluate(()=>{S.user='admin';render();ACT.approve({dataset:{id:S.entries[S.entries.length-1].id}})});
  const mw=await p.evaluate(()=>JSON.stringify(S.mwaste14.map(x=>[x.type,x.grade,x.kg])));ok(tag,'R6 approval logs graded moulding waste',mw==='[["Semi","Kaala",2]]',mw);

  // ---- R5 coating: Rok do only before the target ----
  await p.evaluate(()=>{S.thr.push({id:'lt1',line:'P',key:'3MM|Round|Semi|SR',bunch:3000,start:3000,kg:150,ts:Date.now(),status:'cq'});coatTaskModal()});await p.waitForTimeout(100);
  await p.selectOption('#cti','3');await p.fill('#ctpk','10');await p.waitForTimeout(60);await c('form[data-f=coatTask] button[type=submit]');
  await p.evaluate(()=>{closeModal();S.user='stP1';S.shift.P1={start:Date.now(),stop:null,down:0,ended:false};render();const t=S.tasks.find(x=>x.kind==='coat');ACT.taskStart({dataset:{id:t.id}});render()});
  const r0=await p.evaluate(()=>!!document.querySelector('#app [data-a=taskStop]'));ok(tag,'R5 working, target not reached: Rok do shows',r0,r0);
  // coating entry: grade required, 60 frames
  await p.evaluate(()=>entryModal());await p.waitForTimeout(100);await p.fill('#f-in','60');await p.fill('#f-pk','6');await p.waitForTimeout(60);
  const cOv=await sheetOv();ok(tag,'coating entry fits',!cOv,cOv);
  await c('form[data-f=entry] button[type=submit]');
  const c0=await p.evaluate(()=>[S.entries.filter(e=>e.kind==='coat').length,document.getElementById('ferr').textContent]);ok(tag,'R3 coating grade required',c0[0]===0&&/Grade chuno/.test(c0[1]),c0);
  const chips=await p.evaluate(()=>[...document.querySelectorAll('#cgr14 input[name=cgrade]')].map(x=>x.value).join());ok(tag,'R3 choices: 1st, 2nd, 3rd, saved Kaala, Another',chips==='1st,2nd,3rd,Kaala,__other',chips);
  await p.click('label:has(input[name=cgrade][value="2nd"])');await c('form[data-f=entry] button[type=submit]');
  const e1=await p.evaluate(()=>{const e=S.entries.filter(x=>x.kind==='coat')[0];return e&&e.qgrade});ok(tag,'R3 coating entry saved 2nd',e1==='2nd',e1);
  await p.evaluate(()=>{closeModal();render()});
  const r1=await p.evaluate(()=>!!document.querySelector('#app [data-a=taskStop]'));ok(tag,'R5 60 / 100 frames: Rok do still there',r1,r1);
  await p.evaluate(()=>entryModal());await p.waitForTimeout(100);await p.fill('#f-in','40');await p.fill('#f-pk','4');await p.click('label:has(input[name=cgrade][value="1st"])');await c('form[data-f=entry] button[type=submit]');
  await p.evaluate(()=>{closeModal();render()});
  const r2=await p.evaluate(()=>[!!document.querySelector('#app [data-a=taskStop],#app [data-a=taskStart]'),/Target pura/.test(document.getElementById('app').textContent)]);ok(tag,'R5 100 / 100 frames: no Rok do, "Target pura"',!r2[0]&&r2[1],r2);
  // ---- final approval: owner sees and changes the grade ----
  await p.evaluate(()=>{S.user='admin';S.view='coating';S.ui.coatTab='final';render()});
  const sel=await p.evaluate(()=>[...document.querySelectorAll('#app select[data-qge]')].map(s=>s.value).join());ok(tag,'R3 final approval shows grades',sel==='2nd,1st'||sel==='1st,2nd',sel);
  const fOv=await ov();ok(tag,'final approval fits',!fOv,fOv);
  const eid=await p.evaluate(()=>S.entries.find(x=>x.kind==='coat'&&x.qgrade==='2nd').id);
  await p.selectOption(`#app select[data-qge="${eid}"]`,'Kaala');
  const ch=await p.evaluate(id=>S.entries.find(x=>x.id===id).qgrade,eid);ok(tag,'R3 owner changes grade at final approval',ch==='Kaala',ch);
  // an old entry without a grade cannot be approved until one is picked
  const blocked=await p.evaluate(()=>{const e=S.entries.find(x=>x.kind==='coat'&&x.qgrade==='1st');delete e.qgrade;ACT.approve({dataset:{id:e.id}});const st=e.status;e.qgrade='1st';ACT.approve({dataset:{id:e.id}});return [st,e.status]});
  ok(tag,'R3 no approval without grade, then approved',blocked.join()==='pending,approved',blocked);

  // ---- R3 karigar return: Another ----
  await p.evaluate(()=>{move('PLAIN:P','3MM|Round|Semi|SR','kg',20);dhagaMove14('1×2',5,'in');karSendModal()});await p.waitForTimeout(80);
  await p.selectOption('#kb','P~3MM|Round|Semi|SR');await p.fill('#kk','20');await c('form[data-f=karSend] button[type=submit]');
  await p.evaluate(()=>{closeModal();karRecvModal(S.jobs[0].id)});await p.waitForTimeout(100);
  await p.fill('#rfr','40');await p.fill('#rwt','18');await p.fill('#rct','0.5');await p.selectOption('#rdt','1×2');await p.click('label:has(input[name=qgrade][value=__other])');await p.waitForTimeout(60);
  await c('form[data-f=karRecv] button[type=submit]');
  const k0=await p.evaluate(()=>[S.jobs[0].receipts.length,document.getElementById('rerr').textContent]);ok(tag,'Another without a name is refused',k0[0]===0&&/Grade chuno/.test(k0[1]),k0);
  await p.fill('[name=qgrade_other]','Mix');await c('form[data-f=karRecv] button[type=submit]');
  const k1=await p.evaluate(()=>{const r=S.jobs[0].receipts[0];return [r&&r.qgrade,S.cuts.map(x=>x.grade).join(),S.cfg14.grades.join()]});ok(tag,'R3 karigar grade "Mix" + cut graded + remembered',k1[0]==='Mix'&&k1[1]==='Mix'&&/Mix/.test(k1[2]),k1);

  // ---- waste by grade + use ----
  await p.evaluate(()=>{closeModal();move('WASTE:M','Super','kg',3);S.view='waste';render()}); // old waste with no grade
  const wt=await p.evaluate(()=>document.querySelector('#app').textContent);
  ok(tag,'waste table: Semi Kaala 2 kg, Semi Mix cut 0.5 kg, Super bina grade',/Grade ke hisaab se waste/.test(wt)&&/Kaala/.test(wt)&&/Mix/.test(wt)&&/Bina grade/.test(wt),'');
  const noOld=await p.evaluate(()=>!document.querySelector('#app [data-a=regrind]')&&![...document.querySelectorAll('#app h3')].some(h=>/Pirai ka cut/.test(h.textContent)));ok(tag,'old regrind button + old cut table replaced',noOld,noOld);
  const wOv=await ov();ok(tag,'waste page fits',!wOv,wOv);
  await c('#app [data-a=wasteUse14][data-t=Semi][data-g=Kaala]');
  const uOv=await sheetOv();ok(tag,'use form fits',!uOv,uOv);
  await p.fill('#wuk','1.5');await p.fill('#wub','Raju scrap');await p.fill('#wur','20');await p.waitForTimeout(60);
  await c('form[data-f=wasteUse14] button[type=submit]');
  const s1=await p.evaluate(()=>[qty('WASTE:M','Semi','kg'),S.wasteUses[0].amount,wbal14('Semi','Kaala')]);ok(tag,'scrap sold 1.5 kg × ₹20 = ₹30; Kaala left 0.5',near(s1[0],2.5-1.5,1e-6)&&s1[1]===30&&near(s1[2],0.5),s1);
  await c('#app [data-a=wasteUse14][data-t=Semi][data-g=Kaala]');await p.click('label:has(input[name=use][value=regrind])');await p.waitForTimeout(60);
  const rawBefore=await p.evaluate(()=>qty('RAW:M','rm2','kg'));
  await c('form[data-f=wasteUse14] button[type=submit]');
  const s2=await p.evaluate(rb=>[qty('RAW:M','rm2','kg')-rb,wbal14('Semi','Kaala'),S.regrinds.length,!!document.querySelector('#app [data-a=wasteUse14][data-g=Kaala]')],rawBefore);
  ok(tag,'regrind 0.5 kg → GPPS 206 Semi; Kaala 0; no more button',near(s2[0],0.5)&&near(s2[1],0)&&s2[2]===1&&!s2[3],s2);
  await c('#app [data-a=wasteUse14][data-t=Super][data-g=""]');await p.fill('#wuk','5');await p.waitForTimeout(60);
  const over=await p.evaluate(()=>document.getElementById('wuerr').textContent);ok(tag,'cannot use more than the grade has',/sirf 3\.000 kg/.test(over),over);

  await p.evaluate(()=>{closeModal();S.lang='hi';S.deva=true;S.view='waste';render();S.view='coating';S.ui.coatTab='final';render();S.lang='hinglish';S.deva=false;render()});
  out.push({tag,errors:errs});ok(tag,'no page errors',!errs.length,errs);await ctx.close()}
 await b.close();console.log(JSON.stringify(out,null,1));
 if(fails.length){console.log('FAIL\n- '+fails.join('\n- '));process.exit(1)}console.log('v14.8 grade + waste: all checks passed');process.exit(0)})();
