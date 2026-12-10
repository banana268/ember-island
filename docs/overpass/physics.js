(function(root){'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ang=a=>Math.atan2(Math.sin(a),Math.cos(a)),mix=(a,b,t)=>a+(b-a)*t;
// Authored approximation, NOT extracted Nexon constants. Units: m, s, rad, km/h.
const DEFAULT={base:221,boost:285,accel:100,boostAccel:190,gripYaw:.62,driftYaw:1.35,deepYaw:2.5,gripAlign:11,driftAlign:3.1,exitPower:32,gaugeRate:1.85,boostSeconds:3.05,sensitivity:1,driftScale:1,gaugeScale:1};
class Kart{
 constructor(track,config={}){this.track=track;this.c={...DEFAULT,...config};this.practice=false;this.reset()}
 reset(s=0){const p=this.track.sample(s);this.x=p.x;this.z=p.z;this.y=p.y;this.heading=Math.atan2(p.tz,p.tx);this.velAngle=this.heading;this.v=0;this.yaw=0;this.slip=0;this.steer=0;this.drift=false;this.driftSign=0;this.age=0;this.hold=0;this.steerHold=0;this.rearm=0;this.carry=0;this.roll=0;this.gauge=0;this.slots=0;this.boost=0;this.instant=0;this.windows=[];this.previous={};this.road=p;this.elapsed=0;this.lap=1;this.nextGate=1;this.lastS=s;this.total=0;this.finished=false;this.crash=0;this.collisions=0;this.qRate=0;this.exit=0;this.message='';this.messageTime=0;this.tech='그립';this.lastDrift=-10;this.gained=0;this.instantCount=0;this.samples=[];this.countdown=0;this.startReady=false}
 say(t){this.message=t;this.messageTime=1.1}
 recover(){const p=this.track.sample(Math.max(0,this.road.s-5));this.x=p.x;this.z=p.z;this.y=p.y;this.heading=this.velAngle=Math.atan2(p.tz,p.tx);this.v=0;this.yaw=this.slip=0;this.drift=false;this.boost=this.instant=0;this.windows=[];this.previous={};this.crash=0;this.road=p;this.say('도로 중앙으로 복귀')}
 finishDrift(){if(!this.drift)return;if(this.age>.085&&this.v>45){this.windows.push({t:.5});if(this.windows.length>2)this.windows.shift()}this.drift=false;this.carry=Math.max(this.carry,.75);this.lastDrift=this.elapsed;this.steerHold=0}
 update(dt,input={}){dt=clamp(dt,0,1/60);const p=this.previous,c=this.c;this.messageTime=Math.max(0,this.messageTime-dt);if(this.finished){this.v=Math.max(0,this.v-dt*60);return}this.elapsed+=dt;this.crash=Math.max(0,this.crash-dt);this.rearm=Math.max(0,this.rearm-dt);this.carry=Math.max(0,this.carry-dt);this.instant=Math.max(0,this.instant-dt);this.boost=Math.max(0,this.boost-dt);this.windows=this.windows.map(w=>({t:w.t-dt})).filter(w=>w.t>0);
const left=!!input.left,right=!!input.right,both=left&&right,steer=(right?1:0)-(left?1:0),gas=!!input.gas,brake=!!input.brake,shift=!!input.drift,shiftEdge=shift&&(!p.drift||((left||right)&&!(p.left||p.right))),gasEdge=gas&&!p.gas,boostEdge=!!input.boost&&!p.boost;
if(boostEdge&&(this.slots>0||this.practice)){if(!this.practice)this.slots--;this.boost=c.boostSeconds;this.say('부스터')}
if(gasEdge&&this.windows.length&&this.crash===0){this.windows.shift();this.instant=.36;this.instantCount++;this.say('순간부스터')}
const counter=this.drift&&(both||steer===-this.driftSign);let event=shiftEdge&&steer!==0&&this.v>38&&this.rearm<=0;
if(event){if(counter){this.tech='커팅';this.say('커팅 · 반대 드리프트');this.velAngle=ang(this.velAngle);this.yaw*=.35;this.hold=0;this.rearm=.17}else{const repeated=this.drift;this.drift=true;this.driftSign=steer;this.hold=0;this.age=repeated?this.age:0;this.heading=ang(this.heading+steer*(repeated?.045:.09));this.yaw=steer*c.driftYaw;this.rearm=.17;this.tech=repeated?'투드립':this.elapsed-this.lastDrift<.55?'연속 드리프트':'드리프트';if(repeated)this.say('추가 드리프트');}}
if(this.drift){this.age+=dt;this.hold=shift?this.hold+dt:Math.max(0,this.hold-dt*2);this.steerHold=steer===this.driftSign?this.steerHold+dt:Math.max(0,this.steerHold-dt*3)}
let targetYaw,align;
if(this.drift){if(both){this.yaw*=.3;targetYaw=-this.driftSign*1.6;align=1.8;this.tech='뉴커팅'}else if(counter){targetYaw=-this.driftSign*(shift?1.6:1.0);align=2.6;this.tech=shift?'커팅':'반대키'}else{targetYaw=this.driftSign*(steer===this.driftSign?(shift?Math.min(c.deepYaw,c.driftYaw+this.hold*1.15):.78+Math.min(.65,this.steerHold*.48)):.12);align=shift?c.driftAlign:4.0}targetYaw*=c.driftScale*c.sensitivity;}
else{targetYaw=steer*c.gripYaw*c.sensitivity*(.35+.65*clamp(this.v/90,0,1));align=c.gripAlign;}
targetYaw*=clamp(this.v/42,0,1);this.yaw=mix(this.yaw,targetYaw,1-Math.exp(-dt*13));this.heading=ang(this.heading+this.yaw*dt);const oldSlip=ang(this.heading-this.velAngle);this.velAngle=ang(this.velAngle+oldSlip*(1-Math.exp(-align*dt)));this.slip=ang(this.heading-this.velAngle);const abs=Math.abs(this.slip),was=this.drift;
if(this.drift&&this.age>.11&&((counter&&this.slip*this.driftSign<.038)||(!shift&&steer===0&&abs<.024)||this.v<30)){this.finishDrift()}
this.exit=this.drift&&!shift&&!counter?clamp((abs-.035)/.05,0,1)*clamp((.29-abs)/.09,0,1):0;
const max=c.base+(this.boost>0?c.boost-c.base:0)+(this.instant>0?27:0)+(this.exit>0?this.exit*18:0),motor=this.boost>0?c.boostAccel:c.accel;
let a=gas?motor*Math.max(-.45,1-(this.v/max)**2):-15; if(this.instant>0&&gas)a+=80;if(this.exit>0&&gas)a+=c.exitPower*this.exit;
const scrub=was?(3.5+abs*32+Math.max(0,this.hold-.09)*14):Math.abs(steer)*this.v*.012;
a-=scrub; if(brake)a-=this.v>3?100:0;const priorRoad=this.road;a-=((this.track.sample(priorRoad.s+3).y-priorRoad.y)/3)*27;
this.v=clamp(this.v+a*dt,0,c.boost+36);if(brake&&this.v<3&&gas===false)this.v=0;
this.x+=Math.cos(this.velAngle)*this.v/3.6*dt;this.z+=Math.sin(this.velAngle)*this.v/3.6*dt;
let road=this.track.nearest(this.x,this.z,priorRoad.index);const wall=road.width/2-1.12;if(Math.abs(road.offset)>wall){const sign=Math.sign(road.offset),vn=Math.cos(this.velAngle)*road.nx+Math.sin(this.velAngle)*road.nz;this.x=road.x+road.nx*sign*wall;this.z=road.z+road.nz*sign*wall;if(vn*sign>0){const fx=Math.cos(this.velAngle)-road.nx*vn,fz=Math.sin(this.velAngle)-road.nz*vn;this.velAngle=Math.atan2(fz,fx);this.heading=ang(this.heading+ang(this.velAngle-this.heading)*.32);this.yaw*=.4;this.v*=Math.abs(vn)>.28?.46:.90;if(this.crash===0){this.collisions++;this.say('벽 충돌')}this.crash=.22;this.boost=Math.min(this.boost,.3);this.finishDrift();this.windows=[]}}
this.road=road;this.y=road.y;
this.qRate=0;if(was&&this.v>55&&this.crash===0&&abs>.022){const thin=clamp(abs/.14,0,1),energy=1+Math.min(.5,this.carry*.65)+this.exit*.55,decay=1/(1+Math.max(0,this.age-.6)*.7);this.qRate=c.gaugeRate*c.gaugeScale*(this.v/250)*thin*energy*decay;this.gauge+=this.qRate*dt;if(this.gauge>=1){if(this.slots<2){this.gauge-=1;this.slots++;this.gained++;this.say('부스터 획득')}else this.gauge=1}}
this.roll=mix(this.roll,-this.yaw*clamp(this.v/250,0,1)*.12,1-Math.exp(-dt*8));
if(this.exit>.5){this.tech='끌기 · 톡톡이'}else if(!this.drift&&this.windows.length)this.tech='순간부스터 준비';else if(!this.drift)this.tech='그립';
const ds=road.s-this.lastS,wrapped=ds < -this.track.length*.75;const advance=wrapped?ds+this.track.length:ds;if(Math.abs(advance)<15)this.total+=advance;
if(road.s>=this.nextGate*this.track.length/12&&road.s<(this.nextGate+1)*this.track.length/12+15&&advance>0)this.nextGate++;
if(wrapped&&this.nextGate>=12&&advance>0){this.nextGate=1;this.lap++;if(this.lap>2){this.finished=true;this.say('FINISH')}}this.lastS=road.s;this.previous={left,right,gas,brake,drift:shift,boost:!!input.boost};this.steer=steer;}
}
const api={Kart,DEFAULT,clamp,ang};if(typeof module!=='undefined')module.exports=api;else root.OverpassPhysics=api;
})(typeof globalThis!=='undefined'?globalThis:this);
