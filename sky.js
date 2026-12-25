(()=>{(()=>{const a=document.getElementById("aurora"),i=document.getElementById("sky"),e=a.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"}),m=matchMedia("(prefers-reduced-motion: reduce)");if(!e)return i.classList.add("flat");const u=(t,l)=>{const n=e.createShader(t);return e.shaderSource(n,l),e.compileShader(n),n},o=e.createProgram();if(e.attachShader(o,u(e.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}")),e.attachShader(o,u(e.FRAGMENT_SHADER,`precision highp float;uniform vec2 r;uniform float t;
float h1(float n){n=fract(n*.1031);n*=n+33.33;n*=n+n;return fract(n);}
float n1(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float fbm(float x){return n1(x)*.55+n1(x*2.1+17.)*.3+n1(x*4.3+41.)*.15;}
// Jedna kurtyna: pofałdowany dolny brzeg, pionowe promienie zbiegające się ku górze, jasny rąbek i miętowa poświata pod nim.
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
gl_FragColor=vec4(o,max(o.r,max(o.g,o.b)));}`)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return i.classList.add("flat");e.useProgram(o),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.bindAttribLocation(o,0,"a"),e.vertexAttribPointer(e.getAttribLocation(o,"a"),2,e.FLOAT,!1,0,0);const b=e.getUniformLocation(o,"r"),A=e.getUniformLocation(o,"t");let h=0;const p=()=>!!document.querySelector(".chat"),w=()=>{p()&&(h=performance.now()+180)};for(const t of["scroll","touchmove","input"])addEventListener(t,w,{passive:!0,capture:!0});let x=!1,r=0,s=0,g=40,d=!0;const v=()=>{e.uniform1f(A,g),e.drawArrays(e.TRIANGLES,0,3)},f=()=>{const t=Math.min(.8,(p()?200:300)/a.clientWidth);a.width=Math.round(a.clientWidth*t),a.height=Math.round(a.clientHeight*t),e.viewport(0,0,a.width,a.height),e.uniform2f(b,a.width,a.height),v()},y=t=>{r=requestAnimationFrame(y);const l=t-s,n=document.body.dataset.screen==="read";if(!(l<(n?30:12))){if(t<h){s=t;return}n!==x&&(x=n,f()),g+=Math.min(l,50)/1e3,s=t,v()}},c=()=>{const t=d&&!document.hidden&&!m.matches;i.classList.toggle("paused",!t),t&&!r?(s=performance.now(),r=requestAnimationFrame(y)):!t&&r&&(cancelAnimationFrame(r),r=0)};new ResizeObserver(f).observe(a),new IntersectionObserver(([t])=>{d=t.isIntersecting,c()}).observe(a),document.addEventListener("visibilitychange",c),m.addEventListener("change",c),a.addEventListener("webglcontextlost",()=>{cancelAnimationFrame(r),d=!1,r=0,i.classList.add("flat")}),f(),c(),a.classList.add("on")})();})();
