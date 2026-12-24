(()=>{(()=>{const t=document.getElementById("aurora"),n=document.getElementById("sky"),e=t.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"}),m=matchMedia("(prefers-reduced-motion: reduce)");if(!e)return n.classList.add("flat");const d=(a,c)=>{const f=e.createShader(a);return e.shaderSource(f,c),e.compileShader(f),f},o=e.createProgram();if(e.attachShader(o,d(e.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}")),e.attachShader(o,d(e.FRAGMENT_SHADER,`precision highp float;uniform vec2 r;uniform float t;
float h1(float n){n=fract(n*.1031);n*=n+33.33;n*=n+n;return fract(n);}
float n1(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float fbm(float x){return n1(x)*.55+n1(x*2.1+17.)*.3+n1(x*4.3+41.)*.15;}
// Jedna kurtyna: pofałdowany dolny brzeg, pionowe promienie zbiegające się ku górze, jasny rąbek i różowa poświata pod nim.
vec3 curtain(vec2 q,float base,float seed,float tall,float amp,vec3 lo,vec3 mi,vec3 hi){
float x=q.x/150.+seed;
x+=.16*sin(x*2.3+t*.13)+.07*sin(x*5.1-t*.21);
float e=base+(fbm(x*.9+t*.035)-.5)*amp*2.+sin(x*2.7+t*.17)*amp*.22;
float up=(e-q.y)/tall;
float ux=q.x+(q.x-215.)*max(up,0.)*.22+seed*300.;
float a=n1(ux*.028+t*.16),b=n1(ux*.085-t*.33),c=n1(ux*.24+t*.6);
float h=.5+.62*a+.16*b;
float k=up/h;
float ray=(.3+.95*a*a)*(.62+.6*b)*(.8+.36*c);
float body=smoothstep(-.012,.05,k)*exp(-max(k,0.)*2.1)*(1.-smoothstep(.55,1.15,k));
float rim=exp(-pow((k-.05)*17.,2.));
float fringe=exp(-pow((k+.012)*34.,2.));
float patch_=.28+.95*smoothstep(.22,.72,n1(x*.75-t*.045+seed));
vec3 col=mix(lo,mi,smoothstep(.04,.36,k));col=mix(col,hi,smoothstep(.34,.85,k));
return (col*body*ray*1.55+mix(lo,vec3(1.),.35)*rim*(.25+.6*b)*.55+vec3(1.,.36,.66)*fringe*.22*(.4+a))*patch_;}
void main(){float s=min(r.x/430.,r.y/473.);vec2 q=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/s;q.y-=r.y/s-473.;
vec3 o=curtain(q,215.,2.7,190.,30.,vec3(.42,.72,1.),vec3(.5,.45,.98),vec3(.95,.42,.82))*.62;
o+=curtain(q,300.,.6,240.,38.,vec3(.36,.95,.86),vec3(.2,.72,.86),vec3(.62,.42,1.))*.8;
o+=curtain(q,395.,5.3,300.,42.,vec3(.5,1.,.72),vec3(.18,.86,.6),vec3(.42,.5,1.));
o+=vec3(.05,.3,.27)*exp(-pow((q.y-330.)/120.,2.))*(.5+.5*n1(q.x*.006+t*.05));
o=1.-exp(-o*1.25);
o*=smoothstep(-70.,40.,q.y)*(1.-smoothstep(425.,473.,q.y));
o+=(h1(gl_FragCoord.x*1.7+gl_FragCoord.y*91.3)-.5)/220.;o=max(o,0.);
gl_FragColor=vec4(o,max(o.r,max(o.g,o.b)));}`)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return n.classList.add("flat");e.useProgram(o),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.bindAttribLocation(o,0,"a"),e.vertexAttribPointer(e.getAttribLocation(o,"a"),2,e.FLOAT,!1,0,0);const g=e.getUniformLocation(o,"r"),v=e.getUniformLocation(o,"t");let r=0,s=0,h=40,l=!0;const u=()=>{e.uniform1f(v,h),e.drawArrays(e.TRIANGLES,0,3)},p=()=>{const a=Math.min(.8,340/t.clientWidth);t.width=Math.round(t.clientWidth*a),t.height=Math.round(t.clientHeight*a),e.viewport(0,0,t.width,t.height),e.uniform2f(g,t.width,t.height),u()},x=a=>{r=requestAnimationFrame(x);const c=a-s;c<12||(h+=Math.min(c,50)/1e3,s=a,u())},i=()=>{const a=l&&!document.hidden&&!m.matches;n.classList.toggle("paused",!a),a&&!r?(s=performance.now(),r=requestAnimationFrame(x)):!a&&r&&(cancelAnimationFrame(r),r=0)};new ResizeObserver(p).observe(t),new IntersectionObserver(([a])=>{l=a.isIntersecting,i()}).observe(t),document.addEventListener("visibilitychange",i),m.addEventListener("change",i),t.addEventListener("webglcontextlost",()=>{cancelAnimationFrame(r),l=!1,r=0,n.classList.add("flat")}),p(),i(),t.classList.add("on")})();})();
