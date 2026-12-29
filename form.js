function sculpture(){
 const {sin:S,cos:C,PI}=Math, tau=2*PI
 const unit=a=>{let d=Math.hypot(...a);return a.map(t=>t/d)}
 const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a]
 const sub=(a,b)=>a.map((n,j)=>n-b[j])
 const center=t=>[S(t)+1.96*S(2*t),C(t)-1.96*C(2*t),-1.22*S(3*t)]
 function point(t,s){
  const v=center(t),a=unit(sub(center(t+.0001),center(t-.0001))),b=unit(cross(a,[0,0,1])),c=cross(a,b)
  let twist=t*1.5+.6*S(t*3)+.4
  let r=.78+.09*S(3*t-.2)+.037*C(4*s)+.04*S(3*s+4.5*t)
  let u=r*C(s)*1.2,w=r*S(s)*.77
  return v.map((n,k)=>n+b[k]*(u*C(twist)-w*S(twist))+c[k]*(u*S(twist)+w*C(twist)))
 }
 const pos=[],norm=[],uv=[],idx=[]
 const L=360,W=120
 for(let i=0;i<=L;i++)for(let j=0;j<=W;j++){
  const t=tau*i/L,s=tau*j/W,d=.0001,p=point(t,s)
  const n=unit(cross(sub(point(t,s+d),point(t,s-d)),sub(point(t+d,s),point(t-d,s))))
  let occlusion=0
  for(let h=0;h<48;h++){
   const q=sub(center(h*tau/48),p),l=Math.hypot(...q)
   occlusion+=Math.max(0,q[0]*n[0]+q[1]*n[1]+q[2]*n[2])/(l*l*l)
  }
  pos.push(...p);norm.push(...n);uv.push(t,s,Math.max(.16,1-occlusion*.26))
  let m=i*(W+1)+j
  if(i<L&&j<W)idx.push(m,m+1,m+W+1,m+W+1,m+1,m+W+2)
 }
 return {pos,norm,uv,idx}
}
if(typeof module!=='undefined')module.exports=sculpture;


if(typeof self!=='undefined' && typeof document==='undefined')self.postMessage(sculpture());
