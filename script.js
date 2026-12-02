try{var th=JSON.parse(localStorage.getItem("tarzapk_theme")||"null");if(th&&"light"===th.mode){var r=document.documentElement;r.setAttribute("data-theme","light"),r.style.colorScheme="light"}}catch(t){}

!function(){window.__img=function(t,e){return"string"==typeof t&&/^https?:\/\//i.test(t)?(t=t.replace(/^(https?:\/\/)i\.ibb\.co\//i,"$1i.ibb.co.com/"),!e||/^https?:\/\/wsrv\.nl\//i.test(t)?t:"https://wsrv.nl/?url="+encodeURIComponent(t)+"&w="+e+"&output=webp&q=90&we"):t};try{if("#mod"===location.hash){var t=JSON.parse(localStorage.getItem("tarzapk_posters")||"null"),e=t&&t.mod&&t.mod[0]&&t.mod[0].img;if(e){var n=document.createElement("link");n.rel="preload",n.as="image",window.__preUrl=n.href=window.__img(e,1600),n.setAttribute("fetchpriority","high"),document.head.appendChild(n)}}}catch(t){}!function(){function a(t){return t?"stringValue"in t?t.stringValue:"integerValue"in t?Number(t.integerValue):"doubleValue"in t?t.doubleValue:"booleanValue"in t?t.booleanValue:"timestampValue"in t?t.timestampValue:"arrayValue"in t?(t.arrayValue.values||[]).map(a):"mapValue"in t?n(t.mapValue.fields):null:null}function n(t){var e={};for(var n in t||{})e[n]=a(t[n]);return e}function t(t){return fetch("https://firestore.googleapis.com/v1/projects/tarzmodz-cd97e/databases/(default)/documents"+t+(-1<t.indexOf("?")?"&":"?")+"key=AIzaSyBCHvCCMdqjIuhQ7Rf9aUub4PsAfWRrtw0").then(function(t){if(404===t.status)return{};if(!t.ok)throw new Error("rest "+t.status);return t.json()})}window.__apps=t("/apps?pageSize=300").then(function(t){return(t.documents||[]).map(function(t){var e=n(t.fields);return e.id=t.name.split("/").pop(),e}).filter(function(t){return"_"!==t.id.charAt(0)&&t.createdAt}).sort(function(t,e){return t.createdAt<e.createdAt?1:t.createdAt>e.createdAt?-1:0})}),window.__psts=t("/apps/_posters").then(function(t){return{exists:!!t.fields,data:n(t.fields)}}),window.__apps.catch(function(){}),window.__psts.catch(function(){}),window.__psts.then(function(t){var e=t.data&&t.data.mod,n=e&&e[0]&&e[0].img;if(n&&"#mod"===location.hash){var a=window.__img(n,1600);if(a!==window.__preUrl){var r=document.createElement("link");r.rel="preload",r.as="image",r.href=a,r.setAttribute("fetchpriority","high"),document.head.appendChild(r)}}}).catch(function(){})}();var a="https://www.gstatic.com/firebasejs/10.12.2/firebase-";function r(a){return new Promise(function(t,e){var n=document.createElement("script");n.src=a,n.async=!1,n.onload=t,n.onerror=e,document.head.appendChild(n)})}var i=null;window.__fbStart=function(){return i||(i=Promise.all([r(a+"app-compat.js"),r(a+"firestore-compat.js")]).catch(function(t){throw i=null,t}))},window.__loadAuth=function(){return window.__authP||(window.__authP=window.__fbStart().then(function(){return r(a+"auth-compat.js")}).catch(function(t){throw window.__authP=null,t}))}}()

!function(){var y=16,i=[],n=5500,e={apiKey:"AIzaSyBCHvCCMdqjIuhQ7Rf9aUub4PsAfWRrtw0",authDomain:"tarzmodz-cd97e.firebaseapp.com",projectId:"tarzmodz-cd97e",storageBucket:"tarzmodz-cd97e.firebasestorage.app",messagingSenderId:"890205873039",appId:"1:890205873039:web:1b1ee65c54ee0b0da7e1fa"},t="tarzapk_theme",b="tarzapk_fav",a={mode:"dark"},C="all",r="",d="Semua",s=!1,c=!1,o=null;function w(e){return document.getElementById(e)}function L(e){return/^(https?:\/\/|data:image\/)/i.test(e||"")?e:"#"}function E(e){return"string"==typeof e?e.replace(/^(https?:\/\/)i\.ibb\.co\//i,"$1i.ibb.co.com/"):e}function A(e){return/^https?:\/\//i.test(e||"")?e:"#"}function l(e){try{return localStorage.getItem(e)||""}catch(e){return""}}function _(e,t){try{localStorage.setItem(e,t)}catch(e){}}function M(e,t,n){var a=document.createElement(e);return t&&(a.className=t),null!=n&&(a.textContent=n),a}var T='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',S='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',x='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';function u(){var e=document.documentElement;e.setAttribute("data-theme",a.mode),e.style.colorScheme=a.mode,w("sideThemeTxt").textContent="dark"===a.mode?"Mode terang":"Mode gelap";var t=w("sideTheme").querySelector(".ni");t&&(t.innerHTML="dark"===a.mode?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>')}try{var p=JSON.parse(l(t)||"null");p&&p.mode&&(a={mode:p.mode})}catch(e){}w("sideTheme").addEventListener("click",function(){a.mode="dark"===a.mode?"light":"dark",_(t,JSON.stringify(a)),u()});var f='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',h={ok:T,err:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',warn:f+'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>',info:f+'<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-4M12 8h.01"/></svg>',fav:f.replace('fill="none"','fill="currentColor"')+'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',unfav:f+'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/><path d="M4 4l16 16"/></svg>',del:f+'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5"/></svg>',copy:f+'<rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>'},m={ok:"",err:"err",warn:"warn",info:"info",fav:"fav",unfav:"info",del:"info",copy:"info"},v={err:3200,warn:3800};function P(t,e){h[e=!0===e||"bad"===e?"err":e||"ok"]||(e="ok");var n=w("toasts");for(Array.prototype.slice.call(n.children).forEach(function(e){e.__m===t&&e.parentNode&&e.parentNode.removeChild(e)});3<=n.children.length;)n.removeChild(n.firstChild);var a=v[e]||2200,i=M("div","toast"+(m[e]?" "+m[e]:""));i.__m=t,i.style.setProperty("--d",a+"ms"),i.setAttribute("role","err"===e||"warn"===e?"alert":"status");var r=M("span","ti");r.innerHTML=h[e],i.appendChild(r),i.appendChild(M("span","tm",t)),n.appendChild(i),setTimeout(function(){i.classList.add("out"),setTimeout(function(){i.parentNode&&i.parentNode.removeChild(i)},230)},a)}function z(){try{var e=JSON.parse(l(b)||"[]");return Array.isArray(e)?e:[]}catch(e){return[]}}function q(e){return-1<z().indexOf(e)}function O(e,t){var n=M("span",t||"aic",(e.name||"?").trim().charAt(0).toUpperCase());if(e.icon&&"#"!==L(e.icon)){n.classList.add("sk");var a=document.createElement("img");a.src=__img(e.icon,256),a.alt="",a.loading="lazy",a.decoding="async",a.onload=function(){n.firstChild.nodeValue="",n.classList.remove("sk")},a.onerror=function(){if(!a.__f)return a.__f=1,void(a.src=E(e.icon));a.remove(),n.classList.remove("sk")},n.appendChild(a)}return n}function k(){var e=M("div","card sk-card");e.setAttribute("aria-hidden","true"),e.appendChild(M("span","aic sk"));var t=M("span","ainfo");return t.appendChild(M("span","sk sk-line a")),t.appendChild(M("span","sk sk-line b")),t.appendChild(M("span","sk sk-line c")),e.appendChild(t),e.appendChild(M("span","sk sk-dl")),e}function B(){if(s)!function(){var e=w("grid");e.innerHTML="",e.setAttribute("aria-busy","true");for(var t=0;t<6;t++)e.appendChild(k());e.hidden=!1,w("empty").hidden=!0,w("cnt").hidden=!0}();else{w("grid").removeAttribute("aria-busy"),w("cnt").hidden=!1;var t=z(),e=i.filter(function(e){return!1!==e.active&&(!("fav"===C&&t.indexOf(e.id)<0)&&(("Semua"===d||e.cat===d)&&(!r||-1<(e.name+" "+e.cat+" "+(e.desc||"")).toLowerCase().indexOf(r))))});w("listTitle").textContent="fav"===C?"Favorit":"Semua"!==d?d:r?"Hasil Pencarian":"Semua Aplikasi",w("cnt").textContent=e.length+" aplikasi";var o=w("grid");o.innerHTML="",e.forEach(function(e,t){var n=M("button","card"+(c?"":" in"));n.type="button",n.style.animationDelay=35*Math.min(t,8)+"ms",n.appendChild(O(e));var a=M("span","ainfo");a.appendChild(M("span","an",e.name)),a.appendChild(M("span","am","v"+e.ver+" · "+e.size));var i=M("span","badges");i.appendChild(M("span","bd",e.cat)),e.mod&&i.appendChild(M("span","bd m","MOD")),a.appendChild(i),n.appendChild(a);var r=M("span","dl");r.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',n.appendChild(r),n.addEventListener("click",function(){!function(t){var e=w("sheet");e.innerHTML="";var n=M("button","grab");n.type="button",n.setAttribute("aria-label","Tutup"),n.addEventListener("click",H),e.appendChild(n);var a=M("div","sh-top");a.appendChild(O(t));var i=M("div");i.appendChild(M("h3",null,t.name)),i.appendChild(M("p",null,t.cat+(t.mod?" · MOD":""))),a.appendChild(i),e.appendChild(a);var r=M("div","stats");[["Versi",t.ver],["Ukuran",t.size],["Android",t.android]].forEach(function(e){var t=M("div","stat");t.appendChild(M("small",null,e[0])),t.appendChild(M("b",null,e[1])),r.appendChild(t)}),e.appendChild(r),t.desc&&e.appendChild(M("p","sh-d",t.desc));if(t.shots&&t.shots.length){e.appendChild(M("p","lbl fh","APP PREVIEWS"));var o=M("div","prev"),d=t.shots[0],s=String(t.ratio||"16/9").split("/"),c=parseFloat(s[0])||16,l=parseFloat(s[1])||9,u=M("div","shot");if(u.style.borderRadius=(null!=t.radius?t.radius:y)+"px",u.style.aspectRatio=c+"/"+l,l<=c?u.style.width="100%":u.style.height=(c/l<.7?340:300)+"px",u.style.setProperty("--c1",t.c1),u.style.setProperty("--c2",t.c2),d&&"#"!==L(d)){var p=document.createElement("img");p.src=__img(d,1400),p.alt=t.name+" preview",p.loading="lazy",p.decoding="async",u.classList.add("sk"),p.onload=function(){u.classList.remove("sk")},p.onerror=function(){if(!p.__f)return p.__f=1,void(p.src=E(d));p.remove(),u.classList.remove("sk")},u.appendChild(p),p.complete&&p.naturalWidth&&u.classList.remove("sk")}o.appendChild(u),e.appendChild(o)}if(t.feats&&t.feats.length){var f=M("p","lbl fh","FITUR MOD");f.appendChild(M("em",null,t.feats.length+" fitur")),e.appendChild(f);var h=M("ul","feat");t.feats.forEach(function(e){var t=M("li"),n=M("span","ck");n.innerHTML=T,t.appendChild(n),t.appendChild(M("span",null,e)),h.appendChild(t)}),e.appendChild(h)}var m=M("div","acts"),v=M("a","go");v.href=A(t.url),v.target="_blank",v.rel="noopener noreferrer";var k=M("span");k.innerHTML=S,v.appendChild(k),v.appendChild(M("span",null,"Download")),v.addEventListener("click",function(e){"#"===A(t.url)&&(e.preventDefault(),P("Link unduhan belum diisi","warn"))});var g=M("button","fav");g.type="button",g.setAttribute("aria-label","Favorit"),g.innerHTML=x+"<span>Favorit</span>",g.setAttribute("aria-pressed",q(t.id)),g.addEventListener("click",function(){!function(e){var t=z(),n=t.indexOf(e);-1<n?(t.splice(n,1),P("Dihapus dari favorit","unfav")):(t.push(e),P("Ditambah ke favorit","fav")),_(b,JSON.stringify(t))}(t.id),g.setAttribute("aria-pressed",q(t.id)),"fav"===C&&B()}),m.appendChild(v),m.appendChild(g),e.appendChild(m),F=document.activeElement,w("scrim").hidden=!1,e.hidden=!1,document.body.style.overflow="hidden",e.focus({preventScroll:!0})}(e)}),o.appendChild(n)}),e.length&&(c=!0),o.hidden=!e.length,w("empty").hidden=!!e.length;var n=w("empty"),a="fav"===C&&!r&&"Semua"===d;n.innerHTML="",n.appendChild(M("b",null,a?"Belum ada favorit":"Tidak ditemukan")),n.appendChild(document.createTextNode(a?"Tekan ikon hati pada detail aplikasi untuk menyimpannya di sini.":"Coba kata kunci atau kategori lain."))}}window.__idxToast=P;var g,F=null;function H(){w("sheet").hidden=!0,document.body.classList.contains("menu-open")||(w("scrim").hidden=!0),document.body.style.overflow="",F&&F.focus&&F.focus()}function N(e){document.body.classList.toggle("menu-open",e),w("side").setAttribute("aria-hidden",!e),w("burger").setAttribute("aria-expanded",e),e?w("scrim").hidden=!1:w("sheet").hidden&&(w("scrim").hidden=!0)}function D(){var e=document.querySelector(".tab[aria-selected=true]"),t=e?e.dataset.tab:"mod";document.querySelectorAll("[data-go]").forEach(function(e){e.setAttribute("aria-current",e.dataset.go===t)}),"mod"!==t&&document.querySelectorAll("[data-view]").forEach(function(e){e.setAttribute("aria-current",!1)})}w("burger").addEventListener("click",function(){N(!document.body.classList.contains("menu-open"))}),w("sideClose").addEventListener("click",function(){N(!1)}),w("scrim").addEventListener("click",function(){w("sheet").hidden||H(),N(!1)}),document.addEventListener("keydown",function(e){"Escape"===e.key&&(w("sheet").hidden||H(),N(!1))}),document.querySelectorAll("[data-view]").forEach(function(t){t.addEventListener("click",function(){C=t.dataset.view,j=!0,I(),B(),N(!1);var e=w("tabMod");e&&"true"!==e.getAttribute("aria-selected")?e.click():window.scrollTo({top:0,behavior:"smooth"})})}),document.querySelectorAll(".sg-h").forEach(function(n){n.addEventListener("click",function(){var e=n.parentNode,t=!e.classList.contains("open");e.classList.toggle("open",t),n.setAttribute("aria-expanded",t)})}),document.querySelectorAll("#sgFaq details").forEach(function(t){t.addEventListener("toggle",function(){t.open&&document.querySelectorAll("#sgFaq details[open]").forEach(function(e){e!==t&&(e.open=!1)})})}),function(){var t="tarzapk_acc",e=w("accRow");if(e){var n=e.querySelectorAll("button[data-c]"),a=l(t);a&&i(a),Array.prototype.forEach.call(n,function(e){e.addEventListener("click",function(){_(t,e.dataset.c),i(e.dataset.c),P("Warna aksen: "+e.title,"info")})})}function i(t){var e=document.documentElement;/^#[0-9a-f]{6}$/i.test(t)&&(e.style.setProperty("--acc",t),e.style.setProperty("--on-acc",function(e){var t=parseInt(e.slice(1),16);return 160<.299*(t>>16&255)+.587*(t>>8&255)+.114*(255&t)?"#000":"#fff"}(t))),Array.prototype.forEach.call(n,function(e){e.setAttribute("aria-checked",e.dataset.c===t)})}}(),function(){function t(){return location.origin+location.pathname}function n(){(function(i){return navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(i):new Promise(function(e,t){try{var n=document.createElement("textarea");n.value=i,n.setAttribute("readonly",""),n.style.cssText="position:fixed;opacity:0;top:0;left:0",document.body.appendChild(n),n.select();var a=document.execCommand("copy");n.remove(),a?e():t()}catch(e){t()}})})(t()).then(function(){P("Link website disalin","copy")},function(){P("Gagal menyalin link","err")})}var e=w("sideShare"),a=w("sideCopy"),i=w("sideReport");e&&e.addEventListener("click",function(){var e={title:document.title,text:"Download MOD APK, Cheat Gratis & Bypass Link di RYOOCRACK",url:t()};navigator.share?navigator.share(e).catch(function(e){e&&"AbortError"!==e.name&&n()}):n()}),a&&a.addEventListener("click",n),i&&i.addEventListener("click",function(){i.href="https://wa.me/6281918665183?text="+encodeURIComponent("Halo Admin RYOOCRACK, saya mau melaporkan masalah di "+t()+"\n\nMasalah: ")})}(),(g=w("sideVip"))&&g.addEventListener("click",function(){N(!1);var e=document.querySelector('.tab[data-tab="ff"]');e&&"true"!==e.getAttribute("aria-selected")&&e.click(),setTimeout(function(){window.__openVip&&window.__openVip()},60)}),document.querySelectorAll("[data-go]").forEach(function(t){t.addEventListener("click",function(){N(!1);var e=document.querySelector('.tab[data-tab="'+t.dataset.go+'"]');e&&e.click(),D()})}),document.querySelectorAll(".tab[data-tab]").forEach(function(e){e.addEventListener("click",function(){setTimeout(D,0)})}),setTimeout(D,0);var j=!1;function I(){document.querySelectorAll("[data-view]").forEach(function(e){e.setAttribute("aria-current",j&&e.dataset.view===C)})}function R(){if(s){var e=w("chips");e.innerHTML="";for(var t=0;t<4;t++){var n=M("span","chip sk");n.setAttribute("aria-hidden","true"),e.appendChild(n)}}else{var a=function(t){var n=["Semua"];return i.forEach(function(e){t&&!1===e.active||e.cat&&n.indexOf(e.cat)<0&&n.push(e.cat)}),n}(!0);a.indexOf(d)<0&&(d="Semua"),w("chips").innerHTML="",a.forEach(function(e){var t=M("button","chip",e);t.type="button",t.setAttribute("aria-pressed",e===d),t.addEventListener("click",function(){d=e,document.querySelectorAll("#chips .chip").forEach(function(e){e.setAttribute("aria-pressed",e.textContent===d)}),B()}),w("chips").appendChild(t)})}}function W(e,t,n){if(e){e._stop&&e._stop(),e.textContent="";var c=t.length;if(e.hidden=!c,c){var l=M("div","pt"),r=M("div","pd"),a=0,i=null;if(t.forEach(function(e,t){var n=/^https?:\/\//i.test(e.link||""),a=M(n?"a":"div","ps"+(!e.img&&t%2?" b":""));if(a.setAttribute("aria-label",e.alt||"Poster "+(t+1)),e.img){var i=M("img");i.src=__img(e.img,1600),i.alt=e.alt||"",i.loading=t?"lazy":"eager",t||(i.fetchPriority="high"),i.draggable=!1,a.classList.add("sk"),i.onload=function(){a.classList.remove("sk")},i.onerror=function(){if(!i.__f)return i.__f=1,void(i.src=E(e.img));a.classList.remove("sk")},a.appendChild(i),i.complete&&i.naturalWidth&&a.classList.remove("sk")}else a.appendChild(M("span",null,"Poster "+(t+1)+" · 2,5 : 1"));n&&(a.href=e.link,a.target="_blank",a.rel="noopener noreferrer"),l.appendChild(a),r.appendChild(M("i"))}),1<c){var o=l.firstChild.cloneNode(!0);o.removeAttribute("href"),o.classList.remove("sk"),o.setAttribute("aria-hidden","true"),o.tabIndex=-1;var d=o.querySelector("img");d&&(d.loading="eager"),l.appendChild(o)}e.appendChild(l),1<c&&e.appendChild(r);var u=0,p=!1,s=0,f=!1,h=function(){document.hidden?y():b()},m=function(){l.clientWidth&&(l.scrollLeft=a*l.clientWidth)};k(),l.addEventListener("scroll",k,{passive:!0}),["pointerdown","touchstart","wheel","focusin"].forEach(function(e){l.addEventListener(e,y,{passive:!0})}),["pointerdown","touchstart"].forEach(function(e){l.addEventListener(e,function(){f=!0,clearTimeout(s)},{passive:!0})}),["pointerup","pointercancel","touchend","touchcancel"].forEach(function(e){l.addEventListener(e,function(){f=!1,clearTimeout(s),s=setTimeout(v,220)},{passive:!0})}),["pointerup","pointercancel","touchend","focusout"].forEach(function(e){l.addEventListener(e,b,{passive:!0})}),e.onmouseenter=y,e.onmouseleave=b,document.addEventListener("visibilitychange",h),window.addEventListener("resize",m),e._stop=function(){y(),clearTimeout(s),document.removeEventListener("visibilitychange",h),window.removeEventListener("resize",m),e.onmouseenter=e.onmouseleave=null},b()}}function v(){if(!(p||f||c<2)){var e=l.clientWidth||1;l.scrollLeft>=c*e-2&&(l.style.scrollSnapType="none",l.scrollLeft=0,requestAnimationFrame(function(){l.style.scrollSnapType=""}),k())}}function k(){var e=l.clientWidth||1,t=Math.round(l.scrollLeft/e);a=Math.max(0,Math.min(c-1,t%c)),Array.prototype.forEach.call(r.children,function(e,t){e.classList.toggle("on",t===a)}),c<=t&&1<c&&!p&&(clearTimeout(s),s=setTimeout(v,160))}function g(){u&&(cancelAnimationFrame(u),u=0),p&&(p=!1,l.style.scrollSnapType="")}function y(){clearTimeout(i),i=null,g()}function b(){y(),c<2||document.hidden||window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches||function e(){clearTimeout(i),i=setTimeout(function(){!function(i){var e=l.clientWidth;if(e){g();var r=l.scrollLeft,o=i*e,d=null,s=1e3;p=!0,l.style.scrollSnapType="none",u=requestAnimationFrame(function e(t){null===d&&(d=t);var n=Math.min(1,(t-d)/s),a=n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2;l.scrollLeft=r+(o-r)*a,n<1?u=requestAnimationFrame(e):(u=0,p=!1,c<=i&&(l.scrollLeft=0),l.style.scrollSnapType="",k())})}}(a+1),e()},n||5500)}()}}w("q").addEventListener("input",function(){var e=this.value;w("clr").hidden=!e.trim(),clearTimeout(o),o=setTimeout(function(){r=e.trim().toLowerCase(),B()},120)}),w("clr").addEventListener("click",function(){clearTimeout(o),w("q").value="",r="",this.hidden=!0,B(),w("q").focus()}),window.renderPoster=W;var V="tarzapk_posters",J={};try{var K=JSON.parse(l(V)||"null");window.__pstCache=K&&"object"==typeof K?K:null}catch(e){window.__pstCache=null}function U(e,t,n){var a=JSON.stringify(t);J[e]!==a&&(J[e]=a,W(w(e),t,n))}(window.__showPoster=U)("poster",window.__pstCache&&window.__pstCache.mod&&window.__pstCache.mod.length?window.__pstCache.mod:[{img:"",link:"",alt:"Poster 1 RYOOCRACK"},{img:"",link:"",alt:"Poster 2 RYOOCRACK"}],n);var G=null;function Z(e){i=function(e){var t=e.filter(function(e){return"number"!=typeof e.order}),n=e.filter(function(e){return"number"==typeof e.order}).sort(function(e,t){return e.order-t.order});return t.concat(n)}(e),s=!1,R(),B()}function $(e){Z(e.docs.filter(function(e){return"_"!==e.id.charAt(0)}).map(function(e){var t=e.data();return t.id=e.id,t}))}function Q(){s=!1,R(),B(),P("Gagal memuat daftar aplikasi",!0)}function X(e){return e.filter(function(e){return e.img}).map(function(e){return{img:e.img,link:/^https?:\/\//i.test(e.link||"")?e.link:""}})}s=!0;var Y,ee=function(){["poster","ckPoster","ffPoster"].forEach(function(e){var t=w(e);t&&t.classList.remove("sk")})};function te(e){var t=e.exists?e.data():{};ee(),Array.isArray(t.mod)&&(U("poster",X(t.mod),n),U("ffPoster",X(t.mod),n),U("ckPoster",X(t.mod),n)),_(V,JSON.stringify({mod:X(Array.isArray(t.mod)?t.mod:[]),cheat:[]}))}function ne(){if(!G)try{firebase.initializeApp(e),G=firebase.firestore()}catch(e){G=null}}(Y=window.__pstCache||{}).mod&&Y.mod.length||(w("poster").classList.add("sk"),w("ffPoster").classList.add("sk"),w("ckPoster").classList.add("sk")),R(),u(),I(),B(),(window.__apps||Promise.reject()).then(Z,function(){window.__fbStart().then(ne).then(function(){if(!G)return Q(),void ee();G.collection("apps").orderBy("createdAt","desc").get().then($,Q),G.collection("apps").doc("_posters").get().then(te,ee)},function(){Q(),ee()})}),(window.__psts||Promise.reject()).then(function(e){te({exists:e.exists,data:function(){return e.data}})},ee);try{var ae=navigator.modelContext;if(ae&&ae.registerTool){var ie=function(e){return{content:[{type:"text",text:"string"==typeof e?e:JSON.stringify(e)}]}};ae.registerTool({name:"search_apps",description:"Cari aplikasi MOD APK di RYOOCRACK berdasarkan kata kunci dan/atau kategori. Mengembalikan nama, kategori, versi, ukuran, Android minimal, dan link unduhan.",inputSchema:{type:"object",properties:{query:{type:"string",description:"Kata kunci nama atau deskripsi aplikasi"},category:{type:"string",description:"Nama kategori (opsional)"}}},annotations:{readOnlyHint:!0},execute:function(e){if(s)return Promise.resolve(ie("Data masih dimuat, coba lagi sebentar."));e=e||{};var t=String(e.query||"").trim().toLowerCase(),n=String(e.category||"").trim().toLowerCase();return Promise.resolve(ie(i.filter(function(e){return!1!==e.active&&(!n||String(e.cat||"").toLowerCase()===n)&&(!t||-1<(e.name+" "+e.cat+" "+(e.desc||"")).toLowerCase().indexOf(t))}).slice(0,20).map(function(e){return{name:e.name,category:e.cat,version:e.ver,size:e.size,android:e.android,mod:!!e.mod,download:A(e.url)}})))}}),ae.registerTool({name:"open_section",description:"Buka bagian situs: mod (daftar MOD APK), cheat (Cheat Free), ff (Free Fire + VIP), atau bypass (Bypass Link).",inputSchema:{type:"object",properties:{section:{type:"string",enum:["mod","cheat","ff","bypass"]}},required:["section"]},execute:function(e){var t=w({mod:"tabMod",cheat:"tabCheat",ff:"tabFF",bypass:"tabBypass"}[e&&e.section]);return t?(t.click(),Promise.resolve(ie("Dibuka: "+e.section))):Promise.resolve(ie("Bagian tidak dikenal"))}})}}catch(e){}}()

!function(){var c=function(e){return document.getElementById(e)},s={apiKey:"AIzaSyDxlcMvfZ1nhJ8WYbjR_y50N7EaY71gRIY",authDomain:"free-key-3024b.firebaseapp.com",projectId:"free-key-3024b",storageBucket:"free-key-3024b.firebasestorage.app",messagingSenderId:"766189284478",appId:"1:766189284478:web:524ba727e03eedde53bc2f"},n=[{name:"TARZ PROXY V1",logo:"https://i.ibb.co.com/YT3cv6Y3/product.jpg",install:"https://www.mediafire.com/file/cw9f4lmkrwjx8ff/TarzProxy.apk/file",link:"https://vplink.in/tarz1"},{name:"TARZ MODZ PROXY",logo:"https://i.ibb.co.com/bhf84LY/product.jpg",install:"https://www.mediafire.com/file/3wguz3vn187z1ch/Tarz_Modz_Proxy.release.apk/file",link:"https://vplink.in/bhjfcff"},{name:"TARZ X MODZ",logo:"https://i.ibb.co.com/gbv5tGt8/product.jpg",install:"https://www.mediafire.com/file/pj1iipmidto2xr6/TARZ+MODZ+V3.apk/file",link:"https://vplink.in/bhjjnbb"},{name:"8 BALL POOL V10",logo:"https://i.ibb.co.com/674DCgnZ/product.jpg",install:"https://www.mediafire.com/file/81gji9qdaqofycn/8+Ball+Poll+V10.apk/file",link:"https://vplink.in/bhjcxxz"}];function l(e){try{return/^https?:$/.test(new URL(e).protocol)?e:""}catch(e){return""}}function f(e,t,n){var i=document.createElement(e);if(t&&(i.className=t),n)for(var a in n)i[a]=n[a];return i}var d=c("modTab"),p=c("cheat"),u=c("bypassTab"),h=document.querySelectorAll(".tab[data-tab]");function e(e,t){var n="cheat"===e,i="bypass"===e,a="ff"===e,r=c("ffTab");d.hidden=n||i||a,p.hidden=!n,u.hidden=!i,r&&(r.hidden=!a);for(var o=0;o<h.length;o++)h[o].setAttribute("aria-selected",h[o].dataset.tab===e);if(window.scrollTo(0,0),!t)try{history.replaceState(null,"",n?"#cheat":i?"#bypass":a?"#freefire":"#mod")}catch(e){}n&&(C(),function(){if(k)return b();k=!0,window.__fbStart().then(function(){!function(){try{for(var e=null,t=0;t<firebase.apps.length;t++)"free"===firebase.apps[t].name&&(e=firebase.apps[t]);m=(e||firebase.initializeApp(s,"free")).firestore()}catch(e){m=null}}(),v(),b()},function(){v()})}()),i&&window.__tzTools&&window.__tzTools.start(),a&&window.__ffStart&&window.__ffStart(),window.dispatchEvent(new Event("resize"))}for(var t=0;t<h.length;t++)h[t].addEventListener("click",function(){e(this.dataset.tab)});var i=document.querySelector(".tl");i&&i.addEventListener("keydown",function(e){var t="ArrowRight"===e.key?1:"ArrowLeft"===e.key?-1:0,n=Array.prototype.indexOf.call(h,document.activeElement);if(t&&!(n<0)){e.preventDefault();var i=h[(n+t+h.length)%h.length];i.focus(),i.click()}});var m=null,k=!1;function b(){m&&m.collection("apps").doc("_maintenance").get().then(function(e){var t=e.exists?e.data():{};!function(e,t){y.on=e,c("ckMT").textContent=(t.title||"").trim()||_.title,c("ckMM").textContent=(t.message||"").trim()||_.message,y.toast=(t.toast||"").trim()||_.toast,e?C():(y.dismissed=!1,x.hidden=!0)}(!0===t.enabled,t)},function(){})}var a=[];function r(){var n=c("ckGrid"),t=(c("ckSearch").value||"").trim().toLowerCase(),e=t?a.filter(function(e){return-1<String(e.name).toLowerCase().indexOf(t)}):a;n.textContent="",n.removeAttribute("aria-busy"),c("ckCount").textContent=e.length+" app",a.length?e.length?e.forEach(function(e,t){n.appendChild(function(e,t){var n=f("div","ck-card");n.style.animationDelay=.06*t+"s";var i=f("span","ck-logo"),a=function(){i.insertBefore(document.createTextNode(e.name.split(" ").slice(0,2).map(function(e){return e[0]}).join("")),i.firstChild)};if(l(e.logo)){var r=f("img","",{alt:"",loading:"lazy",decoding:"async",referrerPolicy:"no-referrer",src:__img(e.logo,256)});i.classList.add("sk"),r.onload=function(){i.classList.remove("sk")},r.onerror=function(){if(!r.__f)return r.__f=1,void(r.src=e.logo);r.remove(),i.classList.remove("sk"),a()},i.appendChild(r),r.complete&&r.naturalWidth&&i.classList.remove("sk")}else a();var o=f("div","ainfo");o.appendChild(f("span","ck-name",{textContent:e.name})),o.appendChild(f("span","ck-meta",{innerHTML:'<span class="ck-chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/></svg>Android</span><span class="ck-chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>Free</span>'}));var c=f("div","ck-btns");if(l(e.install)){var s=f("a","ck-b",{href:e.install,target:"_blank",rel:"noopener",textContent:"Install"});s.setAttribute("aria-label","Install "+e.name),c.appendChild(s)}if(!0!==e.onlyInstall&&l(e.link)){var d=f("a","ck-b key",{href:e.link,target:"_blank",rel:"noopener noreferrer",textContent:"Get Key"});d.setAttribute("aria-label","Get key for "+e.name),c.appendChild(d)}return n.appendChild(i),n.appendChild(o),n.appendChild(c),n}(e,t))}):n.appendChild(f("div","empty",{innerHTML:"<b>Tidak ditemukan</b>Coba kata kunci lain."})):n.appendChild(f("div","empty",{innerHTML:"<b>No apps yet</b>Check back soon — new apps are added here."}))}function v(){(function(){if(!m)return Promise.resolve(n);var e=new Promise(function(e,t){setTimeout(function(){t(new Error("timeout"))},6e3)});return Promise.race([m.collection("apps").get(),e]).then(function(e){var t=e.docs.filter(function(e){return"_maintenance"!==e.id});return t.length?t.map(function(e){return Object.assign({id:e.id},e.data())}).filter(function(e){return e.name&&!1!==e.active&&(!0===e.onlyInstall?l(e.install):l(e.link)||l(e.install))}).sort(function(e,t){return(null!=e.order?e.order:Number(e.id))-(null!=t.order?t.order:Number(t.id))}):n}).catch(function(){return n})})().then(function(e){a=e,r()})}c("ckSearch").addEventListener("input",r);var o=c("ckVm"),g=c("ckVid");function w(){g.pause(),g.removeAttribute("src"),g.load(),o.hidden=!0,c("ckTut").focus()}c("ckTut").addEventListener("click",function(){g.src="https://www.image2url.com/r2/default/videos/1791217347389-40c7c65a-caba-4cbc-bb27-1a85657fc5c4.mp4",o.hidden=!1,g.play().catch(function(){}),c("ckVx").focus()}),c("ckVx").addEventListener("click",w),o.addEventListener("click",function(e){e.target===o&&w()});var y={on:!1,dismissed:!1,title:"",message:"",toast:""},_={title:"Sedang Maintenance",message:"Website sedang dalam perbaikan. Silakan kembali beberapa saat lagi.",toast:"Sedang maintenance. Install & Get Key sementara belum bisa digunakan."},x=c("ckMnt");function C(){!y.on||y.dismissed||p.hidden||(o.hidden||w(),x.hidden=!1)}c("ckMx").addEventListener("click",function(){y.dismissed=!0,x.hidden=!0}),x.addEventListener("click",function(e){e.target===x&&(y.dismissed=!0,x.hidden=!0)});var T=function(e){var t=e.target.closest&&e.target.closest("#cheat a.ck-b[href]");!y.on||!t||-1<t.getAttribute("href").indexOf("tarzzstore")||(e.preventDefault(),e.stopImmediatePropagation(),"click"===e.type&&function(e){window.__idxToast&&window.__idxToast(e,"warn")}(y.toast))};["click","auxclick","contextmenu"].forEach(function(e){document.addEventListener(e,T,!0)});if(window.__showPoster){var L=window.__pstCache&&window.__pstCache.mod;window.__showPoster("ckPoster",L&&L.length?L:[{img:"",link:"",alt:"Poster 1 RYOOCRACK"},{img:"",link:"",alt:"Poster 2 RYOOCRACK"}],5500)}addEventListener("keydown",function(e){"Escape"===e.key&&(o.hidden?x.hidden||(y.dismissed=!0,x.hidden=!0):w())}),"#cheat"===location.hash?e("cheat",!0):"#bypass"===location.hash?e("bypass",!0):"#mod"===location.hash?e("mod",!0):e("ff",!0)}()

!function(){var n=document.querySelector(".tabs");if(n){var a=window.pageYOffset||0,i=!1,o=0;window.addEventListener("scroll",function(){i||(i=!0,requestAnimationFrame(e))},{passive:!0}),Array.prototype.forEach.call(document.querySelectorAll(".tab"),function(e){e.addEventListener("click",function(){c(),o=0,a=window.pageYOffset||0})})}function c(){n.classList.remove("tabs-hide")}function e(){var e=Math.min(Math.max(window.pageYOffset||0,0),Math.max(0,document.documentElement.scrollHeight-window.innerHeight)),t=e-a;e<=10?(c(),o=0):0<t?(o=0,4<t&&n.classList.add("tabs-hide")):t<0&&14<(o+=-t)&&c(),a=e,i=!1}}()

/* ===== Tools: Bypass Link (digabung dari tools.html) ===== */
(function(){
    var API_URL = "/api/resolve";
  var K_HIST = "safelinku_hist";

  var hostU = document.getElementById("tzHostU");
  var RU = hostU.attachShadow({ mode: "open" });
  (function(){
    var css = document.getElementById("tzCss").content, tu = document.getElementById("tzTplU").content;
    RU.appendChild(css.cloneNode(true)); RU.appendChild(tu.cloneNode(true));
    function sync(){ var t = document.documentElement.getAttribute("data-theme") || "dark"; hostU.setAttribute("data-theme", t); }
    sync(); new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  })();
  function $(id){ return RU.getElementById(id); }
  function Q(sel){ return Array.prototype.slice.call(RU.querySelectorAll(sel)); }
  function actEl(){ return RU.activeElement; }
  function inPath(e, id){ var p = e.composedPath ? e.composedPath() : [e.target]; for(var i = 0; i < p.length; i++){ if(p[i] && p[i].id === id) return true; } return false; }
  function get(k){ try{ return localStorage.getItem(k) || ""; }catch(e){ return ""; } }
  function set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }


  /* util */
  var COPY_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
  var OK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  var DEL_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  function parts(u){
    try{ var x = new URL(u); return { host: x.hostname.replace(/^www\./,""), path: (x.pathname + x.search) || "/" }; }
    catch(e){ return { host: u, path: "" }; }
  }
  function isHttpUrl(s){
    try{ var u = new URL(s); return u.protocol === "http:" || u.protocol === "https:"; }catch(e){ return false; }
  }
  function ago(t){
    if(!t) return "";
    var s = Math.max(1, (Date.now() - t) / 1000);
    if(s < 60) return "baru saja";
    if(s < 3600) return Math.floor(s/60) + " mnt";
    if(s < 86400) return Math.floor(s/3600) + " jam";
    return Math.floor(s/86400) + " hari";
  }
  var ST_LBL = { maint: "Perbaikan", error: "Error", limit: "Limit", custom: "Custom" };
  var ST_MSG = { maint: "Layanan sedang perbaikan", error: "Layanan sedang error", limit: "Layanan sedang mencapai limit" };
  // off[k]: "maint" | "error" | "limit" | {type:"custom", label, msg} | true (lama = perbaikan)
  function stInfo(k){
    var v = off && off[k]; if(!v) return null;
    if(typeof v === "object" && v.type === "custom"){
      var lb = String(v.label || "Custom").slice(0, 24);
      return { st: "custom", label: lb, msg: String(v.msg || "").slice(0, 120) || ("Layanan sedang " + lb.toLowerCase()), raw: v };
    }
    var t = (typeof v === "string" && ST_MSG[v]) ? v : "maint";
    return { st: t, label: ST_LBL[t], msg: ST_MSG[t], raw: t };
  }
  function toast(msg, type){ if(window.__idxToast) window.__idxToast(msg, type); }
  async function copyText(txt){
    try{ await navigator.clipboard.writeText(txt); toast("Tersalin", "copy"); return true; }
    catch(e){ toast("Gagal menyalin", "err"); return false; }
  }

  /* riwayat */
  var mem = [];
  function loadHist(){
    try{ var h = JSON.parse(get(K_HIST) || "[]"); if(Array.isArray(h)) return h; }catch(e){}
    return mem;
  }
  function saveHist(h){ mem = h; set(K_HIST, JSON.stringify(h)); }

  function renderHist(){
    var h = loadHist(), ul = $("hist");
    ul.innerHTML = "";
    h.forEach(function(it){
      var p = parts(it.final);
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.className = "it"; a.href = it.final; a.target = "_blank"; a.rel = "noopener noreferrer";
      
      var t = document.createElement("span"); t.className = "t";
      var d = document.createElement("span"); d.className = "d"; d.textContent = p.host;
      var s = document.createElement("span"); s.className = "p"; s.textContent = p.path;
      t.appendChild(d); t.appendChild(s); a.appendChild(t);
      var w = document.createElement("span"); w.className = "ago"; w.dataset.t = it.t || ""; w.textContent = ago(it.t);
      var c = document.createElement("button");
      c.type = "button"; c.className = "mini"; c.setAttribute("aria-label","Salin link"); c.innerHTML = COPY_SVG;
      c.addEventListener("click", async function(){
        if(await copyText(it.final)){ c.innerHTML = OK_SVG; setTimeout(function(){ c.innerHTML = COPY_SVG; }, 1200); }
      });
      var x = document.createElement("button");
      x.type = "button"; x.className = "mini del"; x.setAttribute("aria-label","Hapus dari riwayat"); x.innerHTML = DEL_SVG;
      x.addEventListener("click", function(){
        saveHist(loadHist().filter(function(y){ return y.final !== it.final; })); renderHist();
      });
      li.appendChild(a); li.appendChild(w); li.appendChild(c); li.appendChild(x); ul.appendChild(li);
    });
    ul.hidden = !h.length;
    $("histEmpty").hidden = !!h.length;
    $("clearHist").hidden = !h.length;
  }
  $("clearHist").addEventListener("click", function(){ saveHist([]); renderHist(); toast("Riwayat dihapus", "del"); });

  /* layanan */
  function sv(p){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var SERVICES = {
    safelinku:   { ic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>', name:"Safelinku",   ph:"https://sfl.gl/D0Ze5" },
    link2unlock: { ic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 7.6-1.7"/><path d="M12 15v2.5"/></svg>', name:"Link2Unlock", ph:"https://link2unlock.com/AbC12" },
    sub4unlock:  { ic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/></svg>', name:"Sub4Unlock",  ph:"https://sub4unlock.co/I9zoNVN" },
    platoboost:  { ic:sv('<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3M14 9l2 2"/>'), name:"Platoboost", label:"Key", ph:"https://auth.platorelay.com/a?d=..." },
    linkvertise: { ic:sv('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'), name:"Linkvertise", ph:"https://linkvertise.com/119714/EzHub", bare:/^\d+\/[\w-]+$/ },
    tpili:       { ic:sv('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'), name:"tpi.li", ph:"https://tpi.li/go" },
    sub2unlock:  { ic:sv('<path d="M5 12h14M13 6l6 6-6 6"/>'), name:"Sub2Unlock", ph:"https://sub2unlock.com/hYTuA" },
    scriptpastebins: { ic:sv('<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>'), name:"Script Pastebins", label:"Script", ph:"https://scriptpastebins.com/dum-hub-blox-fruits/", bare:/^[\w-]+$/ },
    pastebin:    { ic:sv('<rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2M9 13h6M9 17h4"/>'), name:"Pastebin", label:"Isi Paste", ph:"https://pastebin.com/1PWxczzC", bare:/^[A-Za-z0-9]{6,12}$/ },
    pastelua:    { ic:sv('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'), name:"PasteLua", label:"Script", ph:"https://pastelua.com/k8mp5aw1", bare:/^[A-Za-z0-9]{6,12}$/ },
    shrinkme: { ic:sv('<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>'), name:"ShrinkMe", ph:"https://shrinkme.click/AbCd12" },
    bitly: { ic:sv('<path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0zM3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/>'), name:"Bitly", ph:"https://bit.ly/4nIf3hj", bare:/^[A-Za-z0-9_-]{4,20}$/ },
    clksh: { ic:sv('<path d="m5 3 14 8-6 2-2 6z"/>'), name:"Clk.sh", ph:"https://clk.sh/AbCd12" },
    yasir252: { ic:sv('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'), name:"Yasir252", label:"Link Download", ph:"https://www.yasir252.com/software/..." },
    bloxscript: { ic:sv('<path d="M12 3 3 8l9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/>'), name:"Blox-Script Key", label:"Key", ph:"https://boblox-script.com/get-key?c=..." },
    gzenx: { ic:sv('<path d="M3 12a4 4 0 0 1 4-4h10a4 4 0 0 1 0 10H7a4 4 0 0 1-4-6zM8 11v4M6 13h4M15 12h.01M17.5 14h.01"/>'), name:"GZenX", label:"Script", ph:"https://www.gzenx.com/games/...", bare:/^[\w-]{3,120}$/ },
    encurtador: { ic:sv('<path d="M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>'), name:"Encurtador / l1nq", ph:"https://l1nq.com/xke37hn", bare:/^[A-Za-z0-9_-]{3,20}$/ },
    linkzy: { ic:sv('<path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.5-2"/>'), name:"Linkzy", ph:"https://linkzy.space/unlock/81439f4a", bare:/^[A-Za-z0-9_-]{4,40}$/ },
    pastefy: { ic:sv('<path d="M6 4h12v17H6zM9 4h6v3H9zM9 12h6M9 16h4"/>'), name:"Pastefy", label:"Isi Paste", ph:"https://pastefy.app/35OpZwqx", bare:/^[A-Za-z0-9]{4,16}$/ },
    rentry: { ic:sv('<path d="M4 5h16M4 10h16M4 15h10M4 20h7"/>'), name:"Rentry", label:"Isi Paste", ph:"https://rentry.co/what", bare:/^[\w-]{2,60}$/ },
    socialwolvez: { ic:sv('<path d="M13 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>'), name:"SocialWolvez", ph:"https://socialwolvez.com/app/l/81439f4a", bare:/^[A-Za-z0-9_-]{4,24}$/ },
    pastedrop: { ic:sv('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'), name:"Paste-Drop", label:"Script", ph:"https://paste-drop.com/AdoptMeScript2024", bare:/^[\w-]{2,80}$/ },
    tempelin: { ic:sv('<path d="M5 4h14v10l-6 6H5zM13 20v-6h6"/>'), name:"Tempel.in", label:"Isi Paste", ph:"https://tempel.in/view/TVJ35jiR", bare:/^[A-Za-z0-9_-]{4,24}$/ },
    mboost: { ic:sv('<path d="m12 3 7 8h-4v10H9V11H5z"/>'), name:"MBoost", ph:"https://mboost.me/abc", bare:/^[\w-]{2,60}$/ },
    linkify: { ic:sv('<path d="M9 17H7a5 5 0 0 1 0-10h2M15 7h2a5 5 0 0 1 0 10h-2M8 12h8"/>'), name:"Linkify", ph:"https://go.linkify.ru/28Mw", bare:/^[A-Za-z0-9_-]{2,16}$/ },
    ez4short: { ic:sv('<path d="m13 6 6 6-6 6M5 6l6 6-6 6"/>'), name:"EZ4Short", ph:"https://ez4short.com/PJjTK", bare:/^[A-Za-z0-9_-]{3,16}$/ },
    pasterso: { ic:sv('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M12 12v6M9 15h6"/>'), name:"Paster.so", label:"Isi Paste", ph:"https://paster.so/dHSLD", bare:/^[A-Za-z0-9_-]{3,16}$/ }
  };
  var ord = [], hid = {}, names = {};
  Object.keys(SERVICES).forEach(function(k){ SERVICES[k].orig = SERVICES[k].name; });
  /* layanan tambahan (disimpan di Firestore: config/services.added) */
  var added = {};
  var ICON_ALIAS = { dl: "download" }; /* nama ikon lama yang masih bisa tersimpan di Firestore */
  var ICONS = {
    star: sv('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
    heart: sv('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
    music: sv('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
    play: sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>'),
    image: sv('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-9 9"/>'),
    camera: sv('<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>'),
    cart: sv('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11l2-8H6"/>'),
    mail: sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>'),
    chat: sv('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.5A8 8 0 1 1 21 12z"/>'),
    cloud: sv('<path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5 4 4 0 0 1 17.5 18z"/>'),
    flag: sv('<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>'),
    bookmark: sv('<path d="M6 3h12v18l-6-4-6 4z"/>'),
    pin: sv('<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>'),
    cpu: sv('<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'),
    sun: sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon: sv('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
    trophy: sv('<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 14v4M8 21h8M10 18h4"/>'),
    wallet: sv('<path d="M4 7a2 2 0 0 1 2-2h12v4M4 7v11a2 2 0 0 0 2 2h14V9H6a2 2 0 0 1-2-2z"/><circle cx="16" cy="14.5" r="1.2"/>'),
    search: sv('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    eye: sv('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    calendar: sv('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    coffee: sv('<path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M7 3v2M10 3v2M13 3v2"/>'),
    flame: sv('<path d="M12 3s5 4.5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8z"/>'),
    diamond: sv('<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18"/>'),
    leaf: sv('<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l8-8"/>'),
    umbrella: sv('<path d="M3 12a9 9 0 0 1 18 0zM12 12v6a2 2 0 0 0 4 0"/>'),
    phone: sv('<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>'),
    wifi: sv('<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>'),
    database: sv('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'),
    terminal: sv('<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3M13 15h4"/>'),
    folder: sv('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    book: sv('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>'),
    target: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
    compass: sv('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'),
    anchor: sv('<circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 13H3a9 9 0 0 0 18 0h-2M8 11h8"/>'),
    layers: sv('<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>'),
    puzzle: sv('<path d="M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4z"/>'),
    ghost: sv('<path d="M5 21V11a7 7 0 0 1 14 0v10l-3-2-2 2-2-2-2 2-2-2z"/><path d="M9.5 11h.01M14.5 11h.01"/>')
  };

  /* ikon tambahan (24x24, stroke 2, gaya seragam) */
  Object.assign(ICONS, {
    link: sv('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'),
    chain: sv('<path d="M9 17H7a5 5 0 0 1 0-10h2M15 7h2a5 5 0 0 1 0 10h-2M8 12h8"/>'),
    bolt: sv('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
    shield: sv('<path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6z"/>'),
    shieldcheck: sv('<path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>'),
    lock: sv('<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2.5"/>'),
    unlock: sv('<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 7.6-1.7M12 15v2.5"/>'),
    key: sv('<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8M16 7l3 3M13.5 9.5l2 2"/>'),
    bell: sv('<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>'),
    code: sv('<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>'),
    globe: sv('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/>'),
    file: sv('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),
    filetext: sv('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
    fileplus: sv('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 12v6M9 15h6"/>'),
    clipboard: sv('<rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2M9 13h6M9 17h4"/>'),
    notepad: sv('<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h3"/>'),
    align: sv('<path d="M4 6h16M4 11h16M4 16h10M4 21h7"/>'),
    sticky: sv('<path d="M5 4h14v10l-6 6H5z"/><path d="M13 20v-6h6"/>'),
    download: sv('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),
    upload: sv('<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>'),
    shrink: sv('<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>'),
    cursor: sv('<path d="m5 3 14 8-6 2-2 6z"/>'),
    box: sv('<path d="M12 3 3 8l9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/>'),
    gamepad: sv('<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4M15.5 11h.01M18 13.5h.01"/>'),
    scissors: sv('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>'),
    users: sv('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.3a6.5 6.5 0 0 1 3 5.7"/>'),
    drop: sv('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'),
    trendup: sv('<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>'),
    chevrons: sv('<path d="m13 6 6 6-6 6M5 6l6 6-6 6"/>'),
    arrowright: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    gift: sv('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>'),
    rocket: sv('<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>'),
    sliders: sv('<path d="M4 6h9M19 6h1M4 12h3M13 12h7M4 18h11M21 18h-1"/><circle cx="16" cy="6" r="2.2"/><circle cx="10" cy="12" r="2.2"/><circle cx="18" cy="18" r="2.2"/>'),
    home: sv('<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>'),
    user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    tag: sv('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V4a1 1 0 0 1 1-1h9l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/>'),
    ticket: sv('<path d="M3 9a2 2 0 0 0 0 6v3a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a2 2 0 0 1 0-6V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1z"/><path d="M13 5v2M13 11v2M13 17v2"/>'),
    crown: sv('<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>'),
    medal: sv('<circle cx="12" cy="15" r="5.5"/><path d="m8.5 10.5-2-7.5h4l1.5 4M15.5 10.5l2-7.5h-4L12 7"/>'),
    thumb: sv('<path d="M7 11v9H4v-9zM7 11l4-8a2.5 2.5 0 0 1 2.5 3L13 9h5.6a2 2 0 0 1 2 2.3l-1.2 7a2 2 0 0 1-2 1.7H7"/>'),
    smile: sv('<circle cx="12" cy="12" r="9"/><path d="M8 14a4.5 4.5 0 0 0 8 0M9 9.5h.01M15 9.5h.01"/>'),
    sparkles: sv('<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>'),
    headphones: sv('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>'),
    mic: sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    video: sv('<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3z"/>'),
    monitor: sv('<rect x="3" y="4" width="18" height="12" rx="2.5"/><path d="M8 21h8M12 16v5"/>'),
    laptop: sv('<rect x="5" y="5" width="14" height="10" rx="2"/><path d="M2.5 19h19"/>'),
    battery: sv('<rect x="3" y="8" width="16" height="9" rx="2.5"/><path d="M22 11v3M7 11.5v2"/>'),
    plug: sv('<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>'),
    power: sv('<path d="M12 3v9M6.3 6.8a8 8 0 1 0 11.4 0"/>'),
    paperclip: sv('<path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L14 7"/>'),
    pen: sv('<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
    palette: sv('<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2 0-1.5-1-1.5-1-3a2 2 0 0 1 2-2h3a4 4 0 0 0 4-4c0-4-4-7-10-7z"/><path d="M7.5 11h.01M10 7.5h.01M15 7.5h.01"/>'),
    bulb: sv('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
    bug: sv('<rect x="8" y="8" width="8" height="12" rx="4"/><path d="M12 8V5M8 12H4M16 12h4M8.5 17 5 19M15.5 17l3.5 2M9 5l1.5 2M15 5l-1.5 2"/>'),
    hash: sv('<path d="M5 9h15M4 15h15M10 3 8 21M16 3l-2 18"/>'),
    send: sv('<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>'),
    refresh: sv('<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5"/>'),
    trash: sv('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    check: sv('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'),
    info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    alert: sv('<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>'),
    bag: sv('<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>'),
    truck: sv('<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'),
    qr: sv('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 17v4"/>')
  });
  /* ikon layanan bawaan: satu ikon unik per layanan */
  var SVC_IC = { safelinku:"shieldcheck", link2unlock:"unlock", sub4unlock:"bell", platoboost:"key", linkvertise:"link", tpili:"bolt", sub2unlock:"arrowright", scriptpastebins:"code", pastebin:"clipboard", pastelua:"filetext", shrinkme:"shrink", bitly:"globe", clksh:"cursor", yasir252:"download", bloxscript:"box", gzenx:"gamepad", encurtador:"scissors", linkzy:"lock", pastefy:"notepad", rentry:"align", socialwolvez:"users", pastedrop:"drop", tempelin:"sticky", mboost:"trendup", linkify:"chain", ez4short:"chevrons", pasterso:"fileplus" };
  Object.keys(SVC_IC).forEach(function(k){ if(SERVICES[k] && ICONS[SVC_IC[k]]) SERVICES[k].ic = ICONS[SVC_IC[k]]; });
  function freeIcons(){
    var used = {}; Object.keys(SERVICES).forEach(function(k){ used[SERVICES[k].ic] = 1; });
    return Object.keys(ICONS).filter(function(n){ return !used[ICONS[n]]; });
  }
  function applyAdded(){
    Object.keys(SERVICES).forEach(function(k){ if(SERVICES[k].added) delete SERVICES[k]; });
    Object.keys(added || {}).forEach(function(k){
      var a = added[k];
      if(!a || typeof a !== "object" || SERVICES[k] || !/^[a-z0-9]{2,24}$/.test(k)) return;
      var nm = String(a.name || k).slice(0, 24);
      var o = { ic: ICONS[a.icon] || ICONS[ICON_ALIAS[a.icon]] || ICONS.star, name: nm, orig: nm, ph: String(a.ph || "https://").slice(0, 120), added: true, icon: a.icon || "star" };
      if(a.label) o.label = String(a.label).slice(0, 16);
      SERVICES[k] = o;
    });
  }
  function applyNames(){
    Object.keys(SERVICES).forEach(function(k){ var v = names[k]; SERVICES[k].name = (typeof v === "string" && v.trim()) ? v.trim().slice(0, 24) : SERVICES[k].orig; });
  }
  function orderedKeys(){
    var all = Object.keys(SERVICES), res = [];
    ord.forEach(function(k){ if(SERVICES[k] && res.indexOf(k) < 0) res.push(k); });
    all.forEach(function(k){ if(res.indexOf(k) < 0) res.push(k); });
    return res;
  }
  var K_SVC = "bypass_service", svc = get(K_SVC);
  if(!SERVICES[svc]) svc = "safelinku";
  function applySvc(){
    var v = SERVICES[svc];
    $("vizA").textContent = "link " + v.name;
    $("url").placeholder = v.ph;
    $("url").setAttribute("aria-label","Link " + v.name);
    $("svcName").textContent = v.name; $("svcIc").innerHTML = v.ic;
    Q("#svcList li").forEach(function(li){ li.setAttribute("aria-selected", li.dataset.svc === svc); });
  }
  function closeSvc(){
    if($("svcPop").hidden) return;
    $("svcPop").hidden = true; $("svcBtn").setAttribute("aria-expanded", false);
    $("svcQ").value = "";
  }
  function filterSvc(){
    var q = $("svcQ").value.trim().toLowerCase(), n = 0, all = 0;
    $("svcClr").hidden = !q;
    Q("#svcList li").forEach(function(li){
      all++;
      var ok = !q || li.dataset.q.indexOf(q) > -1;
      li.hidden = !ok; if(ok) n++;
    });
    $("svcEmpty").hidden = n > 0; $("svcList").hidden = n === 0;
    $("svcCount").textContent = (n === all ? all : n + " dari " + all) + " layanan";
  }
  function openSvc(){
    $("svcPop").hidden = false; $("svcBtn").setAttribute("aria-expanded", true);
    $("svcQ").value = ""; filterSvc();
    var ul = $("svcList"), s = ul.querySelector('[aria-selected="true"]');
    ul.scrollTop = s ? Math.max(0, s.offsetTop - ul.clientHeight / 2 + s.offsetHeight / 2) : 0;
    if(window.matchMedia && matchMedia("(pointer:fine)").matches) $("svcQ").focus();
  }
  function buildSvcList(){
    var ul = $("svcList"); ul.innerHTML = "";
    var keys = orderedKeys().filter(function(k){ return !hid[k]; });
    var wantS = get(K_SVC); if(SERVICES[wantS] && !hid[wantS]) svc = wantS;
    if(keys.length && (hid[svc] || !SERVICES[svc])){ svc = keys[0]; }
    keys.forEach(function(k){
      var li = document.createElement("li");
      li.setAttribute("role","option"); li.dataset.svc = k; li.tabIndex = 0;
      var isTxt = !!SERVICES[k].label;
      li.dataset.t = isTxt ? "text" : "link";
      li.dataset.q = (SERVICES[k].name + " " + (SERVICES[k].orig || "")).toLowerCase();
      li.innerHTML = '<span class="li-ic">' + SERVICES[k].ic + '</span><span>' + SERVICES[k].name + '</span><em>' + OK_SVG + '</em>';
      function choose(){
        var inf = stInfo(k); if(inf){ toast(inf.msg, "err"); return; }
        svc = k; set(K_SVC, svc); applySvc(); closeSvc();
        $("hero").classList.remove("done","busy"); $("result").classList.remove("show"); $("url").value = "";
      }
      li.addEventListener("click", choose);
      li.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); choose(); } });
      ul.appendChild(li);
    });
    applySvc(); markOff();
    if(!$("svcPop").hidden) filterSvc();
  }
  $("svcBtn").addEventListener("click", function(){ if($("svcPop").hidden) openSvc(); else closeSvc(); });
  $("svcQ").addEventListener("input", filterSvc);
  $("svcClr").addEventListener("click", function(){ $("svcQ").value = ""; filterSvc(); $("svcQ").focus(); });
  /* navigasi keyboard: panah naik/turun, Enter pilih hasil pertama */
  $("svcPop").addEventListener("keydown", function(e){
    var vis = Array.prototype.filter.call($("svcList").children, function(x){ return !x.hidden; });
    var cur = vis.indexOf(actEl());
    if(e.key === "ArrowDown"){ e.preventDefault(); (vis[cur + 1] || vis[0] || $("svcQ")).focus(); }
    else if(e.key === "ArrowUp"){ e.preventDefault(); if(cur > 0) vis[cur - 1].focus(); else $("svcQ").focus(); }
    else if(e.key === "Enter" && actEl() === $("svcQ") && vis[0]){ e.preventDefault(); vis[0].click(); }
    else if(e.key === "Escape"){ closeSvc(); $("svcBtn").focus(); }
  });
  document.addEventListener("click", function(e){ if(!inPath(e, "pick")) closeSvc(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeSvc(); });
  buildSvcList();

  /* utama */
  function showError(msg){
    $("result").classList.remove("show");
    $("hero").classList.remove("done");
    toast(msg, "err");
  }

  var lastOut = "";
  async function run(){
    var input = $("url").value.trim();
    if(input && !/^[a-z][a-z0-9+.-]*:\/\//i.test(input) && /^[\w.-]+\.[a-z]{2,}\//i.test(input)){
      input = "https://" + input; $("url").value = input;
    }
    if(!maint.on){ try{ await ensureFb(); await refreshCfgNow(); }catch(e){} }
    if(maint.on){ showError(maint.msg.trim().slice(0, 160) || MAINT_DEF); return; }
    var pHit = protHit(input); if(pHit){ showError(pHit); return; }
    if(hid[svc]){ showError("Layanan sedang dinonaktifkan"); return; }
    var infS = stInfo(svc); if(infS){ showError(infS.msg); return; }
    var bareRx = SERVICES[svc].bare;
    if(!(bareRx && bareRx.test(input)) && !isHttpUrl(input)){ showError("Link harus diawali https://"); return; }

    var btn = $("go"), txt = $("goText"), hero = $("hero"), sk = svc, logged = false;
    btn.disabled = true; txt.textContent = "Memproses";
    hero.classList.remove("done"); hero.classList.add("busy");
    try{
      var res = await fetch(API_URL + "?service=" + svc + "&url=" + encodeURIComponent(input));
      if(res.status === 400) throw new Error("Link tidak valid");
      if(res.status === 401) throw new Error("Layanan bermasalah");
      if(res.status === 404) throw new Error("Link tidak ditemukan");
      if(res.status === 429) throw new Error("Terlalu cepat, tunggu sebentar");
      if(res.status === 503){
        var mj = null; try{ mj = await res.json(); }catch(e){}
        maint = { on: true, msg: String((mj && mj.message) || "") };
        logged = true; // jangan dicatat sebagai gagal
        throw new Error(maint.msg.trim().slice(0, 160) || MAINT_DEF);
      }
      if(!res.ok) throw new Error("Server error " + res.status);
      var json = await res.json();
      var d = json && json.data;
      if(d && !d.finalUrl) d.finalUrl = d.primaryUrl || (d.unlocks && d.unlocks[0] && d.unlocks[0].url) || "";
      var isText = !!(d && !d.finalUrl && d.text);
      if(!d || (!d.finalUrl && !d.text)) throw new Error("Tujuan tidak ditemukan");
      var p = isText ? { host: SERVICES[svc].label || "Hasil", path: "" } : parts(d.finalUrl);
      lastOut = isText ? d.text : d.finalUrl;
      $("inUrl").textContent = d.inputUrl || input;
      var out = $("outUrl");
      if(isText){ out.removeAttribute("href"); out.textContent = d.text; out.className = "txt"; }
      else { out.href = d.finalUrl; out.textContent = d.finalUrl; out.className = ""; $("visit").href = d.finalUrl; }
      $("outLbl").textContent = isText ? "Hasil" : "Tujuan";
      $("visit").hidden = isText; $("visit").parentNode.classList.toggle("t", isText);
      $("host").textContent = p.host;
      $("result").classList.remove("show"); void $("result").offsetWidth; $("result").classList.add("show");
      $("vizB").textContent = p.host; hero.classList.add("done");
      $("result").scrollIntoView({ behavior: "smooth", block: "nearest" });
      logged = true; logStat(true, sk, null, d.inputUrl || input, isText ? "(teks)" : p.host, isText ? "" : d.finalUrl);

      if(!isText){ var h = loadHist().filter(function(x){ return x.final !== d.finalUrl; });
      h.unshift({ input: d.inputUrl || input, final: d.finalUrl, t: Date.now() });
      saveHist(h.slice(0,30)); renderHist(); }
    }catch(err){
      var m = err && err.message ? err.message : "Terjadi kesalahan";
      if(err instanceof TypeError) m = "Gagal terhubung";
      if(!logged){ logged = true; logStat(false, sk, errCode(m), input); }
      showError(m);
    }finally{
      btn.disabled = false; txt.textContent = "Bypass Link"; hero.classList.remove("busy");
    }
  }
  $("go").addEventListener("click", run);
  $("url").addEventListener("keydown", function(e){ if(e.key === "Enter") run(); });
  $("paste").addEventListener("click", async function(){
    var u = $("url");
    try{
      if(!navigator.clipboard || !navigator.clipboard.readText) throw 0;
      var t = (await navigator.clipboard.readText() || "").trim();
      if(t){ u.value = t; u.dispatchEvent(new Event("input", { bubbles: true })); toast("Ditempel"); }
      else toast("Clipboard kosong", "err");
    }catch(e){
      u.focus();
      toast("Izinkan akses clipboard, atau tahan di kolom lalu pilih Tempel", "err");
    }
  });
  $("copy").addEventListener("click", function(){ copyText(lastOut); });
  $("share").addEventListener("click", async function(){
    var u = lastOut;
    if(navigator.share){ try{ await navigator.share(/^https?:\/\//.test(u) ? { url: u } : { text: u }); }catch(e){} }
    else copyText(u);
  });



  /* ===== admin (Firebase) ===== */
  var FB_CFG = {
    apiKey: "AIzaSyAixuZCduxjQpD23y3kno-yFbKxTKkhAMY",
    authDomain: "tarz-tools.firebaseapp.com",
    projectId: "tarz-tools",
    storageBucket: "tarz-tools.firebasestorage.app",
    messagingSenderId: "375605983474",
    appId: "1:375605983474:web:33ee3796c208d2b441f86b"
  };
  var fbOk = false, fbLoading = null, auth = null, db = null, off = {}, qLog = [], cfgUnsub = null;
  var MAINT_DEF = "Website sedang maintenance, coba lagi nanti.";
  var maint = { on: false, msg: "" };
  var PROT_DEF = "Link ini dilindungi, tidak bisa di-bypass.";
  var prot = { msg: "", items: [] };
  function cfg(o){ return Object.assign({ off: off, order: ord, hid: hid, names: names, maint: maint, added: added, prot: prot }, o || {}); }
  var K_CFG = "tarz_cfg_v1", CFG_TTL = 90000;
  function ensureFb(){
    if(fbOk) return Promise.resolve(true);
    if(FB_CFG.apiKey.indexOf("ISI_") === 0) return Promise.resolve(false);
    if(!fbLoading){
      fbLoading = window.__loadAuth().then(function(){ if(typeof firebase === "undefined") throw new Error("firebase"); 
        var fa = null; for(var ai = 0; ai < firebase.apps.length; ai++){ if(firebase.apps[ai].name === "tools") fa = firebase.apps[ai]; } if(!fa) fa = firebase.initializeApp(FB_CFG, "tools"); auth = fa.auth(); db = fa.firestore(); try{ db.settings({ experimentalAutoDetectLongPolling: true, merge: true }); }catch(e){} fbOk = true; startFb(); return true;
      }).catch(function(){ fbLoading = null; return false; });
    }
    return fbLoading;
  }
  function startFb(){
    logVisit(); loadCfg();
  }
  /* konfigurasi layanan: dari cache dulu, baca server hanya jika cache sudah lewat TTL (hemat read Firestore) */
  /* ===== proteksi link sendiri ===== */
  function protKey(u){
    u = String(u || "").trim(); if(!u) return "";
    if(!/^[a-z][a-z0-9+.-]*:\/\//i.test(u)) u = "https://" + u;
    try{ var x = new URL(u); return x.hostname.toLowerCase().replace(/^www\./, "") + x.pathname.replace(/\/+$/, ""); }catch(e){ return ""; }
  }
  function parseProt(d){
    var o = { msg: "", items: [] };
    if(d && typeof d === "object"){
      o.msg = String(d.msg || "").slice(0, 160);
      if(Array.isArray(d.items)) d.items.forEach(function(it){
        if(it && typeof it.u === "string" && protKey(it.u)) o.items.push({ u: it.u.slice(0, 200), m: String(it.m || "").slice(0, 160) });
      });
    }
    return o;
  }
  function protHit(input){
    var k = protKey(input); if(!k) return null;
    var host = k.split("/")[0];
    for(var i = 0; i < prot.items.length; i++){
      var ik = protKey(prot.items[i].u);
      if(ik && (ik === k || (ik.indexOf("/") < 0 && ik === host))) return (prot.items[i].m || prot.msg || PROT_DEF).trim().slice(0, 160);
    }
    return null;
  }
  function readCfg(){ try{ var c = JSON.parse(get(K_CFG) || "null"); if(c && c.d && typeof c.d === "object") return c; }catch(e){} return null; }
  function writeCfg(d){ try{ set(K_CFG, JSON.stringify({ t: Date.now(), d: d })); }catch(e){} }
  function applyCfg(d){
    off = d.off || {}; ord = Array.isArray(d.order) ? d.order : []; hid = d.hid || {}; added = (d.added && typeof d.added === "object") ? d.added : {}; applyAdded(); names = (d.names && typeof d.names === "object") ? d.names : {}; applyNames(); maint = (d.maint && typeof d.maint === "object") ? { on: !!d.maint.on, msg: String(d.maint.msg || "") } : { on: false, msg: "" }; prot = parseProt(d.prot); buildSvcList();
  }
  function loadCfg(){
    if(cfgUnsub) return;
    var c = readCfg();
    if(c && Date.now() - c.t < CFG_TTL) return;
    db.doc("config/services").get().then(function(snap){
      var d = snap.exists ? snap.data() : {};
      var same = !!c && JSON.stringify(c.d) === JSON.stringify(d);
      writeCfg(d); if(!same) applyCfg(d);
    }).catch(function(){});
  }
  /* baca config terbaru langsung dari server (abaikan cache), dipakai sebelum bypass */
  function refreshCfgNow(){
    if(!fbOk || !db) return Promise.resolve();
    return db.doc("config/services").get({ source: "server" }).then(function(snap){
      var d = snap.exists ? snap.data() : {};
      writeCfg(d); applyCfg(d);
    }).catch(function(){});
  }

  /* ===== statistik (log) ===== */
  function wibNow(){ var d = new Date(Date.now() + 7 * 3600000); return { day: d.toISOString().slice(0, 10), hour: d.getUTCHours() }; }
  function errCode(m){
    var M = { "Link tidak valid": "invalid", "Layanan bermasalah": "service", "Link tidak ditemukan": "notfound", "Terlalu cepat, tunggu sebentar": "rate", "Tujuan tidak ditemukan": "nodest", "Gagal terhubung": "network" };
    if(M[m]) return M[m]; if(/^Server error/.test(m)) return "server"; return "other";
  }
  function logStat(ok, sk, code, inp, dst, fin){
    if(!fbOk){ if(qLog.length < 20) qLog.push([ok, sk, code, inp, dst, fin]); ensureFb(); return; }
    try{
      var w = wibNow(), inc = firebase.firestore.FieldValue.increment, f = ok ? "ok" : "fail", o = {};
      o[f] = inc(1); o.svc = {}; o.svc[sk] = {}; o.svc[sk][f] = inc(1);
      o.h = {}; o.h[w.hour] = {}; o.h[w.hour][f] = inc(1);
      if(!ok && code){ o.err = {}; o.err[code] = inc(1); }
      db.collection("stats").doc(w.day).set(o, { merge: true }).catch(function(){});
    }catch(e){}
    try{
      var cl1 = function(v, n){ return String(v || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, n); };
      var fu = (ok && fin && /^https?:\/\/[^\s]+$/i.test(String(fin).trim())) ? String(fin).trim().slice(0, 500) : "";
      var ld = { t: Math.floor(Date.now()), ok: !!ok, svc: cl1(sk, 28), code: ok ? "" : cl1(code || "other", 18), inp: cl1(inp, 160), dst: cl1(dst, 80) }; if(fu) ld.fin = fu; /* fin hanya dikirim jika ada & valid */
      var wr = function(d, retry){
        return db.collection("logs").add(d).then(function(){ console.log("[log] tercatat"); }).catch(function(e){
          console.warn("[log] gagal tulis:", e && e.code, e && e.message, d);
          if(retry && e && e.code === "permission-denied" && d.fin){ var d2 = Object.assign({}, d); delete d2.fin; return wr(d2, false); }

        });
      };
      wr(ld, true);
    }catch(e){}
  }
  function logVisit(){
    if(!fbOk) return;
    try{
      var w = wibNow(); if(get("stat_uv") === w.day) return; set("stat_uv", w.day);
      db.collection("stats").doc(w.day).set({ uv: firebase.firestore.FieldValue.increment(1) }, { merge: true }).catch(function(){});
    }catch(e){}
  }

  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function markOff(){
    Q("#svcList li").forEach(function(li){
      var inf = stInfo(li.dataset.svc); li.classList.toggle("off", !!inf);
      var nm = li.children[1];
      if(inf){ li.dataset.st = inf.st; if(nm) nm.dataset.lbl = inf.label.toLowerCase(); } else { delete li.dataset.st; if(nm) delete nm.dataset.lbl; }
    });
  }

  /* mulai: pakai cache config agar UI langsung benar, lalu muat Firebase saat browser idle */
  (function(){
    var c0 = readCfg(); if(c0) applyCfg(c0.d);
    function idle(f){ if(window.requestIdleCallback) requestIdleCallback(f, { timeout: 3500 }); else setTimeout(f, 1500); }
    var started = false; window.__tzTools = { start: function(){ if(started) return; started = true; idle(ensureFb); } };
    document.addEventListener("visibilitychange", function(){ if(!document.hidden && fbOk && started) loadCfg(); });
  })();

  renderHist();
  setInterval(function(){ if(document.hidden) return; Q("#hist .ago").forEach(function(w){ w.textContent = ago(+w.dataset.t); }); }, 60000);

  var q = new URLSearchParams(location.search).get("url");
  if(q){ var tb = document.getElementById("tabBypass"); if(tb) tb.click(); $("url").value = q; run(); }
  var bt0 = document.getElementById("bypassTab"); if(bt0 && !bt0.hidden) window.__tzTools.start();
})();

(function(){
  "use strict";
  /* =====================================================
     FREE FIRE + VIP (dipindah dari tarz.html)
     Produk diambil langsung dari Firestore project "tarz-80183"
     (koleksi "products", tab "cheat") lewat REST, jadi daftar
     produk selalu sama dengan toko Tarz.
     ===================================================== */
  var FB_KEY="AIzaSyA3EYAyAnPt7-xc77ApG5U6GH6ZWTmD7Hw";
  var FB_BASE="https://firestore.googleapis.com/v1/projects/tarz-80183/databases/(default)/documents/products";
  var KEY_API="https://script.google.com/macros/s/AKfycbw4bx5UZtkoCrr3JalSeYlxrdZ50lJmRt1XHlqkXc1BrnUR362ezDur6mPfApeii8ht/exec";
  var STORE_URL="https://ryoocrack.vercel.app/";
  var WA_NUM="6281918665183",TG_URL="https://t.me/Tarz_026",BINANCE_ID="1224684528",USD_RATE=16500,TRIAL_H=24;
  var CACHE_KEY="tarzff_products_v1";
  var PLANS=[
    {id:"3d",days:7,label:"7 Hari",price:10000},
    {id:"7d",days:15,label:"15 Hari",price:15000},
    {id:"30d",days:30,label:"30 Hari",price:25000},
    {id:"permanent",days:null,label:"Permanent",price:50000,best:true}
  ];
  var PLATFORM={android:"No Root",ios:"iOS",pc:"Root"};
  var VARIANT={freefire:"Free Fire",freefire_max:"Free Fire MAX"};

  var $=function(i){return document.getElementById(i)};
  var tabPanel=$("ffTab");if(!tabPanel)return;
  function toast(m,t){if(window.__idxToast)window.__idxToast(m,t)}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function safeUrl(u){u=String(u==null?"":u).trim();if(!u)return"";try{var x=new URL(u,location.href);return /^https?:$/.test(x.protocol)?x.href:""}catch(e){return""}}
  function rp(n){return "Rp"+Number(n).toLocaleString("id-ID")}
  function usd(n){return (n/USD_RATE).toFixed(2)}
  function pad(n){return n<10?"0"+n:""+n}

  /* ---------- ikon ---------- */
  var I={
    crown:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>',
    lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    unlock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>',
    dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M5 21h14"/></svg>',
    key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M14 9l2 2"/></svg>',
    play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
    arrow:'<svg class="ffa-ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  /* =====================================================
     STATUS VIP (disimpan di perangkat)
     ===================================================== */
  function vip(){
    try{
      if(localStorage.getItem("tarz_vip")==="true")return{on:true,perm:true};
      var e=Number(localStorage.getItem("tarz_vip_expiry"));
      if(e){if(Date.now()<e)return{on:true,perm:false,exp:e};localStorage.removeItem("tarz_vip_expiry")}
    }catch(x){}
    return{on:false};
  }
  function setVip(expMs){
    try{
      if(expMs){localStorage.setItem("tarz_vip_expiry",String(expMs));localStorage.removeItem("tarz_vip")}
      else{localStorage.setItem("tarz_vip","true");localStorage.removeItem("tarz_vip_expiry")}
    }catch(e){}
    refreshVip();
  }
  function remain(ms){
    var m=Math.max(0,Math.floor(ms/60000)),d=Math.floor(m/1440),h=Math.floor((m%1440)/60),mi=m%60;
    return{d:d,h:h,m:mi};
  }
  function fmtRemain(ms){
    var r=remain(ms);
    if(r.d>0)return r.d+" hari "+r.h+" jam";
    if(r.h>0)return r.h+" jam "+r.m+" menit";
    return r.m+" menit";
  }
  function isOpen(p){return p.label==="free"||vip().on}

  /* =====================================================
     DATA PRODUK
     ===================================================== */
  var products=[],loaded=false,loading=false,filter="all",query="";
  function dec(v){
    if(!v)return null;
    if("stringValue" in v)return v.stringValue;
    if("integerValue" in v)return Number(v.integerValue);
    if("doubleValue" in v)return v.doubleValue;
    if("booleanValue" in v)return v.booleanValue;
    if("timestampValue" in v)return Date.parse(v.timestampValue)||0;
    if("nullValue" in v)return null;
    if(v.arrayValue)return(v.arrayValue.values||[]).map(dec);
    if(v.mapValue){var o={},f=v.mapValue.fields||{};for(var k in f)o[k]=dec(f[k]);return o}
    return null;
  }
  function fetchAll(){
    var out=[];
    function page(tok){
      var ctl=window.AbortController?new AbortController():null,to=setTimeout(function(){if(ctl)ctl.abort()},12000);
      var u=FB_BASE+"?pageSize=300&key="+FB_KEY+(tok?"&pageToken="+encodeURIComponent(tok):"");
      return fetch(u,ctl?{signal:ctl.signal}:undefined).then(function(r){clearTimeout(to);if(!r.ok)throw new Error("http "+r.status);return r.json()}).then(function(j){
        (j.documents||[]).forEach(function(d){
          var o={id:d.name.split("/").pop()},f=d.fields||{};
          for(var k in f)o[k]=dec(f[k]);
          out.push(o);
        });
        return j.nextPageToken?page(j.nextPageToken):out;
      },function(e){clearTimeout(to);throw e});
    }
    return page();
  }
  function isOn(v){
    if(typeof v==="string"){v=v.trim().toLowerCase();return v==="true"||v==="1"||v==="on"||v==="yes"}
    return v===true||v===1;
  }
  function norm(raw){
    var list=[];
    raw.forEach(function(p){
      var name=String(p.name||"").trim();
      if(!name||p.is_hidden||p.tab==="allgame")return;
      var feats=p.features;
      if(typeof feats==="string"){try{feats=JSON.parse(feats)}catch(e){feats=[]}}
      if(!Array.isArray(feats))feats=[];
      feats=feats.map(function(x){return String(x==null?"":x).trim()}).filter(Boolean);
      list.push({
        id:p.id,name:name,img:safeUrl(p.image_url),
        platform:PLATFORM[p.platform]?p.platform:"",
        variant:VARIANT[p.freefire_variant]?p.freefire_variant:"",
        custom:(isOn(p.custom_label_on)&&String(p.custom_label_text==null?"":p.custom_label_text).trim())?String(p.custom_label_text).trim():"",
        label:p.label?String(p.label):(p.is_free?"free":(p.is_update?"update":"")),
        features:feats,note:p.note?String(p.note):"",
        dl:safeUrl(p.download_link),dl2:safeUrl(p.download_link_2),dl2Label:p.freefire_label?String(p.freefire_label):"APK FREE FIRE",
        keyLink:safeUrl(p.get_key_link),tutLink:safeUrl(p.get_key_tutorial_link),tutLabel:p.get_key_tutorial_label?String(p.get_key_tutorial_label):"TUTORIAL GET KEY",
        previewUrl:safeUrl(p.preview_url),previewRatio:/^\d+(\.\d+)?\/\d+(\.\d+)?$/.test(String(p.preview_ratio||""))?String(p.preview_ratio):"16/9",
        copyKey:p.copy_key?String(p.copy_key):"",keyLabel:p.key_label?String(p.key_label):"Key",
        user:p.user_field?String(p.user_field):"",userLabel:p.user_label?String(p.user_label):"User",
        order:Number(p.sort_order)||0,created:Number(p.created_at)||0
      });
    });
    list.sort(function(a,b){return b.order-a.order||b.created-a.created});
    return list;
  }
  function readCache(){try{var c=JSON.parse(localStorage.getItem(CACHE_KEY)||"null");return c&&Array.isArray(c.list)?c.list:null}catch(e){return null}}
  function writeCache(l){try{localStorage.setItem(CACHE_KEY,JSON.stringify({t:Date.now(),list:l}))}catch(e){}}

  function load(force){
    if(loading)return;
    loading=true;
    var cached=!force&&!loaded?readCache():null;
    if(cached&&cached.length){products=cached;loaded=true;render()}
    else if(!loaded)skeleton();
    fetchAll().then(function(raw){
      products=norm(raw);loaded=true;writeCache(products);render();
    },function(){
      if(!loaded||!products.length)errorState();
    }).then(function(){loading=false});
  }

  /* =====================================================
     GRID
     ===================================================== */
  var grid=$("ffGrid"),cnt=$("ffCount");
  function skeleton(){
    var h="";for(var i=0;i<6;i++)h+='<div class="ffc-sk" aria-hidden="true"><i></i><i></i><i></i></div>';
    grid.innerHTML=h;grid.setAttribute("aria-busy","true");cnt.textContent="…";
  }
  function errorState(){
    grid.setAttribute("aria-busy","false");cnt.textContent="0";
    grid.innerHTML='<div class="ff-empty"><b>Produk gagal dimuat</b>Periksa koneksi internet kamu, lalu coba lagi.<br><button type="button" id="ffRetry">Coba lagi</button></div>';
    var b=$("ffRetry");if(b)b.addEventListener("click",function(){skeleton();load(true)});
  }
  function matches(p){
    if(filter==="free"&&p.label!=="free")return false;
    if(filter==="update"&&p.label!=="update")return false;
    if((filter==="android"||filter==="pc"||filter==="ios")&&p.platform!==filter)return false;
    if(query){
      var q=query.toLowerCase();
      if(p.name.toLowerCase().indexOf(q)<0&&(PLATFORM[p.platform]||"").toLowerCase().indexOf(q)<0)return false;
    }
    return true;
  }
  function badgeHtml(p,max,cardOnly){
    var b=[];
    if(p.label==="free")b.push('<span class="ffb free">FREE</span>');
    else if(p.label==="update")b.push('<span class="ffb update">UPDATE</span>');
    else if(p.label==="new")b.push('<span class="ffb new">NEW</span>');
    if(!cardOnly){
      if(p.platform)b.push('<span class="ffb'+(p.platform==="pc"?" root":"")+'">'+esc(PLATFORM[p.platform])+'</span>');
      if(p.variant)b.push('<span class="ffb">'+esc(VARIANT[p.variant])+'</span>');
    }
    if(p.custom&&!cardOnly)b.push('<span class="ffb">'+esc(p.custom)+'</span>');
    return b.slice(0,max||9).join("");
  }
  function imgTag(p,w,eager){
    if(!p.img)return'<span class="ffc-ph" aria-hidden="true">'+esc(p.name.charAt(0).toUpperCase())+'</span>';
    var src=window.__img?window.__img(p.img,w):p.img;
    return'<img src="'+esc(src)+'" alt="'+esc(p.name)+'" width="'+w+'" height="'+Math.round(w*0.75)+'" decoding="async" '+(eager?'fetchpriority="high"':'loading="lazy"')+' data-orig="'+esc(p.img)+'">';
  }
  function render(){
    __lastVipOn=!!vip().on;
    grid.setAttribute("aria-busy","false");
    var list=products.filter(matches);
    cnt.textContent=list.length+(list.length!==products.length?" / "+products.length:"");
    if(!list.length){
      __ffLastH="";
      grid.innerHTML='<div class="ff-empty"><b>'+(products.length?"Tidak ada hasil":"Belum ada produk")+'</b>'+(products.length?"Coba kata kunci atau filter lain.":"Daftar ini masih kosong.")+'</div>';
      return;
    }
    var open=vip().on,h="",had=!!grid.querySelector(".ffc");
    list.forEach(function(p,i){
      var unlocked=p.label==="free"||open;
      h+='<button type="button" class="ffc" data-id="'+esc(p.id)+'" style="animation-delay:'+Math.min(i,10)*35+'ms" aria-label="Buka detail '+esc(p.name)+'">'
        +'<div class="ffc-img">'+imgTag(p,420,i<2)
        +'<div class="ffc-bd">'+badgeHtml(p,9,true)+'</div></div>'
        +'<div class="ffc-bd2"><h3 class="ffc-nm">'+esc(p.name)+'</h3>'
        +'<span class="ffc-btn">'+I.eye+'Detail</span></div></button>';
    });
    if(had&&h===__ffLastH)return;            /* data sama: jangan render ulang (hindari kedip) */
    grid.classList.toggle("noanim",had);     /* animasi muncul hanya saat pertama tampil */
    grid.innerHTML=h;__ffLastH=h;
  }
  var __ffLastH="";
  /* fallback gambar: wsrv gagal -> gambar asli -> placeholder */
  document.addEventListener("error",function(e){
    var t=e.target;if(!t||t.tagName!=="IMG"||!t.closest||!t.closest("#ffTab,#ffSheet"))return;
    var o=t.getAttribute("data-orig");
    if(o&&t.src!==o&&!t.__f){t.__f=1;t.src=o;return}
    t.style.display="none";
    var ph=document.createElement("span");ph.className="ffc-ph";ph.textContent=(t.alt||"F").charAt(0).toUpperCase();
    if(t.parentNode)t.parentNode.insertBefore(ph,t);
  },true);

  grid.addEventListener("click",function(e){
    var c=e.target.closest(".ffc");if(c)openProduct(c.getAttribute("data-id"));
  });
  var st=0;
  $("ffSearch").addEventListener("input",function(){
    var v=this.value.trim();clearTimeout(st);
    st=setTimeout(function(){query=v;if(loaded)render()},140);
  });

  /* =====================================================
     OVERLAY (sheet) helper
     ===================================================== */
  var scrim=$("ffScrim"),bnScrim=$("ffBnScrim");
  var openSheets=[];
  function sheetShow(el,sc){
    el.setAttribute("aria-hidden","false");
    sc.classList.add("show");el.classList.add("show");
    if(openSheets.indexOf(el)<0)openSheets.push(el);
    document.documentElement.style.overflow="hidden";
    var tb=document.querySelector(".tabs");if(tb)tb.classList.add("tabs-hide");
  }
  function sheetHide(el,sc){
    el.classList.remove("show");el.setAttribute("aria-hidden","true");
    sc.classList.remove("show");
    openSheets=openSheets.filter(function(x){return x!==el});
    if(!openSheets.length){document.documentElement.style.overflow="";var tb=document.querySelector(".tabs");if(tb)tb.classList.remove("tabs-hide")}
  }
  var sheet=$("ffSheet"),vipSheet=$("ffVipSheet"),bnSheet=$("ffBnSheet");
  function closeProduct(){sheetHide(sheet,scrim)}
  function closeVip(){stopCd();sheetHide(vipSheet,scrim)}
  function closeBn(){sheetHide(bnSheet,bnScrim)}
  $("ffSheetX").addEventListener("click",closeProduct);
  $("ffVipX").addEventListener("click",closeVip);
  $("ffBnX").addEventListener("click",closeBn);
  scrim.addEventListener("click",function(){if(vipSheet.classList.contains("show"))closeVip();else closeProduct()});
  bnScrim.addEventListener("click",closeBn);
  document.addEventListener("keydown",function(e){
    if(e.key!=="Escape")return;
    if(bnSheet.classList.contains("show"))closeBn();
    else if(vipSheet.classList.contains("show"))closeVip();
    else if(sheet.classList.contains("show"))closeProduct();
  });

  /* =====================================================
     DETAIL PRODUK
     ===================================================== */
  var cur=null;
  function openProduct(id){
    var p=products.filter(function(x){return x.id===id})[0];if(!p)return;
    cur=p;renderProduct();
    sheet.scrollTop=0;
    sheetShow(sheet,scrim);
  }
  function renderProduct(){
    var p=cur;if(!p)return;
    var open=isOpen(p),v=vip(),h="";
    h+='<button type="button" class="grab" data-a="close" aria-label="Tutup"></button>';
    h+='<div class="sh-top"><span class="aic">'+(p.img?imgTag(p,200,true):'<span class="ffc-ph" style="font-size:24px">'+esc(p.name.charAt(0).toUpperCase())+'</span>')+'</span>'
      +'<div><h3>'+esc(p.name)+'</h3><p>'+esc(p.variant?VARIANT[p.variant]:"Free Fire")+(p.platform?' · '+esc(PLATFORM[p.platform]):'')+(p.custom?' · '+esc(p.custom):'')+'</p></div></div>';
    h+='<div class="stats">'
      +'<div class="stat"><small>Mode</small><b>'+esc(p.platform?PLATFORM[p.platform]:"—")+'</b></div>'
      +'<div class="stat"><small>Game</small><b>'+esc(p.variant==="freefire_max"?"FF MAX":"Free Fire")+'</b></div>'
      +'<div class="stat"><small>Akses</small><b class="'+(open?"ok":"gold")+'">'+(p.label==="free"?"Gratis":(open?"VIP Aktif":"VIP"))+'</b></div></div>';


    if(p.keyLink||p.tutLink||p.copyKey||p.user){
      h+='<div class="ffd-acts" style="margin-bottom:20px">';
      if(p.keyLink)h+='<a class="ffa" href="'+esc(p.keyLink)+'" target="_blank" rel="noopener noreferrer"><span class="ffa-ic">'+I.key+'</span><span class="ffa-tx"><b>GET KEY</b><small>Ambil key untuk membuka cheat</small></span>'+I.arrow+'</a>';
      if(p.tutLink)h+='<a class="ffa" href="'+esc(p.tutLink)+'" target="_blank" rel="noopener noreferrer"><span class="ffa-ic">'+I.play+'</span><span class="ffa-tx"><b>'+esc(p.tutLabel)+'</b><small>Cara mendapatkan key</small></span>'+I.arrow+'</a>';
      if(p.copyKey)h+=copyHtml(p.keyLabel,p.copyKey,open,"key");
      if(p.user)h+=copyHtml(p.userLabel,p.user,open,"user");
      h+='</div>';
    }

    if(p.previewUrl){
      var pr=p.previewRatio.split("/"),prw=parseFloat(pr[0])||16,prh=parseFloat(pr[1])||9,port=prw<prh;
      h+='<p class="lbl fh">PREVIEW</p><div class="ffd-prev"><div class="ffd-shot" style="aspect-ratio:'+prw+'/'+prh+';'+(port?'height:'+(prw/prh<.7?340:300)+'px':'width:100%')+'">'
        +'<img src="'+esc(window.__img?window.__img(p.previewUrl,1400):p.previewUrl)+'" alt="Preview '+esc(p.name)+'" loading="lazy" decoding="async" data-orig="'+esc(p.previewUrl)+'"></div></div>';
    }

    if(p.features.length){
      h+='<p class="lbl fh">FITUR<em>'+p.features.length+' fitur</em></p><ul class="feat">';
      p.features.forEach(function(f){h+='<li><span class="ck">'+I.check+'</span><span>'+esc(f)+'</span></li>'});
      h+='</ul>';
    }

    if(p.note)h+='<div class="ffd-note">'+I.info+'<div><b>Catatan</b>'+esc(p.note).replace(/\n/g,"<br>")+'</div></div>';

    if(p.dl||p.dl2){
      h+='<div class="ffd-bar">';
      if(p.dl)h+='<button type="button" class="ffgo" data-a="dl">'+I.dl+'<span>Download</span></button>';
      if(p.dl2)h+='<button type="button" class="ffgo'+(p.dl?" sec":"")+'" data-a="dl2">'+I.dl+'<span>'+esc(p.dl2Label)+'</span></button>';
      h+='</div>';
    }else h+='<div style="height:calc(20px + env(safe-area-inset-bottom))"></div>';
    $("ffSheetBody").innerHTML=h;
  }
  function actHtml(kind,ic,title,sub,hasLink,open,primary){
    var cls="ffa"+(primary&&open?" primary":"")+(open?"":" locked");
    if(!hasLink)return"";
    return'<button type="button" class="'+cls+'" data-a="'+kind+'"><span class="ffa-ic">'+(open?ic:I.lock)+'</span><span class="ffa-tx"><b>'+title+'</b><small>'+(open?sub:"Terkunci · khusus VIP")+'</small></span>'+(open?I.arrow:'')+'</button>';
  }
  function copyHtml(label,val,open,k){
    return'<div class="ffcp"><small>'+esc(label)+'</small><div class="ffcp-row"><span>'+(open?esc(val):"••••••••••")+'</span><button type="button" data-a="copy" data-k="'+k+'" aria-label="Salin '+esc(label)+'">'+I.copy+'</button></div></div>';
  }
  function copyText(t,btn){
    function done(){if(!btn)return;btn.classList.add("done");btn.innerHTML=I.check;setTimeout(function(){btn.classList.remove("done");btn.innerHTML=I.copy},1500);toast("Disalin","ok")}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,function(){});
    else{var ta=document.createElement("textarea");ta.value=t;ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done()}catch(e){}document.body.removeChild(ta)}
  }
  $("ffSheetBody").addEventListener("click",function(e){
    var b=e.target.closest("[data-a]");if(!b||!cur)return;
    var a=b.getAttribute("data-a"),open=isOpen(cur);
    if(a==="close"){closeProduct();return}
    if(a==="vip"){closeProduct();openVip();return}
    if(!open){toast("Akses terkunci · join VIP dulu","err");closeProduct();openVip();return}
    if(a==="dl"||a==="dl2"){
      var u=a==="dl"?cur.dl:cur.dl2;
      if(u)window.open(u,"_blank","noopener,noreferrer");else toast("Link download belum tersedia","err");
    }else if(a==="copy"){
      var val=b.getAttribute("data-k")==="key"?cur.copyKey:cur.user;
      copyText(val,b);
    }
  });

  /* =====================================================
     VIP / MEMBERSHIP PREMIUM
     ===================================================== */
  var sel=null,cdT=null;
  var plansEl=$("ffvPlans");
  (function(){
    var h="";
    PLANS.forEach(function(p){
      h+='<button type="button" class="ffp'+(p.best?" best":"")+'" data-p="'+p.id+'" aria-pressed="false">'
        +(p.best?'<span class="ffp-tag">Best Value</span>':'')
        +'<span class="ffp-d">'+(p.days?'<b>'+p.days+'</b>Hari':'<b>&infin;</b>Permanent')+'</span>'
        +'<span><span class="ffp-p">'+rp(p.price)+'</span><br><span class="ffp-u">≈ $'+usd(p.price)+'</span></span></button>';
    });
    plansEl.innerHTML=h;
  })();
  function planById(id){return PLANS.filter(function(p){return p.id===id})[0]||null}
  plansEl.addEventListener("click",function(e){
    var b=e.target.closest(".ffp");if(!b)return;
    sel=b.getAttribute("data-p");
    Array.prototype.forEach.call(plansEl.children,function(c){c.setAttribute("aria-pressed",c===b)});
    var p=planById(sel);$("ffvQrisTx").textContent="Beli VIP "+p.label+" · "+rp(p.price);
  });
  function needPlan(){
    var p=planById(sel);
    if(!p){
      toast("Pilih salah satu paket dulu","err");
      plansEl.classList.remove("ffv-shake");void plansEl.offsetWidth;plansEl.classList.add("ffv-shake");
    }
    return p;
  }
  $("ffvQris").addEventListener("click",function(){
    var p=needPlan();if(!p)return;
    startQris(p);
  });

  /* =====================================================
     QRIS OTOMATIS (disalin dari tarz.html)
     API: /api/create-payment, /api/check-status (satu domain dengan tarz)
     ===================================================== */
  var PEND_KEY="tarz_vip_pending_order",QR_TTL=15*60*1000;
  var qScreen=$("vqScreen"),qPollT=null,qCdT=null,qExpires=null,qImg=null,qPlanId=null,qBusy=false,qCelebrated=false,qPaidFor=null,qNotified={};
const VQ_GEM='<svg viewBox="0 0 48 48"><path d="M12 8h24l8 11-20 22L4 19z" fill="#e3c06c" stroke="#fff3c9" stroke-opacity=".6" stroke-width="1.2" stroke-linejoin="round"/><path d="M4 19h40M12 8l6 11 6 22M36 8l-6 11-6 22M18 19l6-11 6 11" stroke="#2a1f00" stroke-opacity=".35" fill="none"/></svg>';
const VQ_COIN='<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#e6c36e" stroke="#fff3c9" stroke-opacity=".7" stroke-width="2"/><circle cx="24" cy="24" r="14" fill="none" stroke="#8a6d2b" stroke-width="2"/><path d="M24 15v18M19 20h8a3 3 0 0 1 0 6h-6a3 3 0 0 0 0 6h8" stroke="#8a6d2b" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
const VQ_CROWN='<svg viewBox="0 0 48 48" width="11" height="11"><path d="M6 16l9 8 9-14 9 14 9-8-4 22H10z" fill="#e6c36e"/></svg>';
const VQ_OBJ='<div class="vq-obj vq-o1">'+VQ_GEM+'</div><div class="vq-obj vq-o2">'+VQ_COIN+'</div><div class="vq-obj vq-o3">'+VQ_COIN+'</div><div class="vq-obj vq-o4">'+VQ_GEM+'</div><span class="vq-sp" style="left:20%;top:16%"></span><span class="vq-sp" style="left:80%;top:20%;animation-delay:-1s"></span><span class="vq-sp" style="left:12%;top:66%;animation-delay:-.6s"></span><span class="vq-sp" style="left:88%;top:62%;animation-delay:-1.8s"></span>';
const VQ_FRAME='<div class="vq-halo"></div><div class="vq-frame"></div><i class="vq-c c1"></i><i class="vq-c c2"></i><i class="vq-c c3"></i><i class="vq-c c4"></i>';
function vqSvg(p){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'; }
function vqEsc(t){ return String(t==null?'':t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }

function vqSkeleton(){
  const n=21, A=[], B=[]; let fx='';
  const fin=function(x,y){ for(const o of [[0,0],[14,0],[0,14]]){ const a=x-o[0], b=y-o[1]; if(a>=0&&a<7&&b>=0&&b<7) return (a==0||a==6||b==0||b==6||(a>1&&a<5&&b>1&&b<5))?2:1; } return 0; };
  for(let y=0;y<n;y++) for(let x=0;x<n;x++){
    const f=fin(x,y);
    if(f===2) fx+='<rect x="'+x+'" y="'+y+'" width="1" height="1" rx=".15"/>';
    else if(!f){ const r=Math.abs((Math.sin(x*12.9898+y*78.233)*43758.5453)%1); (r>.5?A:B).push('<rect x="'+(x+.1)+'" y="'+(y+.1)+'" width=".8" height=".8" rx=".15"/>'); }
  }
  return '<svg viewBox="0 0 21 21" fill="#f3d489"><g opacity=".9">'+fx+'</g><g class="a">'+A.join('')+'</g><g class="b">'+B.join('')+'</g></svg>';
}
function vqLoadingHTML(){
  const CK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
  const st=function(t){ return '<div class="vqls-st"><span class="vqls-ic"><span class="vqls-sp"></span><span class="vqls-ck">'+CK+'</span></span>'+t+'</div>'; };
  return '<div class="vq">'+VQ_OBJ+'<div class="vqls">'
   +'<div class="vqls-qrwrap">'+VQ_FRAME+'<div class="vqls-box">'+vqSkeleton()+'</div></div>'
   +'<div><div class="vqls-title">Menyiapkan <em>QRIS</em><span class="vqls-dots"><span></span><span></span><span></span></span></div><div class="vqls-sub">Mohon tunggu sebentar</div></div>'
   +'<div class="vqls-list">'+st('Membuat order VIP')+st('Menghubungkan pembayaran')+st('Menghasilkan kode QRIS')+'</div>'
   +'<div class="vqls-prog"><span></span></div></div></div>';
}
function vqPayHTML(data){
  const plan=planById(qPlanId);
  return '<div class="vq">'+VQ_OBJ
   +'<div class="vq-head"><span class="vq-chip">'+VQ_CROWN+'VIP '+vqEsc(plan?plan.label:'Membership')+'</span>'
   +'<h2 class="vq-title">Scan &amp; <em>Bayar</em> VIP</h2>'
   +(data.orderId?'<div class="vq-order">Order #'+vqEsc(data.orderId)+'</div>':'')+'</div>'
   +'<div class="vq-stage"><div class="vq-qrwrap">'+VQ_FRAME
   +'<div class="vq-qr" id="vqQr"><img src="'+vqEsc(data.qrImageUrl)+'" alt="QRIS VIP RYOOCRACK" decoding="async"><div class="vq-scan"></div>'
      +'<div class="vq-cover"><span>Kedaluwarsa</span><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></div></div></div></div>'
   +'<div class="vq-info" id="qrisTimerRow"><div class="vq-price"><small>Total bayar</small><b><i>Rp</i>'+Number(data.amount).toLocaleString('id-ID')+'</b></div>'
   +'<div class="vq-time"><small>Sisa waktu</small><b id="qrisTimerText">15:00</b></div><div class="vq-bar"><span id="vqBar"></span></div></div>'
   +'<div class="vq-status" id="qrisStatusCard"><span class="vq-pulse"></span><span id="vipPayStatus">Menunggu pembayaran...</span></div>'
   +'<div class="vq-steps">'
   +'<div class="vq-step">'+vqSvg('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>')+'Buka e-wallet<br>/ m-banking</div><span class="vq-arrow">&rsaquo;</span>'
   +'<div class="vq-step">'+vqSvg('<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"/>')+'Scan<br>QRIS</div><span class="vq-arrow">&rsaquo;</span>'
   +'<div class="vq-step">'+vqSvg('<path d="M20 6 9 17l-5-5"/>')+'Cek nominal<br>&amp; bayar</div></div>'
   +'<div class="vq-actions"><button type="button" class="vq-btn sec" data-q="cancel">'+vqSvg('<path d="M19 12H5m6-6-6 6 6 6"/>')+'Batal</button>'
   +'<button type="button" class="vq-btn pri" data-q="dl">'+vqSvg('<path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/>')+'Download QRIS</button></div></div>';
}

  function qShow(h){qScreen.innerHTML=h;qScreen.classList.add("on")}
  function qHide(){qScreen.classList.remove("on");qScreen.innerHTML=""}
  function qStop(){clearInterval(qPollT);clearInterval(qCdT)}
  function readPend(){try{return JSON.parse(localStorage.getItem(PEND_KEY)||"null")}catch(e){return null}}
  function dropPend(){try{localStorage.removeItem(PEND_KEY)}catch(e){}}
  function pendingPlan(){var p=readPend();return p&&p.plan&&planById(p.plan)?p.plan:qPlanId}

  function qSetStatus(state,title){
    var card=$("qrisStatusCard"),t=$("vipPayStatus");if(!card||!t)return;
    card.classList.remove("ok","err");
    if(state==="ok")card.classList.add("ok");else if(state==="error")card.classList.add("err");
    t.textContent=title;
    var qr=$("vqQr");if(qr){if(state==="ok")qr.classList.add("paid");else if(state==="error")qr.classList.add("exp")}
    if(state==="error"){var r=$("qrisTimerRow");if(r)r.classList.add("urgent")}
  }
  function qCountdown(){
    clearInterval(qCdT);
    function tick(){
      var left=qExpires-Date.now(),tx=$("qrisTimerText"),row=$("qrisTimerRow");
      if(!tx||!row){clearInterval(qCdT);return}
      if(left<=0){
        tx.textContent="00:00";row.classList.add("urgent");
        var b0=$("vqBar");if(b0)b0.style.transform="scaleX(0)";
        var q=$("vqQr");if(q)q.classList.add("exp");
        clearInterval(qCdT);return;
      }
      var s=Math.floor(left/1000);
      tx.textContent=pad(Math.floor(s/60))+":"+pad(s%60);
      var bar=$("vqBar");if(bar)bar.style.transform="scaleX("+Math.max(0,Math.min(1,left/QR_TTL)).toFixed(4)+")";
      if(s<=120)row.classList.add("urgent");
    }
    tick();qCdT=setInterval(tick,1000);
  }
  function renderQris(d){
    qImg=d.qrImageUrl;qExpires=Date.now()+QR_TTL;
    try{localStorage.setItem(PEND_KEY,JSON.stringify({orderId:d.orderId,expiresAt:qExpires,plan:qPlanId}))}catch(e){}
    qShow(vqPayHTML(d));qCountdown();
  }
  function dlQris(){
    if(!qImg)return;
    function save(href,revoke){
      var a=document.createElement("a");a.href=href;a.download="QRIS-VIP-RYOOCRACK.png";
      document.body.appendChild(a);a.click();a.remove();
      if(revoke)setTimeout(function(){URL.revokeObjectURL(href)},4000);
    }
    try{
      if(qImg.indexOf("data:")===0){save(qImg,false);return}
      fetch(qImg).then(function(r){return r.blob()}).then(function(b){save(URL.createObjectURL(b),true)}).catch(function(){});
    }catch(e){}
  }
  function cancelQris(){qStop();qImg=null;qExpires=null;qBusy=false;dropPend();qHide()}
  qScreen.addEventListener("click",function(e){
    var b=e.target.closest("[data-q]");if(!b)return;
    var a=b.getAttribute("data-q");
    if(a==="cancel")cancelQris();else if(a==="dl")dlQris();
  });

  /* Akses Order dari menu admin (config/whatsapp_akses di Firestore tarz): WhatsApp, QRIS, Telegram */
  var AKSES_URL="https://firestore.googleapis.com/v1/projects/tarz-80183/databases/(default)/documents/config/whatsapp_akses?key="+FB_KEY;
  var AKSES_DEF={wa:"Admin sedang off, silakan order via QRIS",qris:"QRIS sedang off, silahkan order via WhatsApp atau Telegram",telegram:"Telegram sedang off, silakan order via QRIS"};
  var akses={wa:{on:true,msg:""},qris:{on:true,msg:""},telegram:{on:true,msg:""}};
  function aksesFetch(){
    return fetch(AKSES_URL,{cache:"no-store"})
      .then(function(r){if(!r.ok)throw 0;return r.json()})
      .then(function(d){
        var f=(d&&d.fields)||{};
        function on(k){return f[k]&&"booleanValue" in f[k]?f[k].booleanValue:true}
        function ms(k){return(f[k]&&f[k].stringValue)||""}
        akses={wa:{on:on("enabled"),msg:ms("message")},qris:{on:on("qris_enabled"),msg:ms("qris_message")},telegram:{on:on("telegram_enabled"),msg:ms("telegram_message")}};
        aksesPaint();
        return akses;
      })
      .catch(function(){return akses});
  }
  function aksesPaint(){
    [["wa","ffvWa"],["qris","ffvQris"],["telegram","ffvTg"]].forEach(function(p){
      var b=$(p[1]);if(!b)return;
      var off=!akses[p[0]].on;
      b.classList.toggle("is-off",off);
      if(off)b.setAttribute("aria-disabled","true");else b.removeAttribute("aria-disabled");
    });
  }
  function aksesMsg(k){return(akses[k].msg||"").trim()||AKSES_DEF[k]}
  /* true bila channel boleh dipakai; kalau off tampilkan pesan dari admin */
  function aksesOk(k){
    aksesFetch();
    if(akses[k].on)return true;
    toast(aksesMsg(k),"err");return false;
  }
  function qrisSwitch(){
    return aksesFetch().then(function(a){return a.qris});
  }
  aksesFetch();
  setInterval(function(){var s=$("ffVipSheet");if(!document.hidden&&s&&s.classList.contains("show"))aksesFetch()},15000);
  function startQris(p){
    if(qBusy)return;
    var v=vip();
    if(v.on&&v.perm){toast("Kamu sudah VIP Permanent","ok");return}
    if(!acc.known){
      /* status login belum diketahui: tunggu sebentar lalu ulangi */
      toast("Memeriksa login…","ok");
      accInit().then(function(){return acc.knownP}).then(function(){startQris(p)}).catch(function(){toast("Gagal memuat login. Cek koneksi internet kamu.","err")});
      return;
    }
    if(!acc.user){
      needLogin(function(){startQris(p)});
      return;
    }
    qBusy=true;qPlanId=p.id;qCelebrated=false;qPaidFor=null;
    /* kalau status terakhir sudah off, langsung tolak tanpa menampilkan layar QRIS */
    if(!akses.qris.on){qBusy=false;toast(aksesMsg("qris"),"err");aksesFetch();return}
    qrisSwitch().then(function(c){
      if(!c.on){qBusy=false;toast(aksesMsg("qris"),"err");return}
      qShow(vqLoadingHTML());
      return fetch("/api/create-payment",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({plan:p.id})})
        .then(function(r){return r.json()})
        .then(function(d){
          if(!d||!d.ok)throw 0;
          qBusy=false;renderQris(d);poll(d.orderId,false);
        });
    }).catch(function(){qBusy=false;qHide();toast("Gagal menyiapkan QRIS. Coba lagi ya.","err")});
  }

  function toMs(v){if(typeof v==="number")return v;if(v&&typeof v.toMillis==="function")return v.toMillis();var t=new Date(v).getTime();return isNaN(t)?0:t}
  function applyPurchase(data,planId,orderId){
    /* satu order hanya diterapkan sekali (cegah dobel tambah saat dicek ulang) */
    var AK="tarz_vip_applied_orders",done=[];
    try{done=JSON.parse(localStorage.getItem(AK)||"[]")}catch(e){}
    if(orderId&&done.indexOf(orderId)>-1)return;
    if(orderId){done.push(orderId);try{localStorage.setItem(AK,JSON.stringify(done.slice(-20)))}catch(e){}}
    var pl=planById((data&&data.plan)||planId)||planById("permanent"),exp=null;
    var cur=vip();
    /* sudah VIP Permanent: jangan diturunkan jadi berjangka */
    if(cur.on&&cur.perm&&pl&&pl.days){return}
    /* VIP berjangka masih aktif: sisa masa aktif ditambahkan ke paket baru */
    var remain0=cur.on&&!cur.perm&&cur.exp?Math.max(0,cur.exp-Date.now()):0;
    if(data&&data.vipExpiry)exp=toMs(data.vipExpiry)+remain0;
    else if(pl&&pl.days)exp=Date.now()+pl.days*86400000+remain0;
    /* tandai belum tersinkron: tarz.html akan menyambungkannya ke akun Google saat login */
    try{localStorage.setItem("tarz_vip_unsynced","pending")}catch(e){}
    if(exp){try{localStorage.setItem("tarz_vip_paid_expiry",String(exp))}catch(e){}setVip(exp);saveVip(exp)}
    else{try{localStorage.removeItem("tarz_vip_paid_expiry")}catch(e){}setVip(null);saveVip()}
  }
  function notifyQris(id){
    if(id&&qNotified[id])return;if(id)qNotified[id]=1;
    try{fetch("/api/notify-vip",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:"qris",orderId:id||null,buyerName:null,buyerEmail:null})}).catch(function(){})}catch(e){}
  }
  function paid(data,orderId,planId,silent){
    if(qPaidFor===orderId)return;qPaidFor=orderId;
    qStop();dropPend();
    try{if(data.vipToken)localStorage.setItem("tarz_vip_token",data.vipToken)}catch(e){}
    applyPurchase(data,planId,orderId);
    notifyQris(orderId);
    if(typeof window.trackPurchase==="function")window.trackPurchase();
    if(qCelebrated)return;
    if(silent)celebrate();else{qSetStatus("ok","Pembayaran diterima!");setTimeout(celebrate,600)}
  }
  function poll(orderId,silent){
    clearInterval(qPollT);var el=0;
    qPollT=setInterval(function(){
      el+=3;
      if(el>900){qStop();if(!silent)qSetStatus("error","QRIS kedaluwarsa");checkPending();return}
      fetch("/api/check-status?orderId="+encodeURIComponent(orderId)).then(function(r){return r.json()}).then(function(d){
        if(d.status==="success")paid(d,orderId,pendingPlan(),silent);
        else if(d.status==="expired"||d.status==="failed"){
          qStop();dropPend();
          if(!silent)qSetStatus("error",d.status==="expired"?"Pembayaran kedaluwarsa":"Pembayaran gagal");
        }
      }).catch(function(){});
    },3000);
  }
  /* cek order yang masih menggantung (mis. user bayar di e-wallet lalu kembali ke halaman) */
  function checkPending(){
    var pend=readPend();if(!pend||!pend.orderId)return;
    var past=Date.now()>pend.expiresAt;
    fetch("/api/check-status?orderId="+encodeURIComponent(pend.orderId)).then(function(r){return r.json()}).then(function(d){
      if(d.status==="success")paid(d,pend.orderId,pend.plan||qPlanId,!$("qrisStatusCard"));
      else if(past||d.status==="expired"||d.status==="failed"){if(d.status!=="success"){clearInterval(qPollT);dropPend()}}
    }).catch(function(){});
  }
  (function resume(){
    var pend=readPend();if(!pend||!pend.orderId)return;
    if(Date.now()>pend.expiresAt){checkPending();return}
    poll(pend.orderId,true);
  })();
  document.addEventListener("visibilitychange",function(){if(!document.hidden)checkPending()});
  window.addEventListener("pageshow",checkPending);
  window.addEventListener("focus",checkPending);

  /* perayaan setelah bayar berhasil */
  var celOv=$("vipCelebrateOverlay");
  function confetti(){
    var w=$("vipCelebrateConfetti");if(!w)return;w.innerHTML="";
    var shades=["#fbe7a9","#f3d489","#d9b45c","#ffffff","#e4e4e4"];
    for(var i=0;i<22;i++){
      var c=document.createElement("div");c.className="vip-confetti-piece";
      c.style.left=(Math.random()*100)+"%";
      c.style.background=shades[Math.floor(Math.random()*shades.length)];
      c.style.opacity=(Math.random()*.5+.5).toFixed(2);
      c.style.setProperty("--drift",(Math.random()*160-80)+"px");
      c.style.setProperty("--spin",(Math.random()*720+360)+"deg");
      c.style.animationDuration=(Math.random()*1.6+2.2).toFixed(2)+"s";
      c.style.animationDelay=(Math.random()*.5).toFixed(2)+"s";
      c.style.borderRadius=Math.random()>.5?"1px":"50%";
      w.appendChild(c);
    }
  }
  function celebrate(){
    if(qCelebrated&&celOv.classList.contains("show"))return;
    qCelebrated=true;qImg=null;qHide();
    confetti();
    celOv.classList.add("show");celOv.setAttribute("aria-hidden","false");
  }
  $("vipCelebrateOk").addEventListener("click",function(){
    celOv.classList.remove("show");celOv.setAttribute("aria-hidden","true");
    var w=$("vipCelebrateConfetti");if(w)w.innerHTML="";
    qCelebrated=false;
    closeVip();
  });


  /* =====================================================
     LOGIN GOOGLE + SIMPAN VIP KE FIREBASE (disalin dari tarz.html)
     Project "tarz-80183": koleksi vip_users/{uid} = { is_vip, vip_expiry, vip_revoked, ... }
     ===================================================== */
  var ACC_CFG={apiKey:"AIzaSyDa3gpvxpcrly5dVMsdlMYUlKSLbvQ0P2k",authDomain:"ryoocrack.firebaseapp.com",projectId:"ryoocrack",storageBucket:"ryoocrack.firebasestorage.app",messagingSenderId:"851551920713",appId:"1:851551920713:web:bb798e7a1aab6661619598"};
  var CHAT_CFG={apiKey:"AIzaSyBlP9fhYoFFSwlQQ2zvrkcvUby_RTcS7j0",authDomain:"tarzx-46c69.firebaseapp.com",projectId:"tarzx-46c69",storageBucket:"tarzx-46c69.firebasestorage.app",messagingSenderId:"950021277549",appId:"1:950021277549:web:1d2a0056d8bff50d48fc64"};
  var acc={auth:null,db:null,user:null,unsub:null,ready:null,known:false,knownP:null,knownOk:null,busy:false,resyncTried:false};
  acc.knownP=new Promise(function(ok){acc.knownOk=ok});
  function namedApp(name,cfg){
    for(var i=0;i<firebase.apps.length;i++)if(firebase.apps[i].name===name)return firebase.apps[i];
    return firebase.initializeApp(cfg,name);
  }
  function accInit(){
    if(acc.ready)return acc.ready;
    acc.ready=window.__loadAuth().then(function(){
      var app=namedApp("tarzvip",ACC_CFG);
      acc.auth=app.auth();acc.db=app.firestore();
      acc.auth.onAuthStateChanged(onAuth);
    }).catch(function(e){acc.ready=null;throw e});
    return acc.ready;
  }
  function accName(u){return u.displayName||(u.email?u.email.split("@")[0]:"Akun")}
  var ICO_USER='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  var ICO_GO='<svg class="sa-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  /* kartu akun di sidebar: "Login" bila belum masuk, nama + Keluar bila sudah */
  /* label VIP di sidebar: sisa Hari/Jam, atau PERMANEN */
  function vipTag(){
    var v=vip();if(!v.on)return"Member";
    if(v.perm)return"VIP • Permanen";
    var r=remain(v.exp-Date.now());
    return"VIP • "+(r.d>0?r.d+"d"+(r.h?" "+r.h+"h":""):r.h>0?r.h+"h"+(r.m?" "+r.m+"m":""):Math.max(1,r.m)+"m");
  }
  setInterval(function(){var t=document.querySelector("#sideAcc small.vip");if(t)t.textContent=vipTag()},60000);
  function renderAcc(){
    var el=$("sideAcc");if(!el||!acc)return;
    var u=acc.user;
    if(u){
      var v=vip().on;
      var av=u.photoURL?'<span class="sa-av"><img src="'+esc(u.photoURL)+'" alt="" referrerpolicy="no-referrer"></span>':'<span class="sa-av">'+esc(accName(u).charAt(0).toUpperCase())+'</span>';
      el.innerHTML='<div class="sa-row">'+av+'<div class="sa-tx"><b>'+esc(accName(u))+'</b><small class="'+(v?"vip":"")+'">'+esc(vipTag())+'</small></div><button type="button" class="sa-out" data-sa="out"'+(acc.busy?" disabled":"")+'>Keluar</button></div>';
    }else{
      el.innerHTML='<button type="button" class="sa-row" data-sa="login"><span class="sa-av">'+ICO_USER+'</span><div class="sa-tx"><b>Login</b><small>Guest</small></div>'+ICO_GO+'</button>';
    }
    renderAuth();
  }
  $("sideAcc").addEventListener("click",function(e){
    var b=e.target.closest("[data-sa]");if(!b)return;
    if(b.getAttribute("data-sa")==="login"){
      var sc=$("sideClose");if(sc)sc.click();
      openLogin();
    }else signOutAcc();
  });

  function onAuth(user){
    acc.user=user;acc.known=true;acc.knownOk();renderAcc();
    if(acc.unsub){acc.unsub();acc.unsub=null}
    if(!user){setBan(false);return}
    try{localStorage.setItem("tarzvip_auth_hint","1")}catch(e){}
    recordAccount(user);
    acc.resyncTried=false;
    acc.unsub=acc.db.collection("vip_users").doc(user.uid).onSnapshot(function(doc){onVipDoc(user,doc.exists?doc.data():null)},function(){});
  }
  /* catat akun ke project kedua (daftar akun untuk admin), sama seperti di tarz */
  function recordAccount(user){
    var flag="tarz_akun_tercatat_"+user.uid;
    try{if(localStorage.getItem(flag)==="1")return}catch(e){}
    try{
      var db=namedApp("tarzChat",CHAT_CFG).firestore(),ref=db.collection("akun_terdaftar").doc(user.uid),ts=firebase.firestore.FieldValue.serverTimestamp();
      ref.get().then(function(s){return s.exists?ref.update({email:user.email||null,last_login:ts}):ref.set({email:user.email||null,created_at:ts,last_login:ts})})
        .then(function(){try{localStorage.setItem(flag,"1")}catch(e){}}).catch(function(){});
    }catch(e){}
  }
  function sameVip(exp){var v=vip();return v.on&&(exp?(!v.perm&&v.exp===exp):v.perm)}
  function clearLocal(force){
    try{localStorage.removeItem("tarz_vip");localStorage.removeItem("tarz_vip_expiry")}catch(e){}
    var keep=!force&&!!localStorage.getItem("tarz_vip_unsynced");
    if(!keep)try{localStorage.removeItem("tarz_vip_paid_expiry");localStorage.removeItem("tarz_vip_token");localStorage.removeItem("tarz_vip_unsynced")}catch(e){}
    refreshVip();
  }
  /* validasi token VIP berbayar ke server (/api/verify-vip), sama seperti di tarz.html */
  var vvAt=0;
  function verifyVipToken(){
    var token="";try{token=localStorage.getItem("tarz_vip_token")||""}catch(e){}
    if(!token)return;
    if(Date.now()-vvAt<600000)return;vvAt=Date.now();
    fetch("/api/verify-vip?token="+encodeURIComponent(token))
      .then(function(r){return r.json()})
      .then(function(d){
        if(!d)return;
        if(d.vip===true){
          try{localStorage.removeItem("tarz_vip_false_count")}catch(e){}
          /* jangan memendekkan masa aktif yang sudah diperpanjang */
          if(typeof d.expiresAt==="number"){
            try{var cur=Number(localStorage.getItem("tarz_vip_paid_expiry")||0);if(d.expiresAt>cur)localStorage.setItem("tarz_vip_paid_expiry",String(d.expiresAt))}catch(e){}
          }else if(d.expiresAt===null){try{localStorage.removeItem("tarz_vip_paid_expiry")}catch(e){}}
          return;
        }
        if(d.vip===false&&d.expired===true){
          /* token ini sudah habis; masa aktif tambahan hasil perpanjangan tetap dihitung dari tarz_vip_expiry */
          try{localStorage.removeItem("tarz_vip_token");localStorage.removeItem("tarz_vip_false_count");localStorage.removeItem("tarz_vip_paid_expiry")}catch(e){}
          refreshVip();return;
        }
        if(d.vip===false){
          var n=0;
          try{n=Number(localStorage.getItem("tarz_vip_false_count")||0)+1;localStorage.setItem("tarz_vip_false_count",String(n))}catch(e){}
          /* server membersihkan token sendiri setelah masa aktifnya habis, jadi "tidak ditemukan" tidak berarti dicabut:
             cukup buang token yang mati; VIP lokal tetap mengikuti masa aktif & data akun */
          if(n>=3){
            try{localStorage.removeItem("tarz_vip_token");localStorage.removeItem("tarz_vip_false_count");localStorage.removeItem("tarz_vip_paid_expiry")}catch(e){}
            refreshVip();
          }
        }
      })
      .catch(function(){});
  }
  setTimeout(verifyVipToken,2500);
  document.addEventListener("visibilitychange",function(){if(!document.hidden)verifyVipToken()});

  /* status VIP di akun berubah (juga dipantau live: dicabut/ditambah admin) */
  function onVipDoc(user,data){
    setBan(!!(data&&data.is_banned),user);
    var live=!!(data&&data.is_vip),exp=null;
    if(live&&data.vip_expiry){exp=toMs(data.vip_expiry);if(exp&&Date.now()>exp)live=false}
    if(live){
      if(!sameVip(exp||null))setVip(exp||null);
      try{localStorage.removeItem("tarz_vip_unsynced")}catch(e){}
    }else if(data&&data.vip_revoked===true){
      clearLocal(true);
    }else if(localStorage.getItem("tarz_vip_token")||localStorage.getItem("tarz_vip_unsynced")){
      /* ada VIP di perangkat yang belum masuk akun -> simpan sekarang */
      if(!acc.resyncTried){
        acc.resyncTried=true;
        var pe=Number(localStorage.getItem("tarz_vip_paid_expiry")||0);
        if(!(pe&&Date.now()>=pe)){
          var v=vip();
          saveVip(pe||(v.on&&!v.perm?v.exp:undefined));
        }
      }
    }else if(vip().on){
      clearLocal(false);
    }
    renderAcc();
  }

  /* =====================================================
     CEK AKUN BANNED (disalin dari tarz.html): vip_users/{uid}.is_banned
     Akun owner tidak pernah diblokir.
     ===================================================== */
  var OWNER_EMAILS=["tarz2642008@gmail.com","tarzx@ryoocrack.local","ryoo@ryoocrack.local"];
  function isOwner(u){var e=u&&u.email?String(u.email).trim().toLowerCase():"";return !!e&&OWNER_EMAILS.indexOf(e)>-1}
  function setBan(on,user){
    var show=!!on&&!isOwner(user),el=$("ffBan");
    if(show&&!el){
      el=document.createElement("div");el.id="ffBan";el.setAttribute("role","alertdialog");el.setAttribute("aria-modal","true");
      el.innerHTML='<div class="box"><div class="ic"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="4.9" y1="4.9" x2="19.1" y2="19.1"/></svg></div>'
        +'<h2>Akun Kamu Diblokir</h2><p>Akun ini telah diblokir oleh admin. Hubungi admin lewat WhatsApp kalau kamu merasa ini keliru.</p>'
        +'<div class="acts"><button type="button" id="ffBanOut">Keluar &amp; Ganti Akun</button>'
        +'<a href="https://wa.me/+'+WA_NUM+'?text='+encodeURIComponent("Halo admin, akun saya diblokir.")+'" target="_blank" rel="noopener noreferrer">Hubungi Admin</a></div></div>';
      document.body.appendChild(el);
      $("ffBanOut").addEventListener("click",function(){signOutAcc()});
    }
    if(el)el.style.display=show?"flex":"none";
    document.body.classList.toggle("ffban-lock",show);
  }

  /* simpan VIP ke akun Google (dengan 3x percobaan) */
  function saveVip(expMs){
    try{localStorage.setItem("tarz_vip_unsynced","pending")}catch(e){}
    var user=acc.user;
    if(!user||!acc.db)return Promise.resolve(false);
    try{localStorage.setItem("tarz_vip_unsynced",String(user.uid))}catch(e){}
    var ref=acc.db.collection("vip_users").doc(user.uid),tries=0;
    function go(){
      tries++;
      return ref.get().then(function(snap){
        var was=snap.exists&&!!snap.data().is_vip;
        var payload={is_vip:true,vip_revoked:false,vip_expiry:expMs?new Date(expMs).toISOString():null,email:user.email||null,updated_at:firebase.firestore.FieldValue.serverTimestamp()};
        if(!was)payload.vip_since=firebase.firestore.FieldValue.serverTimestamp();
        return ref.set(payload,{merge:true});
      }).then(function(){
        try{localStorage.removeItem("tarz_vip_unsynced")}catch(e){}
        renderAcc();return true;
      }).catch(function(){
        if(tries<3)return new Promise(function(r){setTimeout(r,1500*tries)}).then(go);
        return false;
      });
    }
    return go();
  }
  function signIn(then){
    if(acc.busy)return;
    if(!acc.auth){
      accInit().then(function(){signIn(then)}).catch(function(){toast("Gagal memuat login. Cek koneksi internet kamu.","err")});
      return;
    }
    acc.busy=true;renderAcc();
    var pr=new firebase.auth.GoogleAuthProvider();pr.setCustomParameters({prompt:"select_account"});
    acc.auth.signInWithPopup(pr).then(function(cred){
      if(cred&&cred.user)acc.user=cred.user;
      toast("Berhasil login","ok");
      acc.busy=false;renderAcc();
      if(then)then();
    }).catch(function(e){
      var c=e&&e.code;
      toast(c==="auth/popup-closed-by-user"||c==="auth/cancelled-popup-request"?"Login dibatalkan":c==="auth/popup-blocked"?"Popup diblokir browser. Izinkan popup lalu coba lagi":"Login Google gagal. Coba lagi","err");
      acc.busy=false;renderAcc();
    });
  }
  function signOutAcc(){
    if(!acc.auth||acc.busy)return;
    acc.auth.signOut().catch(function(){}).then(function(){
      acc.user=null;
      try{localStorage.removeItem("tarzvip_auth_hint")}catch(e){}
      clearLocal(false);renderAcc();
      toast("Berhasil keluar","ok");
    });
  }

  /* =====================================================
     LOGIN USERNAME & PASSWORD (disalin dari tarz.html)
     Akun dibuat sebagai {username}@ryoocrack.local di project "tarz-80183",
     dan dipetakan di koleksi usernames/{username} = { uid, email, created_at }
     ===================================================== */
  var auf={built:false,mode:"login",shown:false};
  var EYE_ON='<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z"/><circle cx="12" cy="12" r="3"/>';
  var EYE_OFF='<path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a18.6 18.6 0 0 1 4.22-5.06M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/>';
  function aUser(v){return String(v||"").toLowerCase().replace(/[^a-z0-9_.-]/g,"")}
  function auErr(msg){var e=$("ffvAuErr");if(!e)return;e.textContent=msg||"";e.classList.toggle("show",!!msg)}
  function auFriendly(err,reg){
    var c=err&&err.code;
    if(reg){
      if(c==="auth/email-already-in-use")return "Username sudah digunakan. Silakan login atau pilih username lain.";
      if(c==="auth/invalid-email")return "Username mengandung karakter yang tidak valid.";
      if(c==="auth/weak-password")return "Password terlalu lemah, minimal 6 karakter.";
    }else{
      if(c==="auth/invalid-credential"||c==="auth/wrong-password"||c==="auth/user-not-found")return "Username atau password salah.";
      if(c==="auth/invalid-email")return "Format email tidak valid.";
      if(c==="auth/user-disabled")return "Akun ini dinonaktifkan.";
    }
    if(c==="auth/too-many-requests")return "Terlalu banyak percobaan. Coba lagi sebentar.";
    if(c==="auth/network-request-failed")return "Koneksi bermasalah. Cek internet kamu lalu coba lagi.";
    if(!c)return "Gagal memuat login. Cek koneksi internet kamu.";
    return reg?"Pendaftaran gagal. Coba lagi.":"Login gagal. Coba lagi.";
  }
  function auMode(m){
    auf.mode=m;var reg=m==="reg";
    var u=$("ffvAuUser"),p=$("ffvAuPass");
    if(!u||!p)return;
    p.setAttribute("autocomplete",reg?"new-password":"current-password");
    u.placeholder=reg?"Buat username (min. 3 karakter)":"Username kamu";
    p.placeholder=reg?"Buat password (min. 6 karakter)":"Password";
    var lt=$("ffLoginT");if(lt)lt.innerHTML=reg?"Buat <em>akun</em> baru":"Masuk ke <em>RYOOCRACK</em>";
    $("ffvAuSwTx").textContent=reg?"Sudah punya akun?":"Belum punya akun?";
    $("ffvAuSw").textContent=reg?"Login":"Daftar";
    auErr("");renderAuth();
  }
  var GICO='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.47c-.28 1.5-1.13 2.77-2.4 3.62v3h3.88c2.27-2.09 3.57-5.17 3.57-8.81z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.92l-3.88-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.1C3.24 21.3 7.28 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.27A7.2 7.2 0 0 1 4.89 12c0-.79.14-1.55.38-2.27v-3.1H1.26A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.26 5.37l4.01-3.1z"/><path fill="#EA4335" d="M12 4.77c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0 7.28 0 3.24 2.7 1.26 6.63l4.01 3.1c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>';
  function buildAuth(){
    if(auf.built)return;
    var o=document.createElement("div");o.id="ffLogin";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Login");o.setAttribute("aria-hidden","true");
    o.innerHTML='<header class="top"><div class="head"><div class="mark"><b aria-hidden="true"><svg viewBox="0 0 326 285" fill="none" stroke="url(#lg5)" stroke-width="22" stroke-linejoin="miter" stroke-miterlimit="10"><defs><linearGradient id="lg5" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--acc)"/><stop offset="1" style="stop-color:var(--acc)"/></linearGradient></defs><path d="M136 106H30L80 20h175l42 58"/><path d="M190 106h110L163 246 78 148H44"/><path fill="url(#lg5)" stroke="none" d="M85 55h156v24H177v111l-14 15-14-15V79H85z"/></svg></b><span>Tarz <em>Store</em></span></div><div class="tools"><button type="button" class="icon" id="ffLoginX" aria-label="Tutup"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div></div></header>'
      +'<div class="fl-in"><div class="fl-hd"><h2 id="ffLoginT">Masuk ke <em>RYOOCRACK</em></h2><p>Login agar VIP tersimpan di akunmu dan bisa dipakai di perangkat lain.</p></div>'
      +'<div class="fl-card">'
      +'<button type="button" class="fl-g" id="ffLoginG">'+GICO+'<span id="ffLoginGTx">Lanjutkan dengan Google</span></button>'
      +'<div class="ffv-auth" id="ffvAuth"><div class="or"><span>atau pakai username</span></div>'
      +'<form id="ffvAuForm" novalidate>'
      +'<div class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><input id="ffvAuUser" type="text" placeholder="Username kamu" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40"></div>'
      +'<div class="pw fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V8a4 4 0 018 0v3"/></svg><input id="ffvAuPass" type="password" placeholder="Password" autocomplete="current-password" maxlength="64">'
      +'<button type="button" id="ffvAuEye" aria-label="Tampilkan password"><svg id="ffvAuEyeIc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+EYE_ON+'</svg></button></div>'
      +'<div class="err" id="ffvAuErr" role="alert"></div>'
      +'<button type="submit" class="go" id="ffvAuGo">Login</button>'
      +'<p class="sw"><span id="ffvAuSwTx">Belum punya akun?</span> <a href="#" id="ffvAuSw">Daftar</a></p>'
      +'</form></div></div></div>';
    document.body.appendChild(o);
    auf.built=true;
    $("ffLoginX").addEventListener("click",closeLogin);
    $("ffLoginG").addEventListener("click",function(){signIn()});
    $("ffvAuForm").addEventListener("submit",submitAu);
    $("ffvAuSw").addEventListener("click",function(e){e.preventDefault();auMode(auf.mode==="reg"?"login":"reg")});
    $("ffvAuEye").addEventListener("click",function(){
      var p=$("ffvAuPass"),show=p.type==="password";
      p.type=show?"text":"password";
      $("ffvAuEyeIc").innerHTML=show?EYE_OFF:EYE_ON;
    });
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&o.classList.contains("show"))closeLogin()});
  }
  var buyAfterLogin=null,LOGIN_MSG="Login agar VIP tersimpan di akunmu dan bisa dipakai di perangkat lain.";
  function needLogin(cb){
    buyAfterLogin=cb;
    toast("Login dulu untuk membeli VIP","err");
    openLogin("Kamu belum login. Login dulu untuk membeli VIP, setelah itu pembelian langsung dilanjutkan.");
  }
  /* pastikan status login sudah diketahui, lalu jalankan cb (sudah login) atau minta login */
  function buyGate(cb){
    if(!acc.known){
      toast("Memeriksa login…","ok");
      accInit().then(function(){return acc.knownP}).then(function(){buyGate(cb)}).catch(function(){toast("Gagal memuat login. Cek koneksi internet kamu.","err")});
      return;
    }
    if(!acc.user){needLogin(cb);return}
    cb();
  }
  function openLogin(msg){
    if(acc.user)return;
    buildAuth();
    var o=$("ffLogin");if(!o)return;
    var hp=o.querySelector(".fl-hd p");if(hp)hp.textContent=(typeof msg==="string"&&msg)?msg:LOGIN_MSG;
    auErr("");auMode("login");
    o.classList.add("show");o.setAttribute("aria-hidden","false");
    document.body.classList.add("fflogin-lock");
    accInit().catch(function(){});
    setTimeout(function(){var u=$("ffvAuUser");if(u)u.focus({preventScroll:true})},200);
  }
  function closeLogin(){
    var o=$("ffLogin");if(!o)return;
    if(o.contains(document.activeElement))document.activeElement.blur();
    o.classList.remove("show");o.setAttribute("aria-hidden","true");
    document.body.classList.remove("fflogin-lock");
    if(!acc.user)buyAfterLogin=null;
  }
  function renderAuth(){
    if(!auf||!auf.built)return;
    if(acc.user){
      closeLogin();
      if(buyAfterLogin){var f=buyAfterLogin;buyAfterLogin=null;setTimeout(f,300)}
    }
    var go=$("ffvAuGo");
    if(go){go.disabled=!!acc.busy;go.textContent=acc.busy?"Memproses…":(auf.mode==="reg"?"Daftar":"Login")}
    var g=$("ffLoginG");if(g)g.disabled=!!acc.busy;
  }
  function auLogin(raw,pw){
    var p;
    if(raw.indexOf("@")>-1)p=Promise.resolve(raw);
    else{
      var n=aUser(raw),email=n+"@ryoocrack.local";
      p=acc.db.collection("usernames").doc(n).get()
        .then(function(d){var x=d.exists?d.data():null;return x&&x.email?x.email:email})
        .catch(function(){return email});
    }
    return p.then(function(email){return acc.auth.signInWithEmailAndPassword(email,pw)})
      .then(function(){toast("Berhasil login","ok")});
  }
  function auRegister(raw,n,pw){
    var email=n+"@ryoocrack.local";
    return acc.auth.createUserWithEmailAndPassword(email,pw).then(function(cred){
      var u=cred&&cred.user;if(!u)return;
      var up=typeof u.updateProfile==="function"?u.updateProfile({displayName:raw}).catch(function(){}):Promise.resolve();
      return up.then(function(){
        return acc.db.collection("usernames").doc(n).set({uid:u.uid,email:email,created_at:firebase.firestore.FieldValue.serverTimestamp()}).catch(function(){});
      }).then(function(){acc.user=u;renderAcc()});
    }).then(function(){toast("Akun berhasil dibuat","ok")});
  }
  function submitAu(e){
    e.preventDefault();if(acc.busy)return;
    var raw=($("ffvAuUser").value||"").trim(),pw=$("ffvAuPass").value||"",reg=auf.mode==="reg",n=aUser(raw);
    auErr("");
    if(!raw||!pw){auErr("Username dan password wajib diisi.");return}
    if(reg){
      if(n==="ryoo" || n==="ryoocrack"){auErr("Username tersebut dicadangkan untuk akun owner.");return}
      if(pw.length<6){auErr("Password minimal 6 karakter.");return}
      if(n.length<3){auErr("Username minimal 3 karakter (huruf/angka).");return}
    }else if(raw.indexOf("@")<0&&!n){auErr("Username tidak valid.");return}
    acc.busy=true;renderAcc();
    (acc.auth?Promise.resolve():accInit())
      .then(function(){return reg?auRegister(raw,n,pw):auLogin(raw,pw)})
      .then(function(){var p=$("ffvAuPass");if(p)p.value=""})
      .catch(function(err){auErr(auFriendly(err,reg))})
      .then(function(){acc.busy=false;renderAcc()});
  }

  /* pasang login lebih awal bila sebelumnya sudah pernah login di perangkat ini */
  try{if(localStorage.getItem("tarzvip_auth_hint")==="1")setTimeout(function(){accInit().catch(function(){})},2500)}catch(e){}
  renderAcc();

  $("ffvWa").addEventListener("click",function(){
    if(!aksesOk("wa"))return;
    var p=planById(sel),u="https://wa.me/"+WA_NUM;
    if(p)u+="?text="+encodeURIComponent("Halo RYOOCRACK! Saya mau join VIP untuk akses semua cheat.\n\nPaket yang saya pilih: "+p.label+" ("+rp(p.price)+")\n\nMohon diproses ya, terima kasih");
    window.open(u,"_blank","noopener,noreferrer");
  });
  $("ffvTg").addEventListener("click",function(){if(!aksesOk("telegram"))return;window.open(TG_URL,"_blank","noopener,noreferrer")});
  $("ffvBn").addEventListener("click",function(){var p=needPlan();if(p)buyGate(function(){openBinance(p)})});

  function openBinance(p){
    var u=usd(p.price);
    $("ffBnBody").innerHTML=
      '<div class="ffbn-hero"><span class="ffbn-badge"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 9.2 4.8 12 7.6l2.8-2.8zM6.4 7.6 3.6 10.4l2.8 2.8 2.8-2.8zM17.6 7.6l-2.8 2.8 2.8 2.8 2.8-2.8zM12 13.2l-2.8 2.8L12 18.8l2.8-2.8zM12 10.4l-1.6 1.6 1.6 1.6 1.6-1.6z"/></svg>Binance Pay</span><h2>Bayar VIP via <em>USDT</em></h2><p>Transfer lewat Pay ID, lalu kirim bukti bayar ke kami.</p></div>'
      +'<div class="ffbn-amt"><div class="ffbn-amt-t"><span>Total bayar</span><i>VIP '+esc(p.label)+'</i></div><b>'+u+'<em>USDT</em></b><span class="ffbn-rp">≈ '+rp(p.price)+'</span></div>'
      +'<h3 class="ffv-h">Tujuan pembayaran</h3>'
      +'<div class="ffbn-id"><div class="ffbn-id-t"><small>Binance Pay ID</small><span>'+BINANCE_ID+'</span></div><button type="button" id="ffBnCopy" aria-label="Salin Pay ID">'+I.copy+'</button></div>'
      +'<h3 class="ffv-h">Cara bayar</h3>'
      +'<ol class="ffbn-steps"><li><span>Buka Binance lalu pilih <b>Pay</b> → <b>Send</b>.</span></li><li><span>Masukkan Pay ID di atas.</span></li><li><span>Kirim tepat <b>'+u+' USDT</b>.</span></li><li><span>Screenshot bukti bayar, kirim ke kami lewat WhatsApp atau Telegram.</span></li></ol>'
      +'<h3 class="ffv-h">Kirim bukti bayar</h3>'
      +'<div class="ffbn-acts"><button type="button" class="ffpb wa" id="ffBnWa"><span>WhatsApp</span></button><button type="button" class="ffpb tg" id="ffBnTg"><span>Telegram</span></button></div>';
    var msg="Halo RYOOCRACK! Saya sudah bayar VIP via Binance Pay.\n\nPaket: "+p.label+" ("+u+" USDT)\nBinance Pay ID tujuan: "+BINANCE_ID+"\n\nBerikut bukti pembayarannya. Mohon diproses ya, terima kasih";
    $("ffBnCopy").onclick=function(){copyText(BINANCE_ID,this)};
    $("ffBnWa").onclick=function(){window.open("https://wa.me/"+WA_NUM+"?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer")};
    $("ffBnTg").onclick=function(){window.open(TG_URL+"?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer")};
    sheetShow(bnSheet,bnScrim);
  }

  /* kode VIP (disalin dari tarz.html): vip_codes di project tarzx-46c69, wajib login */
  var keyIn=$("ffvKey"),keyBtn=$("ffvKeyBtn"),keyErr=$("ffvKeyErr");
  function keyFail(m){keyBtn.disabled=false;keyBtn.textContent="Aktifkan";keyErr.textContent=m;keyErr.classList.add("show")}
  function tms(v){return v&&typeof v.toMillis==="function"?v.toMillis():toMs(v)}
  function fmtDur(min){
    if(min==null)return "permanen";
    if(min%525600===0)return (min/525600)+" tahun";
    if(min%43200===0)return (min/43200)+" bulan";
    if(min%1440===0)return (min/1440)+" hari";
    if(min%60===0)return (min/60)+" jam";
    return min+" menit";
  }
  function codesDb(){
    var app=namedApp("codes",CHAT_CFG),a=app.auth();
    return (a.currentUser?Promise.resolve():a.signInAnonymously()).then(function(){return{db:app.firestore(),uid:a.currentUser.uid}});
  }
  function redeemCode(code){
    var user=acc.user;
    /* basis perpanjangan: sisa VIP akun (atau perangkat) ditambah durasi kode */
    var basep=acc.db.collection("vip_users").doc(user.uid).get().then(function(vs){
      var base=Date.now();
      if(vs.exists){
        var v=vs.data();
        if(v.is_vip&&!v.vip_revoked){
          if(!v.vip_expiry)throw{vc:"Kamu sudah VIP Permanen, kode tidak perlu dipakai."};
          var cur=tms(v.vip_expiry);if(cur>base)base=cur;
        }
      }
      return base;
    },function(){
      var base=Date.now();
      if(localStorage.getItem("tarz_vip")==="true")throw{vc:"Kamu sudah VIP Permanen, kode tidak perlu dipakai."};
      var loc=Number(localStorage.getItem("tarz_vip_expiry")||0);if(loc>base)base=loc;
      return base;
    });
    return basep.then(function(base){
      return codesDb().then(function(cc){
        var ref=cc.db.collection("vip_codes").doc(code);
        return cc.db.runTransaction(function(tx){
          return tx.get(ref).then(function(snap){
            if(!snap.exists)throw{vc:"Kode tidak ditemukan. Periksa lagi penulisannya."};
            var d=snap.data();
            if(d.status==="revoked")throw{vc:"Kode ini sudah dinonaktifkan."};
            if(d.status==="used")throw{vc:d.usedUid===user.uid?"Kode ini sudah kamu pakai sebelumnya.":"Kode ini sudah dipakai orang lain."};
            if(d.codeExpiresAt&&Date.now()>tms(d.codeExpiresAt))throw{vc:"Kode sudah kedaluwarsa."};
            tx.update(ref,{status:"used",usedBy:cc.uid,usedUid:user.uid,usedEmail:user.email||null,usedAt:firebase.firestore.FieldValue.serverTimestamp()});
            return{minutes:d.durationMinutes==null?null:Number(d.durationMinutes)};
          });
        });
      }).then(function(info){
        var perm=info.minutes==null,exp=perm?null:base+info.minutes*60000;
        if(perm){setVip(null);saveVip()}else{setVip(exp);saveVip(exp)}
        try{
          var em=user.email&&!/@RYOOCRACK\.local$/i.test(user.email)?user.email:null;
          fetch("/api/notify-vip",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:"code",code:code,durationLabel:fmtDur(info.minutes),expiryMs:exp,buyerName:accName(user),buyerEmail:em})}).catch(function(){});
        }catch(e){}
        return info;
      });
    });
  }
  function verifyKey(){
    var code=(keyIn.value||"").replace(/\s+/g,"").toUpperCase();
    keyErr.classList.remove("show");
    if(!code){keyFail("Kode tidak boleh kosong.");return}
    if(!/^[A-Z0-9-]{6,40}$/.test(code)){keyFail("Format kode tidak valid.");return}
    if(!acc.user||!acc.db){keyFail("Login dulu supaya VIP tersimpan di akunmu.");var scl=$("sideClose");if(scl)scl.click();openLogin();return}
    keyBtn.disabled=true;keyBtn.textContent="Memeriksa…";
    redeemCode(code).then(function(info){
      keyBtn.disabled=false;keyBtn.textContent="Aktifkan";keyIn.value="";
      celebrate();
      toast(info.minutes==null?"Welcome to VIP! Semua produk terbuka":"Kode aktif · semua produk terbuka "+fmtDur(info.minutes),"ok");
      if(cur&&sheet.classList.contains("show"))renderProduct();
    }).catch(function(e){
      var c=e&&e.code;
      if(e&&e.vc)keyFail(e.vc);
      else if(c==="permission-denied")keyFail("Akses ditolak server. Aturan Firestore belum cocok. Kode: permission-denied");
      else if(c==="unavailable"||c==="deadline-exceeded"||c==="auth/network-request-failed")keyFail("Tidak bisa terhubung ke server. Cek internet atau matikan adblock/VPN.");
      else keyFail("Terjadi kesalahan: "+(c||(e&&e.name)||"unknown"));
    });
  }
  keyBtn.addEventListener("click",verifyKey);
  keyIn.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();verifyKey()}});

  function stopCd(){if(cdT){clearInterval(cdT);cdT=null}}
  function tickCd(){
    var v=vip();
    if(!v.on||v.perm){stopCd();refreshVip();return}
    var r=remain(v.exp-Date.now());
    $("ffvD").textContent=pad(r.d);$("ffvH").textContent=pad(r.h);$("ffvM").textContent=pad(r.m);
  }
  function openVip(){
    keyErr.classList.remove("show");
    vipSheet.scrollTop=0;
    sheetShow(vipSheet,scrim);           /* animasi langsung jalan, tanpa kerja berat dulu */
    stopCd();
    /* kerja berat ditunda sampai animasi masuk selesai (~280ms) */
    setTimeout(function(){
      if(!vipSheet.classList.contains("show"))return;
      accInit().catch(function(){});
      refreshVip();
      if(vip().on&&!vip().perm){tickCd();cdT=setInterval(tickCd,1000)}
    },300);
  }
  window.__openVip=openVip;

  /* segarkan semua tampilan yang bergantung pada status VIP */
  function refreshVip(){
    var v=vip();
    var s=$("ffvSt");s.classList.toggle("show",v.on);
    if(v.on){
      $("ffvStTxt").textContent=v.perm?"Permanent · Tanpa batas waktu":"Berlaku sampai "+new Date(v.exp).toLocaleString("id-ID",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});
      $("ffvCd").style.display=v.perm?"none":"flex";
      if(!v.perm)tickCd();
    }
    renderAcc();
    var nowOn=!!v.on;
    if(loaded&&nowOn!==__lastVipOn){__lastVipOn=nowOn;render()}   /* tidak render ulang daftar kalau status sama */
    if(cur&&sheet.classList.contains("show"))renderProduct();
  }
  var __lastVipOn=null;


  /* dipanggil saat tab FREE FIRE dibuka */
  window.__ffStart=function(){load(false);refreshVip()};
  setInterval(function(){if(!document.hidden&&!tabPanel.hidden){var v=vip();if(v.on&&!v.perm)refreshVip()}},30000);
  /* tab terbuka lewat link #freefire */
  if(!tabPanel.hidden)window.__ffStart();
})();
