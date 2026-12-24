/* Recap quizzes, retry-what-you-missed and progress. Saved on this device only. */
(function(){
  const K="icmb-quiz";
  const read=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}};
  const write=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
  /* a question is remembered by its text, so reordering questions later is safe */
  const id=s=>{let h=5381;for(const c of String(s))h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
  function rec(w,q,ok){const d=read();(d[w]=d[w]||{})[id(q)]=ok?1:0;write(d)}
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  let wait=null;
  function bank(){if(window.ICMB_BANK)return Promise.resolve(window.ICMB_BANK);
    return wait=wait||new Promise((ok,no)=>{const s=document.createElement("script");s.src="quiz-bank.js";s.onload=()=>ok(window.ICMB_BANK);s.onerror=()=>{wait=null;no()};document.head.appendChild(s)})}
  /* flat list of questions for some sessions ("1-1") */
  function list(B,keys){const out=[];keys.forEach(k=>(B[k]||[]).forEach(g=>g.items.forEach(it=>out.push({w:k.split("-")[0],s:k,t:g.t,q:it[0],opts:g.opts,a:it[1],why:it[2]}))));return out}
  /* missed first, then not tried, then the rest; spread over the games */
  function pick(qs,n){const d=read(),rank=q=>{const v=(d[q.w]||{})[id(q.q)];return v===0?0:v===undefined?1:2};
    const by={};shuffle(qs).sort((a,b)=>rank(a)-rank(b)).forEach(q=>(by[q.t]=by[q.t]||[]).push(q));
    const g=shuffle(Object.values(by)),out=[];for(let i=0;out.length<n&&g.some(x=>x[i]);i++)g.forEach(x=>{if(x[i]&&out.length<n)out.push(x[i])});return shuffle(out)}
  function missed(qs){const d=read();return qs.filter(q=>(d[q.w]||{})[id(q.q)]===0)}
  function run(el,qs,done){let i=0,right=0,bad=[];el.className="qrun";
    function show(){const q=qs[i];
      el.innerHTML=`<div class="qhead"><span>Question ${i+1} of ${qs.length}</span><span>${right} correct</span></div><div class="qbar"><i style="width:${i/qs.length*100}%"></i></div><small class="qfrom">Session ${q.s.replace("-",".")} · ${q.t}</small><p class="qq1">${q.q}</p><div class="opts">${q.opts.map((o,j)=>`<button type="button" class="opt" data-j="${j}">${o}</button>`).join("")}</div><div class="fb" role="status" hidden></div><div class="qnav"><button type="button" class="qnext" hidden></button></div>`}
    function finish(){el.innerHTML=`<div class="qend"><b>${right} of ${qs.length} correct</b><span>${bad.length?"The ones you missed come up first next time.":"All correct. Nice work."}</span></div><div class="qnav">${bad.length?`<button type="button" class="qnext" data-again>Try the ${bad.length} you missed →</button>`:""}</div>`;done&&done(right,qs.length)}
    el.onclick=e=>{const o=e.target.closest(".opt"),n=e.target.closest(".qnext");if(o||n)e.stopPropagation();
      if(o&&!el.dataset.lock){const q=qs[i],ok=+o.dataset.j===q.a;el.dataset.lock=1;rec(q.w,q.q,ok);if(ok)right++;else{bad.push(q);o.classList.add("wrong")}
        el.querySelectorAll(".opt")[q.a].classList.add("right");const f=el.querySelector(".fb");f.hidden=false;f.className="fb "+(ok?"good":"miss");f.textContent=(ok?"✓ ":"✗ It's "+q.opts[q.a]+". ")+q.why;
        const b=el.querySelector(".qnext");b.hidden=false;b.textContent=i<qs.length-1?"Next question →":"See your score →";b.focus({preventScroll:true})}
      else if(n){delete el.dataset.lock;if("again" in n.dataset){qs=bad;bad=[];i=0;right=0;show()}else if(++i<qs.length)show();else finish()}};
    delete el.dataset.lock;show()}
  const prev=k=>{const [a,b]=k.split("-").map(Number);return b==2?a+"-1":a>1?(a-1)+"-2":null};
  const fail=el=>{el.className="qrun";el.innerHTML="<p>The questions didn't load. Check your connection and tap again.</p>"};
  function recap(btn,key){const el=btn.nextElementSibling;btn.disabled=true;
    bank().then(B=>{btn.hidden=true;run(el,pick(list(B,[prev(key)]),5),()=>{const c=document.querySelector(`[data-todo="session-${key}-recap"]`);if(c&&!c.checked){c.checked=true;c.dispatchEvent(new Event("change",{bubbles:true}))}})}).catch(()=>{btn.disabled=false;fail(el)})}
  window.ICMB_QUIZ={read,rec,id,bank,list,pick,missed,run,prev,recap,fail,clear:()=>write({})};
  document.addEventListener("click",e=>{const b=e.target.closest("[data-recap]");if(b)recap(b,b.dataset.recap)});
})();
