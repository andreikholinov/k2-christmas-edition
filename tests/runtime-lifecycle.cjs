const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'..');
const version=require(path.join(root,'package.json')).version;
class Style {
 constructor(){this.props=new Map();}
 getPropertyValue(k){return this.props.has(k)?this.props.get(k)[0]:''}
 getPropertyPriority(k){return this.props.has(k)?this.props.get(k)[1]:''}
 setProperty(k,v,p=''){this.props.set(k,[String(v),p])}
 removeProperty(k){this.props.delete(k)}
}
class E{
 constructor(tag,cls='',r={left:0,top:0,right:0,bottom:0,width:0,height:0}){
 this.tag=tag.toUpperCase();this.nodeType=1;this.classes=new Set(cls.split(' ').filter(Boolean));this.children=[];this.parentNode=null;this.parentElement=null;this.rect=r;this.style=new Style();this.attrs=new Map();this.textContent='';this.id='';
 this.classList={contains:c=>this.classes.has(c),add:c=>this.classes.add(c),remove:c=>this.classes.delete(c)};
 }
 set className(s){this.classes=new Set(s.split(' ').filter(Boolean))}
 get className(){return [...this.classes].join(' ')}
 get isConnected(){return this===doc.documentElement||!!(this.parentNode&&this.parentNode.isConnected)}
 appendChild(e){if(e.tag==='#FRAGMENT'){[...e.children].forEach(c=>this.appendChild(c));return e;}this.children.push(e);e.parentNode=this;e.parentElement=this;return e}
 removeChild(e){this.children=this.children.filter(c=>c!==e);e.parentNode=null;e.parentElement=null;return e}
 setAttribute(k,v){this.attrs.set(k,String(v))}
 getAttribute(k){if(k==='class')return this.className;if(k==='style')return this.style.props.size?[...this.style.props].map(x=>x.join(':')).join(';'):null;return this.attrs.get(k)||null}
 hasAttribute(k){if(k==='style')return this.style.props.size>0||this.attrs.has(k);return this.attrs.has(k)}
 removeAttribute(k){this.attrs.delete(k)}
 getBoundingClientRect(){return this.rect}
 descendants(){return this.children.flatMap(e=>[e,...e.descendants()])}
 contains(e){return e===this||this.descendants().includes(e)}
 matches(sel){if(sel==='.runtime-form > .form')return this.classes.has('form')&&this.parentNode?.classes.has('runtime-form');if(sel==='body')return this.tag==='BODY';if(sel==='[data-sf-title]')return this.hasAttribute('data-sf-title');if(sel==='a,button,input,[role=button]')return ['A','BUTTON','INPUT'].includes(this.tag);if(sel==='#missing')return false;return sel.split(',').some(x=>x.trim().startsWith('.')&&this.classes.has(x.trim().slice(1)))}
 closest(sel){let n=this;while(n){if(n.matches(sel))return n;n=n.parentElement}return null}
 querySelectorAll(sel){
 if(sel.includes('.panel.with-header')&&sel.includes('.grid.with-header')) return this.descendants().filter(n=>(n.classes.has('panel-header')||n.classes.has('grid-header'))&&n.parentNode.classes.has('with-header'));
 if(sel.includes('.panel.without-header'))return this.descendants().filter(n=>n.classes.has('without-header'));
 if(sel.includes('.panel-header-text > span'))return this.descendants().filter(n=>n.classes.has('panel-header-text')||n.classes.has('grid-header-text'));
 return this.descendants().filter(n=>n.matches(sel))
 }
 querySelector(sel){return this.querySelectorAll(sel)[0]||null}
}
function rect(l,t,w,h){return {left:l,top:t,right:l+w,bottom:t+h,width:w,height:h}}
const html=new E('html');html.clientWidth=1200;html.clientHeight=800;
const head=html.appendChild(new E('head')),body=html.appendChild(new E('body','theme-entry',rect(0,0,1200,800)));
const container=body.appendChild(new E('div','runtime-form')),form=container.appendChild(new E('div','form',rect(110,10,980,760)));
function addView(kind,withHeader,title){
 const v=form.appendChild(new E('div','view')),inner=v.appendChild(new E('div','innerpanel'));
 const host=inner.appendChild(new E('div',kind+' '+(withHeader?'with-header':'without-header')));
 if(!withHeader)return {v,host};
 const header=host.appendChild(new E('div',kind+'-header',rect(125,20,950,32)));
 const surface=header.appendChild(new E('div',kind+'-header-wrapper',rect(125,20,950,32)));
 const text=surface.appendChild(new E('div',kind+'-header-text',rect(136,22,930,24)));text.textContent=title;
 const titleSpan=text.appendChild(new E('span','',rect(136,22,930,24)));titleSpan.setAttribute('data-sf-title',title);titleSpan.textContent=title;titleSpan.textRect=rect(136,22,110,24);
 const ctrl=surface.appendChild(new E('div',kind+'-header-controls',rect(125,20,950,32)));
 const anchor=ctrl.appendChild(new E('a','collapse-vertical',rect(1038,21,35,30)));
 return {v,host,header,surface,text,titleSpan,ctrl,anchor};
}
const item=addView('panel',true,'Request Details'),list=addView('grid',true,'Request Items'),footer=addView('panel',false,'');
item.surface.style.setProperty('--custom-untouched','keep');
const observers=[];
const doc={documentElement:html,head,body,
 querySelectorAll(sel){if(sel==='.runtime-form > .form')return [form];if(sel==='body')return [body];if(sel===':bad[')throw Error('invalid');return []},
 querySelector(sel){return this.querySelectorAll(sel)[0]||null},
 getElementById(id){return html.descendants().find(n=>n.id===id)||null},
 createElement(t){return new E(t)},
 createDocumentFragment(){return new E('#FRAGMENT')},
 createTreeWalker(e){let yielded=false;return {nextNode(){if(yielded||!e.textContent)return null;yielded=true;return {nodeType:3,nodeValue:e.textContent,rect:e.textRect||e.rect};}}},
 createRange(){let e;return {selectNodeContents(n){e=n;},getBoundingClientRect(){return e.rect;}}},
 addEventListener(){},removeEventListener(){}
};
class RO {constructor(cb){this.cb=cb;this.nodes=new Set();observers.push(this)}observe(n){this.nodes.add(n)}unobserve(n){this.nodes.delete(n)}disconnect(){this.nodes.clear()}}
class MO {constructor(cb){this.cb=cb;observers.push(this)}observe(){}disconnect(){this.disconnected=true}}
const win={document:doc,console,CSS:{supports:()=>true},ResizeObserver:RO,MutationObserver:MO,
 requestAnimationFrame:cb=>setTimeout(cb,1),cancelAnimationFrame:clearTimeout,setTimeout,clearTimeout,addEventListener(){},removeEventListener(){}};
vm.runInNewContext(fs.readFileSync(path.join(root,'dist','K2Christmas.v'+version+'.js'),'utf8'),{window:win,console,Math,Array,Map,Set,Object,Boolean,String,TypeError,Error});
const k=win.K2Christmas;
assert(k && k.version===version);
assert.equal(head.children.length,0);
let st=k.enable({theme:'classic'});assert.equal(st.decoratedHeaders,2);assert.equal(st.headerlessViews,1);assert(body.classes.has('k2c-tall-headers'));assert.equal(body.style.getPropertyValue('--k2c-header-height'),'48px');assert.equal(st.options.headerHeight,48);
assert(body.classes.has('k2c-background'));assert(item.header.classes.has('k2c-header-host'));assert(list.surface.classes.has('k2c-header-surface'));assert(!footer.host.classes.has('k2c-header-host'));
assert.equal(item.surface.style.getPropertyValue('--custom-untouched'),'keep');
assert(Number.parseInt(item.surface.style.getPropertyValue('--k2c-art-width'))>=160);
assert(Number.parseInt(list.surface.style.getPropertyValue('--k2c-art-width'))>=160);
assert.equal(st.headerArtworkApplied,2);
assert(st.headerArtworkWidths.every(w=>w>=160));
assert(Number.parseInt(item.surface.style.getPropertyValue('--k2c-art-gap'))<60);

// Reproduce the exact diagnostic dimensions reported from live K2 5.9.1.
const saved=[item.surface.rect,item.titleSpan.rect,item.titleSpan.textRect,item.ctrl.rect,item.anchor.rect];
item.surface.rect=rect(169,35,654,30);item.titleSpan.rect=rect(179,38,614,24);
item.titleSpan.textRect=rect(179,38,111,24);item.ctrl.rect=rect(793,35,30,30);item.anchor.rect=rect(797,42,16,16);
k.refresh();
assert.equal(k.getStatus().headerArtworkWidths[0],160);
assert.equal(item.surface.style.getPropertyValue('--k2c-art-gap'),'34px');
[item.surface.rect,item.titleSpan.rect,item.titleSpan.textRect,item.ctrl.rect,item.anchor.rect]=saved;
k.refresh();

assert.equal(head.children.length,1);
assert.equal(body.children.filter(e=>e.classes.has('k2c-snow-layer')).length,1);
k.enable({theme:'midnight',headerHeight:56});assert.equal(body.style.getPropertyValue('--k2c-header-height'),'56px');assert.equal(head.children.length,1);assert.equal(body.getAttribute('data-k2c-theme'),'midnight');assert.equal(body.children.filter(e=>e.classes.has('k2c-snow-layer')).length,1);
k.enable({theme:'nordic',background:false,snow:false,decorations:false});
assert(!body.classes.has('k2c-background'));assert(!body.classes.has('k2c-decorations'));assert.equal(body.children.filter(e=>e.classes.has('k2c-snow-layer')).length,0);
k.enable({theme:'nordic',headerHeight:null});
assert(!body.classes.has('k2c-tall-headers'));assert.equal(body.style.getPropertyValue('--k2c-header-height'),'');
assert.throws(()=>k.enable({theme:'classic',headerHeight:130}));
assert.throws(()=>k.enable({theme:'classic',headerHeight:'48px'}));
k.enable({theme:'nordic',viewHeaders:false,headerHeight:48});
assert(!body.classes.has('k2c-tall-headers'));assert.equal(k.getStatus().decoratedHeaders,0);
k.enable({theme:'midnight',headerHeight:48});
assert(body.classes.has('k2c-tall-headers'));

// Real text fills most of a narrow header; suppress art to protect the title.
item.titleSpan.textRect=rect(136,22,880,24);
k.enable({theme:'midnight'});
assert.equal(k.getStatus().headerArtworkApplied,1);
assert.equal(item.surface.style.getPropertyValue('--k2c-art-width'),'0px');
item.titleSpan.textRect=rect(136,22,110,24);
k.refresh();assert.equal(k.getStatus().headerArtworkApplied,2);
const added=addView('panel',true,'New dynamic view');assert.equal(k.refresh().decoratedHeaders,3);
added.v.parentNode.removeChild(added.v);assert.equal(k.refresh().decoratedHeaders,2);
k.enable({theme:'winter',viewHeaders:false,snow:false});assert.equal(k.getStatus().decoratedHeaders,0);
assert(!item.header.classes.has('k2c-header-host'));assert.equal(item.surface.style.getPropertyValue('--k2c-art-width'),'');
k.enable({theme:'classic'});
assert.throws(()=>k.enable({theme:'unknown'}));assert.equal(k.getStatus().theme,'classic');
assert.throws(()=>k.enable({theme:'classic',backgroundTarget:':bad['}));assert(k.getStatus().enabled);
k.disable();assert(!k.getStatus().enabled);assert.equal(head.children.length,0);assert(!body.classes.has('k2c-enabled'));assert(!body.classes.has('k2c-background'));assert(!body.classes.has('k2c-tall-headers'));assert.equal(body.style.getPropertyValue('--k2c-header-height'),'');assert(!item.header.classes.has('k2c-header-host'));assert(!item.surface.classes.has('k2c-header-surface'));assert.equal(item.surface.style.getPropertyValue('--k2c-art-width'),'');assert.equal(item.surface.style.getPropertyValue('--custom-untouched'),'keep');assert.equal(body.children.filter(e=>e.classes.has('k2c-snow-layer')).length,0);
k.enable({theme:'winter'});assert(k.getStatus().enabled);k.disable();k.disable();assert.equal(head.children.length,0);
body.style.setProperty('--k2c-header-height','37px','important');
k.enable({theme:'classic',headerHeight:52});assert.equal(body.style.getPropertyValue('--k2c-header-height'),'52px');
k.disable();assert.equal(body.style.getPropertyValue('--k2c-header-height'),'37px');assert.equal(body.style.getPropertyPriority('--k2c-header-height'),'important');

console.log('PASS: configurable/nullable height with exact restore; module dormant on load; scoped two headers; headerless footer excluded; theme/options switching; no duplicate stylesheet or snow; dynamic header reconciliation; defensive validation; disable/reenable restores classes and props.');
