/* Light / dark / auto switch, remembered per device. Default: light. */
(function(){
  var K="icmb-theme",R=document.documentElement,ORDER=["light","dark","auto"];
  var NAME={light:"Light",dark:"Dark",auto:"Match device"};
  var ICON={
    light:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
    dark:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
    auto:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>'};
  function get(){try{return localStorage.getItem(K)}catch(e){return null}}
  function save(v){try{localStorage.setItem(K,v)}catch(e){}}
  function apply(v){if(v==="auto")R.removeAttribute("data-theme");else R.setAttribute("data-theme",v)}
  var cur=get();if(ORDER.indexOf(cur)<0)cur="light";apply(cur);
  function paint(b){b.innerHTML=ICON[cur];b.setAttribute("aria-label","Colour theme: "+NAME[cur]+". Tap to change");b.title="Theme: "+NAME[cur]}
  function mount(){
    var h=document.querySelector("header.top,header.wtop");if(!h||h.querySelector(".thm"))return;
    var b=document.createElement("button");b.type="button";b.className="thm";paint(b);
    b.addEventListener("click",function(){cur=ORDER[(ORDER.indexOf(cur)+1)%3];apply(cur);save(cur);paint(b)});
    if(h.classList.contains("top")){var sw=h.querySelector(".sw");var g=document.createElement("div");g.className="topr";if(sw){h.insertBefore(g,sw);g.appendChild(b);g.appendChild(sw)}else h.appendChild(b)}
    else h.appendChild(b);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
