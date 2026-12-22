/* Culoarea site-ului: același fișier pentru pagina principală și pentru toate quiz-urile.
   Alegerea se salvează în browser (cheia "examen-culoare"). "verde" = culorile originale din fiecare pagină.
   Roșu = greșit, verde = corect și galben = marcat rămân la fel în orice temă.
   zi / noapte: fundal, suprafață, adâncit, text, text slab, linie, accent, text pe accent, accent deschis,
   culoare secundară, secundară deschisă, apoi 6 nuanțe pentru cardurile de pe pagina principală. */
const CULORI={
 verde:{nume:"Verde",proba:"#1a9484"},
 lime:{nume:"Verde deschis",proba:"#8fd552",
  zi:"#edf3ea #fdfefc #e0e9da #192114 #5f6858 #d0dac9 #3f7001 #ffffff #d3eac4 #066e80 #cae9f2 #4b8302 #8a7302 #027a42 #068569 #636a00 #08865e",
  noapte:"#10140c #192014 #13190f #e5eae1 #98a292 #2e3828 #9fd873 #0f1a07 #263916 #67c0d5 #00343e #a1d779 #eacd5b #69d18f #58e7bf #b3be4e #70edb8"},
 azuriu:{nume:"Azuriu",proba:"#3bbdd8",
  zi:"#e8f3f6 #fcfefe #d8e9ed #122125 #55686d #c6dadf #066e80 #ffffff #bdeaf6 #5658ab #dee1fb #02798d #048470 #0d6892 #4474ab #026b6d #3c7aac",
  noapte:"#0b1417 #122024 #0d191c #e0eaec #90a2a7 #24383d #6ac7dd #021a1f #033a44 #a2a8fe #292a49 #70c6db #7fd4c0 #72b4db #95c1f6 #5db9ba #94cbfa"},
 albastru:{nume:"Albastru",proba:"#368bf5",
  zi:"#ecf1f9 #fcfdff #dde6f2 #171f28 #5c6673 #cdd7e5 #0160c1 #ffffff #cfe3ff #724aab #e6def7 #1d67c0 #027f98 #4a4fb3 #7657bf #01628d #7062ca",
  noapte:"#0e131a #171e27 #121820 #e3e8ef #969fac #2b3542 #6aaafe #0c1625 #1f344e #bf9bfe #322745 #6caafc #05c5ea #8792ee #b39cfb #2aa3e1 #aea8fe"},
 indigo:{nume:"Indigo",proba:"#504bd1",
  zi:"#eff0f9 #fdfdff #e2e4f2 #1b1d29 #616473 #d2d5e5 #4943c1 #ffffff #dadfff #006c97 #cee7f7 #4947b9 #05699f #5e2ea1 #8337a4 #0044a8 #8042b2",
  noapte:"#11121a #1b1d27 #151620 #e6e7ef #9b9dac #313342 #949dfe #131425 #2c304f #5abdf2 #0b3245 #949dfe #59bafe #a784ec #d18ff1 #5e97f5 #cd99ff"},
 violet:{nume:"Violet",proba:"#a964eb",
  zi:"#f2eff8 #fefdff #e8e2f0 #201c27 #686170 #d9d2e2 #7d3ab7 #ffffff #e9dafc #345fb2 #d6e4fb #7b40b1 #3e61cf #86278b #a83283 #523caf #a93c95",
  noapte:"#141118 #201b25 #19151e #e9e6ee #a19baa #37313f #c896ff #191222 #392b49 #86b1ff #1e2d49 #c896fe #9db9fe #d580d7 #f98ed1 #9b91fb #f996e4"},
 roz:{nume:"Roz",proba:"#e24992",
  zi:"#f9edf1 #fffdfd #f1e0e6 #27191f #725f65 #e4d0d6 #b3216d #ffffff #ffd4e3 #724aab #e6def7 #bd3c7a #a454bf #b72c45 #cd472c #9f328b #cf4542",
  noapte:"#191013 #26191e #1f1318 #efe5e8 #ab999f #402e35 #ff8ebc #230f17 #4a2534 #bf9bfe #322745 #ff8dbc #e7a2ff #fb7f8a #fea28e #e280cc #ffaba3"},
 rosu:{nume:"Roșu",proba:"#d73438",
  zi:"#f8eeed #fffdfd #f0e1df #271a19 #71605e #e3d1cf #ba1d27 #ffffff #fed6d2 #6e519d #e6def7 #b52a2d #b73574 #993601 #a35301 #a11141 #b35102",
  noapte:"#191010 #261a19 #1e1413 #eee5e4 #ab9a98 #402f2e #f97770 #22100f #492826 #bd9ff2 #322745 #f57a73 #f782b3 #e47447 #f38e40 #e16880 #fd9152"},
 oranj:{nume:"Oranj",proba:"#fd8027",
  zi:"#f9eee9 #fffdfc #f1e2d9 #271b14 #726157 #e4d2c8 #9e4903 #ffffff #fed8c4 #1f689d #d0e6f9 #bc5805 #c54b56 #9b5f01 #986e00 #b44026 #9d6a02",
  noapte:"#19110c #261a14 #1f140f #efe6e1 #ab9a91 #403027 #fe9b60 #231107 #4b2915 #72b8f2 #133047 #fc9c64 #ffa4a7 #e3993f #e9b449 #f0866d #f7b754"},
 galben:{nume:"Galben",proba:"#f6cd3f",
  zi:"#f6f1e1 #fefdfb #ede5ce #241d07 #6d6449 #dfd6ba #815b04 #ffffff #f6e0a0 #1f6a96 #cfe7f8 #986b00 #b75c1d #7b6803 #797a01 #925601 #807701",
  noapte:"#171205 #231d08 #1c1705 #ece8da #a79e84 #3c3317 #efce67 #1d1500 #3f3102 #73baea #0f3146 #edcf6f #fed1aa #cbca6a #cae489 #ecb662 #dae889"},
 maro:{nume:"Maro",proba:"#845832",
  zi:"#f8efe8 #fffdfc #f0e2d8 #271b12 #706156 #e2d3c7 #744b27 #ffffff #fddabe #386a86 #cee7f7 #714c2c #804e46 #5f451a #6a592a #663b27 #735d30",
  noapte:"#18110b #251b12 #1e150e #eee6e0 #aa9b90 #3f3125 #cda586 #221205 #492b0f #85b9d8 #0b3245 #cba688 #dbaaa1 #b79d77 #c3b389 #bf9380 #cdb88f"},
 gri:{nume:"Gri",proba:"#81878e",
  zi:"#eff1f3 #fdfdfe #e2e6e9 #1c1e21 #616569 #d2d6da #484e54 #ffffff #dee2e5 #4d667f #dce4ed #484e54 #646a70 #33393e #565b61 #3e4349 #6f757b",
  noapte:"#111315 #1b1e20 #15171a #e6e8ea #9b9fa3 #313438 #b9bec4 #12161b #303337 #9ab4d0 #262f38 #b9bec4 #d9dfe4 #a0a5aa #c9ced4 #adb2b7 #e6ecf1"}
};
(()=>{
 const CHEIE="examen-culoare",R=":root:root:root",
  V=["--bg","--surface","--sunk","--ink","--mute","--line","--accent","--accent-ink","--accent-soft","--vein","--vein-soft","--c1","--c2","--c3","--c4","--c5","--c6"],
  vars=s=>s.split(" ").map((x,k)=>V[k]+":"+x).join(";");
 const citeste=()=>{try{const c=localStorage.getItem(CHEIE);return Object.hasOwn(CULORI,c)?c:"verde"}catch(e){return "verde"}};
 let ales=citeste();
 function aplica(c){ales=Object.hasOwn(CULORI,c)?c:"verde";
  let e=document.getElementById("culori-css");if(!e){e=document.createElement("style");e.id="culori-css";document.head.appendChild(e)}
  const p=CULORI[ales];
  e.textContent=p.zi?`${R}{${vars(p.zi)}}
@media (prefers-color-scheme:dark){${R}:not([data-theme="light"]){${vars(p.noapte)}}}
${R}[data-theme="dark"]{${vars(p.noapte)}}
${R} .dg0{stop-color:var(--accent-soft)}${R} .dg1{stop-color:color-mix(in srgb,var(--accent) 45%,var(--surface))}${R} .drop{stroke:var(--accent)}
${R} .mon{fill:color-mix(in srgb,var(--accent) 16%,#0c0f10)}${R} .ecg{stroke:color-mix(in srgb,var(--accent) 55%,#fff)}
${R} .plate .mon~text{fill:color-mix(in srgb,var(--accent) 30%,#c4cccc)}${R} .plate text.hr{fill:color-mix(in srgb,var(--accent) 55%,#fff)}`:"";
  const m=document.querySelector('meta[name="theme-color"]');
  if(m){if(!m.dataset.o)m.dataset.o=m.content;m.content=p.zi?getComputedStyle(document.documentElement).getPropertyValue("--bg").trim():m.dataset.o}}
 aplica(ales);
 window.culoareAleasa=()=>ales;
 window.alegeCuloare=c=>{aplica(c);try{localStorage.setItem(CHEIE,ales)}catch(e){}};
 /* dacă o schimbi în altă filă sau te întorci cu butonul înapoi */
 addEventListener("storage",e=>{if(e.key===CHEIE||e.key===null)aplica(citeste())});
 addEventListener("pageshow",()=>aplica(citeste()));
})();
