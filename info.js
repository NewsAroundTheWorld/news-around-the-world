(function(){
var N={ru:'Русский',en:'English',zh:'中文',hi:'हिन्दी',es:'Español',fr:'Français',ar:'العربية',bn:'বাংলা',pt:'Português',ur:'اردو',id:'Indonesia',de:'Deutsch'},R={ar:1,ur:1},d=document,h=d.documentElement,K='natw:lang',w,t;
try{w=localStorage.getItem(K);t=localStorage.getItem('natw:theme')}catch(e){}
var q=new URLSearchParams(location.search).get('lang');if(q&&N[q])w=q;if(!N[w])w='en';
if(t==='dark'||t==='light')h.setAttribute('data-theme',t);
var S=[].slice.call(d.querySelectorAll('section[lang]')),sel=d.getElementById('lg');
sel.innerHTML=Object.keys(N).map(function(k){return'<option value="'+k+'">'+N[k]+'</option>'}).join('');
function show(x){var u=S.some(function(s){return s.lang===x})?x:'en';
S.forEach(function(s){s.hidden=s.lang!==u;if(s.lang===u)d.title=s.getAttribute('data-title')});
h.lang=u;h.dir=R[u]?'rtl':'ltr';sel.value=x}
sel.onchange=function(){try{localStorage.setItem(K,sel.value)}catch(e){}show(sel.value)};
show(w)})();
