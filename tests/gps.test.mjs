import {test} from "node:test";import assert from "node:assert/strict";
test("GPS starts only on action, ignores late fixes and stops when hidden",async()=>{
 const el=()=>({disabled:false,textContent:"",events:{},addEventListener(k,f){this.events[k]=f}});
 const els=Object.fromEntries(["start","stop","speed","state"].map(k=>[k,el()]));let calls=0,cleared=0,change,fix,error;
 Object.defineProperty(globalThis,"navigator",{configurable:true,value:{geolocation:{watchPosition(f,e){calls++;fix=f;error=e;return 7},clearWatch(id){assert.equal(id,7);cleared++}}}});
 globalThis.document={getElementById:id=>els[id],addEventListener(k,f){change=f},hidden:false};globalThis.window={addEventListener(){}};
 await import("../app.mjs");assert.equal(calls,0);
 els.start.events.click();assert.equal(calls,1);fix({coords:{speed:10,accuracy:5},timestamp:Date.now()});assert.equal(els.speed.textContent,"36");
 document.hidden=true;change();assert.equal(cleared,1);assert.equal(els.speed.textContent,"—");fix({coords:{speed:30,accuracy:5},timestamp:Date.now()});assert.equal(els.speed.textContent,"—");
 document.hidden=false;els.start.events.click();error();assert.equal(cleared,2);assert.equal(els.start.disabled,false);
});
