(()=>{
 const box=document.querySelector('.object'),canvas=box.querySelector('canvas'),pause=document.querySelector('#pause')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let playing=!reduced.matches,visible=true,drag=null,t=0,x=0,y=0,last=0,frame
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true})
 if(!gl)return
 const material=new Image()
 material.src='metal.png'
 const geometry=new Promise((resolve,reject)=>{
  let worker=new Worker('form.js')
  worker.onmessage=e=>{resolve(e.data);worker.terminate()}
  worker.onerror=reject
 })
 Promise.all([geometry,material.decode()]).then(([mesh])=>{
 const program=gl.createProgram()
 function shader(type,src){
  let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(program,sh)
 }
 shader(gl.VERTEX_SHADER,`
 attribute vec3 position,normal,coord;
 varying vec3 n;
 varying float shadow;
 uniform vec3 angle;
 mat2 rotation(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 vec3 rotate(vec3 p){
  p.yz=rotation(angle.x)*p.yz;
  p.xz=rotation(-angle.y)*p.xz;
  p.xy=rotation(angle.z)*p.xy;
  return p;
 }
 void main(){
  vec3 p=rotate(position);
  gl_Position=vec4(p.xy/4.325,-p.z/5.,1.);
  n=rotate(normal);shadow=coord.z;
 }`)
 shader(gl.FRAGMENT_SHADER,`
 precision mediump float;
 varying vec3 n;
 varying float shadow;
 uniform sampler2D mat;
 void main(){
  vec3 normal=normalize(n);
  vec3 light=texture2D(mat,normal.xy*vec2(.4995,-.4995)+.5).rgb;
  gl_FragColor=vec4(light*shadow,1.);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('WebGL')
 gl.useProgram(program)
 for(const [name,data] of [['position',mesh.pos],['normal',mesh.norm],['coord',mesh.uv]]){
  const loc=gl.getAttribLocation(program,name)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW)
  gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,0,0)
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(mesh.idx),gl.STATIC_DRAW)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,material)
 gl.generateMipmap(gl.TEXTURE_2D)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 gl.enable(gl.DEPTH_TEST)
 const angle=gl.getUniformLocation(program,'angle')
 function draw(){
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniform3f(angle,-.37+x+.15*Math.sin(t*.55),-.13+y+.26*Math.sin(t*.42),.2+t*.095)
  gl.drawElements(gl.TRIANGLES,mesh.idx.length,gl.UNSIGNED_SHORT,0)
 }
 function resize(){
  const n=Math.min(1350,Math.round(canvas.clientWidth*Math.max(1.3,devicePixelRatio)))
  canvas.width=canvas.height=n;gl.viewport(0,0,n,n);draw()
 }
 function tick(now){
  if(now-last>=1000/42){
   t+=Math.min(.05,(now-last)/1000);last=now;draw()
  }
  frame=requestAnimationFrame(tick)
 }
 function refresh(){
  cancelAnimationFrame(frame)
  if(visible&&playing&&!document.hidden&&!drag&&!document.querySelector('dialog').open)frame=requestAnimationFrame(tick)
  document.documentElement.classList.toggle('paused',!playing)
  pause.title=playing?'Pausar animação':'Reproduzir animação'
  pause.setAttribute('aria-label',pause.title)
  pause.innerHTML=playing?'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>':'<svg><use href="#play"/></svg>'
 }
 const modal=document.querySelector('dialog')
 new MutationObserver(refresh).observe(modal,{attributes:true,attributeFilter:['open']})
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(box)
 new ResizeObserver(resize).observe(box)
 document.addEventListener('visibilitychange',refresh)
 reduced.addEventListener('change',()=>{playing=!reduced.matches;refresh()})
 pause.onclick=()=>{playing=!playing;refresh()}
 box.onpointerdown=e=>{drag=[e.clientX,e.clientY,x,y];box.setPointerCapture(e.pointerId);refresh()}
 box.onpointermove=e=>{if(drag){y=drag[3]+(e.clientX-drag[0])*.009;x=drag[2]+(e.clientY-drag[1])*.009;draw()}}
 box.onlostpointercapture=()=>{drag=null;refresh()}
 canvas.addEventListener('webglcontextlost',()=>{playing=false;refresh();box.classList.remove('ready');pause.hidden=true})
 resize();box.classList.add('ready');pause.hidden=false;refresh()
 }).catch(()=>{box.style.cursor='auto'})
})()
