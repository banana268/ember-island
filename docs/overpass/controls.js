(function(root){'use strict';
const movement=code=>code.startsWith('Arrow')||code.startsWith('Shift')||code.startsWith('Control');
// Preserve transitions that begin and end between render frames. Each pending
// snapshot is consumed once at a physics tick, in event order (minimum 1 tick).
class InputQueue{
 constructor(keys=new Set()){this.keys=keys;this.pending=[]}
 held(){const k=this.keys;return{gas:k.has('ArrowUp'),brake:k.has('ArrowDown'),left:k.has('ArrowLeft'),right:k.has('ArrowRight'),drift:k.has('ShiftLeft')||k.has('ShiftRight'),boost:k.has('ControlLeft')||k.has('ControlRight')}}
 capture(code){if(!movement(code))return;this.pending.push(this.held());if(this.pending.length>64)this.pending.splice(0,this.pending.length-64)}
 next(){return this.pending.length?this.pending.shift():this.held()}
 clear(){this.pending.length=0}
}
const api={InputQueue,movement};if(typeof module!=='undefined')module.exports=api;else root.OverpassControls=api;
})(typeof globalThis!=='undefined'?globalThis:this);
