(function(root){'use strict';
// Hand-traced from the ORIGINAL PC Village_R01 overview, never the mobile or sequel map.
// Outline topology is referenced; width, metric scale, radii and elevations are estimates.
const anchors=[
 [180,105,0],[216,105,0],[229,107,0],[233,117,0],[233,137,0],
 [237,146,0],[247,148,0],[253,142,0],[255,128,0],[259,121,0],
 [267,120,0],[273,125,0],[275,146,0],[275,157,0],[283,163,0],
 [295,163,0],[301,168,4],[302,184,15],[298,200,24],[285,212,26],
 [264,216,26],[226,216,26],[188,216,26],[166,215,26],[153,207,24],
 [145,196,21],[142,180,15],[142,162,2],[141,156,0],
 [136,153,0],[130,153,0],[126,148,0],[126,141,0],[130,137,0],
 [136,137,0],[141,141,0],[145,147,0],[151,148,0],[157,143,0],
 [157,120,0],[157,108,0],[161,105,0]
];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function spline(a,b,c,d,t){const t2=t*t,t3=t2*t;return .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3)}
function createTrack(){const raw=[],scale=6.1;for(let k=0;k<anchors.length;k++)for(let j=0;j<24;j++){const p=[-1,0,1,2].map(i=>anchors[(k+i+anchors.length)%anchors.length]);raw.push({x:(spline(p[0][0],p[1][0],p[2][0],p[3][0],j/24)-180)*scale,z:(spline(p[0][1],p[1][1],p[2][1],p[3][1],j/24)-105)*scale,y:clamp(spline(p[0][2],p[1][2],p[2][2],p[3][2],j/24),0,26)})}
let length=0;for(let i=0;i<raw.length;i++){raw[i].s=length;const a=raw[i],b=raw[(i+1)%raw.length];a.len=Math.hypot(b.x-a.x,b.z-a.z);length+=a.len}const metric=3700/length;for(const p of raw){p.x*=metric;p.z*=metric;p.s*=metric;p.len*=metric}length=3700;
const points=raw.map((p,i)=>{const b=raw[(i+1)%raw.length],dx=b.x-p.x,dz=b.z-p.z,l=Math.hypot(dx,dz)||1;return{...p,tx:dx/l,tz:dz/l,nx:-dz/l,nz:dx/l,width:i>15*24&&i<28*24?31:34}});
function sample(s){s=((s%length)+length)%length;let lo=0,hi=points.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(points[m].s<=s)lo=m;else hi=m-1}const a=points[lo],b=points[(lo+1)%points.length],t=clamp((s-a.s)/a.len,0,1);return{...a,x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t,index:lo,s}}
function nearest(x,z,hint=0,global=false){let bd=Infinity,bi=0,bt=0,bx=0,bz=0;const n=points.length,range=global?n:75;for(let k=global?0:-range;k<(global?n:range+1);k++){const i=global?k:(hint+k+n)%n,a=points[i],b=points[(i+1)%n],dx=b.x-a.x,dz=b.z-a.z,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1),0,1),px=a.x+t*dx,pz=a.z+t*dz,d=(x-px)**2+(z-pz)**2;if(d<bd){bd=d;bi=i;bt=t;bx=px;bz=pz}}const a=points[bi],b=points[(bi+1)%n];return{...a,x:bx,y:a.y+(b.y-a.y)*bt,z:bz,index:bi,s:a.s+bt*a.len,offset:(x-bx)*a.nx+(z-bz)*a.nz,distance:Math.sqrt(bd)}}
const sectors=[{s:0,name:'출발 · 마을 직선'},{s:470,name:'연속 코너 · 숏풀'},{s:1100,name:'고가 진입'},{s:1550,name:'고가 직선 · 커팅'},{s:2470,name:'고가 출구'},{s:2860,name:'급경사 내리막'},{s:3160,name:'마지막 유턴'},{s:3500,name:'결승 직선'}];
return{points,length,sample,nearest,sectors,anchors,source:'Original PC Village_R01 overview + original PC driving footage',estimated:true};}
const api={createTrack};if(typeof module!=='undefined')module.exports=api;else root.OverpassTrack=api;
})(typeof globalThis!=='undefined'?globalThis:this);
