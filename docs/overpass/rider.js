(function(root){'use strict';const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Articulated presentation, qualitatively checked against original-PC footage.
// Amplitudes and spring constants are authored, not measured Nexon values.
class RiderPose{
 constructor(){this.reset()}
 reset(){for(const k of['headLean','headTurn','headPitch','headBob','torsoLean','steering']){this[k]=0;this[k+'V']=0}this.lastSpeed=0;this.wasDrifting=false;this.lateral=0}
 spring(key,target,w,dt){const x=this[key]-target,v=this[key+'V'],c=v+w*x,e=Math.exp(-w*dt);this[key]=target+(x+c*dt)*e;this[key+'V']=(v-w*c*dt)*e}
 update(dt,k){dt=clamp(dt,0,.06);if(!dt)return;const speed=clamp(k.v/170,0,1),turn=clamp(k.yaw/1.8,-1,1),slip=clamp(k.slip/.55,-1,1),lateral=clamp(.5*turn+.5*slip+(k.drift?.2*k.driftSign:0),-1,1)*speed;this.lateral=lateral;
const accel=clamp((k.v-this.lastSpeed)/dt,-180,180);this.lastSpeed=k.v;
if(k.drift&&!this.wasDrifting&&k.v>40)this.headBobV-=.4;
this.spring('torsoLean',-lateral*.16,14,dt);this.spring('headLean',-lateral*.40,11,dt);this.spring('headTurn',-clamp(k.slip*.55,-.25,.25),14,dt);this.spring('headPitch',accel/1200,10,dt);this.spring('headBob',0,12,dt);this.spring('steering',-(k.steer||0)*(k.drift?.46:.34),20,dt);this.wasDrifting=!!k.drift;
return this}
}
const api={RiderPose};if(typeof module!=='undefined')module.exports=api;else root.OverpassRider=api;
})(typeof globalThis!=='undefined'?globalThis:this);
