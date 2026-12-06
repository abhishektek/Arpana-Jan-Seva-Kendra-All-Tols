/* Arpana Jan Seva Kendra – shared tool helpers (language toggle, copy, download). */
(function(){
"use strict";
var base={
 hi:{home:"← होम पर वापस जाएँ",copy:"कॉपी करें",copied:"कॉपी हो गया।",copyfail:"कॉपी नहीं हो सका। टेक्स्ट को खुद चुनकर कॉपी करें।",reset:"रीसेट",dl:"डाउनलोड करें",foot:"© Arpana Jan Seva Kendra",priv:"गोपनीयता: आपकी जानकारी ब्राउज़र में ही प्रोसेस होती है, कहीं अपलोड नहीं होती।"},
 en:{home:"← Back to Home",copy:"Copy",copied:"Copied.",copyfail:"Could not copy. Select the text and copy it manually.",reset:"Reset",dl:"Download",foot:"© Arpana Jan Seva Kendra",priv:"Privacy: your data is processed inside your browser and is not uploaded."}
};
var dict={hi:{},en:{}},lang="hi",cb=null;
var T={
 $:function(id){return document.getElementById(id)},
 t:function(k,v){var s=dict[lang][k];if(s===undefined)s=base[lang][k];if(s===undefined)s=k;if(v){for(var x in v)s=s.split("{"+x+"}").join(v[x])}return s},
 lang:function(){return lang},
 apply:function(){
  document.documentElement.lang=lang;
  if(!T._t)T._t=document.title;
  document.title=dict[lang].title||(lang==="hi"?T._t:document.title);
  function pick(k,e,att){var v=dict[lang][k];if(v===undefined)v=base[lang][k];if(v===undefined)v=e.dataset[att];return v}
  document.querySelectorAll("[data-i18n]").forEach(function(e){if(e.dataset.h===undefined)e.dataset.h=e.textContent;e.textContent=pick(e.getAttribute("data-i18n"),e,"h")});
  document.querySelectorAll("[data-i18n-ph]").forEach(function(e){if(e.dataset.p===undefined)e.dataset.p=e.placeholder;e.placeholder=pick(e.getAttribute("data-i18n-ph"),e,"p")});
  var h=T.$("lhi"),e=T.$("len");if(h){h.setAttribute("aria-pressed",lang==="hi");e.setAttribute("aria-pressed",lang==="en")}
 },
 msg:function(type,text){var m=T.$("msg");if(!m)return;m.className="msg"+(type?" "+type:"");m.textContent=text||""},
 copy:function(text){
  if(navigator.clipboard&&window.isSecureContext){return navigator.clipboard.writeText(text).then(function(){T.msg("ok",T.t("copied"))},function(){T.msg("err",T.t("copyfail"))})}
  try{var a=document.createElement("textarea");a.value=text;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();var ok=document.execCommand("copy");document.body.removeChild(a);T.msg(ok?"ok":"err",T.t(ok?"copied":"copyfail"))}catch(e){T.msg("err",T.t("copyfail"))}
 },
 download:function(blob,name){var u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(u)},4000)},
 kb:function(n){return (n/1024).toFixed(1)},
 onLang:null,
 init:function(d,fn){
  dict.hi=d.hi||{};dict.en=d.en||{};
  var s="hi";try{s=localStorage.getItem("ajsk_lang")||"hi"}catch(e){}
  lang=s==="en"?"en":"hi";T.apply();
  function set(l){lang=l;try{localStorage.setItem("ajsk_lang",l)}catch(e){}T.apply();T.msg("","");if(T.onLang)T.onLang()}
  var h=T.$("lhi"),e=T.$("len");
  if(h){h.addEventListener("click",function(){set("hi")});e.addEventListener("click",function(){set("en")})}
  if(fn)fn();
 }
};
window.Tool=T;
})();
