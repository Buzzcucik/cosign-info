(()=>{(()=>{const o=document.getElementById("aurora"),s=document.getElementById("sky"),e=o.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"}),x=matchMedia("(prefers-reduced-motion: reduce)");if(!e)return s.classList.add("flat");const h=(t,a)=>{const n=e.createShader(t);return e.shaderSource(n,a),e.compileShader(n),n},k=`precision highp float;uniform vec2 r;uniform float t;
float h1(float n){n=fract(n*.1031);n*=n+33.33;n*=n+n;return fract(n);}
float n1(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float fbm(float x){return n1(x)*.55+n1(x*2.1+17.)*.3+n1(x*4.3+41.)*.15;}
float h2(vec2 p){return h1(p.x*7.13+p.y*157.31);}
float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
float f2(vec2 p){return n2(p)*.5+n2(p*2.03+9.)*.27+n2(p*4.1+31.)*.15+n2(p*8.2+3.)*.08;}
`,m="o+=(h1(gl_FragCoord.x*1.7+gl_FragCoord.y*91.3)-.5)/220.;o=max(o,0.);gl_FragColor=vec4(o,max(o.r,max(o.g,o.b)));}",d={aurora:`// Jedna kurtyna: pofałdowany dolny brzeg, pionowe promienie zbiegające się ku górze, jasny rąbek i miętowa poświata pod nim.
vec3 curtain(vec2 q,float base,float seed,float tall,float amp,vec3 lo,vec3 mi,vec3 hi){
float x=q.x/150.+seed;
x+=.2*sin(x*1.9+t*.11)+.08*sin(x*4.7-t*.19)+.03*sin(x*11.+t*.31);
float e=base+(fbm(x*.9+t*.035)-.5)*amp*2.2+sin(x*2.4+t*.15)*amp*.35;
float up=(e-q.y)/tall;
float ux=q.x+(q.x-215.)*max(up,0.)*.24+sin(q.y*.012+t*.2+seed)*5.+seed*300.;
float a=n1(ux*.026+t*.14),b=n1(ux*.08-t*.28),c=n1(ux*.23+t*.5),d=n1(ux*.55-t*.4);
float h=.5+.68*a+.16*b;
float k=up/h;
float ray=(.26+a*a)*(.58+.62*b)*(.78+.3*c+.12*d);
float body=smoothstep(-.015,.055,k)*exp(-max(k,0.)*1.9)*(1.-smoothstep(.6,1.2,k));
float rim=exp(-pow((k-.05)*16.,2.));
float under=exp(-max(-k,0.)*9.)*(1.-smoothstep(-.02,.03,k));
float patch_=.3+.95*smoothstep(.2,.74,n1(x*.72-t*.04+seed));
vec3 col=mix(lo,mi,smoothstep(.04,.38,k));col=mix(col,hi,smoothstep(.36,.95,k));
return (col*body*ray*1.6+mix(lo,vec3(.85,1.,.95),.4)*rim*(.22+.62*b)*.52+lo*under*.1*(.4+a))*patch_;}
void main(){float s=min(r.x/430.,r.y/473.);vec2 q=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/s;q.y*=473./(r.y/s); // kurtyny rozciągają się na cały ekran
vec3 o=curtain(q,170.,2.7,170.,26.,vec3(.3,.86,1.),vec3(.12,.52,.98),vec3(.1,.28,.86))*.66;
o+=curtain(q,275.,.6,225.,34.,vec3(.3,1.,.88),vec3(.06,.74,.88),vec3(.1,.4,.96))*.85;
o+=curtain(q,390.,5.3,280.,36.,vec3(.46,1.,.66),vec3(.08,.88,.58),vec3(.06,.56,.86));
o+=vec3(.02,.24,.25)*exp(-pow((q.y-300.)/150.,2.))*(.45+.55*n1(q.x*.006+t*.05));
o=1.-exp(-o*1.25);
o*=1.-.75*smoothstep(400.,473.,q.y);
o+=(h1(gl_FragCoord.x*1.7+gl_FragCoord.y*91.3)-.5)/220.;o=max(o,0.);
gl_FragColor=vec4(o,max(o.r,max(o.g,o.b)));}`,ocean:`void main(){vec2 u=vec2(gl_FragCoord.x/r.x,1.-gl_FragCoord.y/r.y);float asp=r.y/r.x;vec3 o=mix(vec3(.05,.42,.55),vec3(.0,.07,.2),smoothstep(0.,1.,u.y))*.75;
float x=(u.x-.35)/(.55+u.y*1.1);float ray=pow(n1(x*7.+t*.16)*.65+n1(x*17.-t*.23)*.35,2.6);o+=vec3(.45,.95,.95)*ray*exp(-u.y*2.1)*1.25;
vec2 q=vec2(u.x,u.y*asp)*5.;float w=f2(q+vec2(t*.09,-t*.05)+f2(q*1.3-t*.07)*1.4);float line=pow(1.-abs(w*2.-1.),9.);o+=vec3(.3,.85,.85)*line*exp(-u.y*3.2)*.5;
for(int i=0;i<3;i++){float f=float(i);float base=.62+f*.13+(n1(u.x*2.2+f*9.+t*.05)-.5)*.12;o=mix(o,mix(vec3(.0,.17,.3),vec3(.0,.045,.12),f*.5),smoothstep(base,base+.012+f*.01,u.y)*.8);}${m}`,sunset:`void main(){vec2 u=vec2(gl_FragCoord.x/r.x,1.-gl_FragCoord.y/r.y);float asp=r.y/r.x;vec3 o=mix(vec3(.13,.1,.32),vec3(.72,.27,.36),smoothstep(0.,.5,u.y));o=mix(o,vec3(1.,.62,.32),smoothstep(.34,.68,u.y));
vec2 s=vec2(.64,.56);float d=length((u-s)*vec2(1.,asp));o+=vec3(1.,.6,.3)*exp(-d*3.4)*.55;o=mix(o,vec3(1.,.93,.74),smoothstep(.125,.118,d));
vec2 q=vec2(u.x*2.2+t*.012,u.y*asp*4.6);float c=f2(q+f2(q*1.7+t*.02)*.9),m=smoothstep(.5,.74,c)*(1.-smoothstep(.4,.62,u.y));o=mix(o,mix(vec3(.95,.5,.44),vec3(.38,.18,.38),smoothstep(.55,.8,c)),m*.75);
for(int i=0;i<4;i++){float f=float(i);float h=.62+f*.09-(fbm(u.x*(1.7+f*.8)+f*7.+3.)-.4)*(.2-f*.025);o=mix(o,mix(vec3(.6,.27,.38),vec3(.07,.05,.16),f/3.),smoothstep(h,h+.006,u.y));}o*=.82;${m}`,space:`void main(){vec2 u=vec2(gl_FragCoord.x/r.x,1.-gl_FragCoord.y/r.y);vec2 q=vec2(u.x,u.y*r.y/r.x)*1.5;vec2 w=vec2(f2(q+t*.013),f2(q+5.2-t*.011));float a=f2(q*1.2+w*2.1),b=f2(q*2.1-w*1.6+8.);
vec3 o=vec3(.015,.02,.06);float band=exp(-pow((u.y-.42-(u.x-.5)*.45+(w.x-.5)*.35)*3.1,2.));o+=mix(vec3(.12,.22,.75),vec3(.75,.25,.55),smoothstep(.35,.7,b))*smoothstep(.3,.8,a)*band*1.25;o+=vec3(1.,.72,.5)*pow(a,4.)*band*1.5;o*=1.-.6*smoothstep(.5,.75,b)*band;
vec2 g=floor(gl_FragCoord.xy/2.);float st=h2(g+.5);o+=vec3(.85,.92,1.)*smoothstep(.9965,1.,st)*(.55+.45*sin(t*1.4+st*900.));${m}`};let c,p,g;e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const u=t=>{const a=e.createProgram();return e.attachShader(a,h(e.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}")),e.attachShader(a,h(e.FRAGMENT_SHADER,k+d[t])),e.bindAttribLocation(a,0,"a"),e.linkProgram(a),e.getProgramParameter(a,e.LINK_STATUS)?(c&&e.deleteProgram(c),c=a,e.useProgram(c),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),p=e.getUniformLocation(c,"r"),g=e.getUniformLocation(c,"t"),!0):!1};if(!u("aurora"))return s.classList.add("flat");let y=0;const b=()=>!!document.querySelector(".chat"),C=()=>{b()&&(y=performance.now()+180)};for(const t of["scroll","touchmove","input"])addEventListener(t,C,{passive:!0,capture:!0});let w=!1,r=0,l=0,q=40,v=!0;const F=()=>{e.uniform1f(g,q),e.drawArrays(e.TRIANGLES,0,3)},f=()=>{const t=Math.min(.8,(b()?200:300)/o.clientWidth);o.width=Math.round(o.clientWidth*t),o.height=Math.round(o.clientHeight*t),e.viewport(0,0,o.width,o.height),e.uniform2f(p,o.width,o.height),F()},_=t=>{r=requestAnimationFrame(_);const a=t-l,n=document.body.dataset.screen==="read";if(!(a<(n?30:12))){if(t<y){l=t;return}n!==w&&(w=n,f()),q+=Math.min(a,50)/1e3,l=t,F()}},i=()=>{const t=v&&!/^(night|black|claude|code)$/.test(document.body.dataset.theme)&&!document.hidden&&!x.matches;s.classList.toggle("paused",!t),t&&!r?(l=performance.now(),r=requestAnimationFrame(_)):!t&&r&&(cancelAnimationFrame(r),r=0)};new ResizeObserver(f).observe(o),new IntersectionObserver(([t])=>{v=t.isIntersecting,i()}).observe(o),document.addEventListener("visibilitychange",i),x.addEventListener("change",i),o.addEventListener("webglcontextlost",()=>{cancelAnimationFrame(r),v=!1,r=0,s.classList.add("flat")});const A=()=>{const t=document.body.dataset.theme;d[t]&&!u(t)&&u("aurora"),o.classList.toggle("on",!!d[t]),f(),i()};addEventListener("theme",A),f(),i(),o.classList.add("on"),document.body.dataset.theme&&A()})();})();
