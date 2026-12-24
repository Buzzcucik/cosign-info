(()=>{(()=>{const t=document.getElementById("aurora"),i=document.getElementById("sky"),e=t.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"}),m=matchMedia("(prefers-reduced-motion: reduce)");if(!e)return i.classList.add("flat");const f=(a,s)=>{const d=e.createShader(a);return e.shaderSource(d,s),e.compileShader(d),d},o=e.createProgram();if(e.attachShader(o,f(e.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}")),e.attachShader(o,f(e.FRAGMENT_SHADER,`precision highp float;uniform vec2 r;uniform float t;
vec4 ribbon(vec2 q,float base,float amp,float len,float ph,float tall,float op,vec3 lo,vec3 mi,vec3 hi){
float a=q.x/len+ph;
float e=base+sin(a+t*.23)*amp+sin(a*2.3+1.+t*.17)*amp*.35;
float h=tall*(.72+.2*sin(a*3.1+2.+t*.31)+.14*sin(a*7.7-t*.43));
float k=(e-q.y)/h;
float ray=.72+.18*sin(a*4.3+t*.52)+.1*sin(a*11.-t*.8)+.06*sin(a*24.+t*1.1);
float b=smoothstep(-.07,.07,k)*pow(clamp(1.-k,0.,1.),1.35)*ray*op;
vec3 col=mix(lo,mi,smoothstep(.02,.3,k));col=mix(col,hi,smoothstep(.3,.75,k));
return vec4(col*b,b);}
void main(){float s=min(r.x/430.,r.y/473.);vec2 q=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/s;q.y-=r.y/s-473.;
vec4 o=ribbon(q,190.,26.,92.,2.2,190.,.62,vec3(.76,.65,1.),vec3(.5,.48,.94),vec3(1.,.56,.82));
vec4 n=ribbon(q,285.,32.,78.,.4,230.,.72,vec3(.5,.94,.88),vec3(.22,.73,.82),vec3(.65,.49,1.));o=n+o*(1.-n.a);
n=ribbon(q,385.,36.,104.,4.1,290.,.92,vec3(.62,1.,.84),vec3(.25,.86,.65),vec3(.44,.55,1.));o=n+o*(1.-n.a);
gl_FragColor=o*smoothstep(-90.,20.,q.y);}`)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return i.classList.add("flat");e.useProgram(o),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.bindAttribLocation(o,0,"a"),e.vertexAttribPointer(e.getAttribLocation(o,"a"),2,e.FLOAT,!1,0,0);const g=e.getUniformLocation(o,"r"),p=e.getUniformLocation(o,"t");let r=0,c=0,h=40,l=!0;const u=()=>{e.uniform1f(p,h),e.drawArrays(e.TRIANGLES,0,3)},v=()=>{const a=Math.min(.5,260/t.clientWidth);t.width=Math.round(t.clientWidth*a),t.height=Math.round(t.clientHeight*a),e.viewport(0,0,t.width,t.height),e.uniform2f(g,t.width,t.height),u()},b=a=>{r=requestAnimationFrame(b);const s=a-c;s<31||(h+=Math.min(s,60)/1e3,c=a,u())},n=()=>{const a=l&&!document.hidden&&!m.matches&&document.body.dataset.screen!=="read";i.classList.toggle("paused",!a),a&&!r?(c=performance.now(),r=requestAnimationFrame(b)):!a&&r&&(cancelAnimationFrame(r),r=0)};new ResizeObserver(v).observe(t),new IntersectionObserver(([a])=>{l=a.isIntersecting,n()}).observe(t),new MutationObserver(n).observe(document.body,{attributes:!0,attributeFilter:["data-screen"]}),document.addEventListener("visibilitychange",n),m.addEventListener("change",n),t.addEventListener("webglcontextlost",()=>{cancelAnimationFrame(r),l=!1,r=0,i.classList.add("flat")}),v(),n(),t.classList.add("on")})();})();
