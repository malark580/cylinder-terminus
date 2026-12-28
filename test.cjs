const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const item = require('./repotweaks.json').tweaks[0];
assert.equal(new URL(item.scriptURL).protocol,'https:');
const script = fs.readFileSync(new URL(item.scriptURL).pathname.split('/').pop(),'utf8');
for (const mode of [1,2,3,4,5,0]) {
    let tick, stopped=false, x=100, dragging=1, window=1, effects=[];
    const scroll={window:1}, pages=[{center:200,layer:{}},{center:600,layer:{}}];
    const root={scrollView:scroll};
    const ctrl={sharedInstance:{iconManager:{rootFolderController:{rootFolderView:root}}}};
    function msg(o,s,a,b) {
        switch(s) {
            case 'window':return window;
            case 'isDragging':return dragging;
            case 'isDecelerating':return 0;
            case 'subviews':return mode ? pages : [];
            case 'count':return o.length;
            case 'objectAtIndex:':return o[a];
            case 'isKindOfClass:':return 1;
            case 'valueForKey:':return a==='bounds'?'NSRect: {{'+x+', 0}, {400, 800}}':'NSPoint: {'+o.center+', 400}';
            case 'description': case 'retain':return o;
            case 'componentsSeparatedByString:':return o.split(a);
            case 'lastObject':return o.at(-1);
            case 'intValue':return parseInt(o);
            case 'animationWithKeyPath:':return {path:a};
            case 'decimalNumberWithString:':return {n:Number(a)};
            case 'setFromValue:':o.v=a.n;break;
            case 'setToValue:':assert.equal(o.v,a.n);break;
            case 'setValue:forKey:':o[b]=a.n;break;
            case 'addAnimation:forKey:':assert.equal(a.duration,.16); effects.push(a.v);break;
            case 'release':break;
            default:return o[s] || '0x0';
        }
    }
    vm.runInNewContext(script,{cylinderEffect:mode,r_msg2_main:msg,r_responds:()=>1,
        r_class:k=>k==='SBIconController'?ctrl:k,r_nsstr:s=>s,log:()=>{},
        setInterval:f=>{tick=f},clearInterval:()=>{stopped=true}});
    tick();
    if (!mode) {assert(stopped); continue;}
    assert.equal(stopped,false);
    const expected=[0,-Math.PI/8,Math.PI/8,.75,.8375,Math.PI/2][mode];
    assert(Math.abs(effects[mode<=2?1:0]-expected)<.00001);
    x=300; effects=[]; tick();
    assert(Math.abs(effects.at(-1)-([3,4].includes(mode)?expected:-expected))<.00001);
    dragging=0;effects=[];tick();assert(!effects.length);
    window=0;tick();assert(stopped);
}
console.log("Passed five modes, reverse direction, idle, detach and missing pages");
