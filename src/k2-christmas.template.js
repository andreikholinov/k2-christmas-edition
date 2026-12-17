/*!
 * K2 Christmas Edition v__K2C_VERSION__ (community project)
 * Independent seasonal decoration for K2 SmartForms / Style Profiles.
 * Validated visually in K2 5.9.1 Runtime with Style Profiles; server integration verification documented separately.
 * SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Andrey Kholinov. No external dependencies; does not auto-enable.
 */
(function (global) {
    "use strict";
    if (!global || !global.document) return;
    const VERSION = "__K2C_VERSION__";
    if (global.K2Christmas) {
        if (global.K2Christmas.version !== VERSION && global.console)
            console.warn("[K2Christmas] An existing instance was found; no replacement was made.");
        return;
    }
    const document = global.document;
    const ASSETS = __EMBEDDED_ASSETS__;
    const THEME_NAMES = ["winter", "classic", "midnight", "nordic"];
    const DEFAULTS = Object.freeze({
        theme: "classic",
        background: true,
        viewHeaders: true,
        headerHeight: 48,
        decorations: true,
        snow: true,
        snowIntensity: "light",
        backgroundTarget: "body",
        formSelector: ".runtime-form > .form"
    });
    // These structures and design token names are taken from the supplied K2 5.9.1 runtime.
    const HEADER_SELECTOR =
        ".view > .innerpanel > .panel.with-header > .panel-header, " +
        ".view > .innerpanel > .grid.with-header > .grid-header";
    const SURFACE_SELECTOR = ".panel-header-wrapper, .grid-header-wrapper";
    const STRUCTURE_SELECTOR = ".runtime-form,.form,.view,.innerpanel,.panel,.grid,.panel-header,.grid-header,.panel-header-wrapper,.grid-header-wrapper";
    const HEADER_PARTS = ".panel-header,.grid-header,.panel-header-wrapper,.grid-header-wrapper,.panel-header-text,.grid-header-text,.panel-header-controls,.grid-header-controls";
    const STYLE_ID = "k2c-seasonal-style-" + VERSION.replace(/[^a-zA-Z0-9]/g,"-");
    const HEADER_CLASS = "k2c-header-host";
    const SURFACE_CLASS = "k2c-header-surface";
    const STYLE_PROPERTIES = ["--k2c-art-width", "--k2c-art-gap"];
    const PALETTES = {
        winter: { page:"#dcecf6", solid:"#527da0", ink:"#ffffff", fill:"linear-gradient(110deg,#416b91,#749fbd)", canvas:"url("+ASSETS.winterWallpaper+"),radial-gradient(ellipse at 15% 12%,#ffffff 0,#e7f3fa 30%,transparent 62%),linear-gradient(150deg,#b9d6e8,#edf6fc 55%,#d7e7f0)", cap:"url("+ASSETS.snowcap+")", capHeight:"5px", particle:"#ffffff" },
        classic: { page:"#0b4730", solid:"#a82a35", ink:"#fffdf7", fill:"linear-gradient(105deg,#9e2432,#c53d41 52%,#8c1d2d)", canvas:"url("+ASSETS.classicWallpaper+")", cap:"url("+ASSETS.snowcap+")", capHeight:"5px", particle:"#fffdfa" },
        midnight: { page:"#12263d", solid:"#203b59", ink:"#fff8e5", fill:"linear-gradient(110deg,#172e4b,#2c4565)", canvas:"url("+ASSETS.midnightWallpaper+")", cap:"linear-gradient(90deg,transparent,#d9bd81,transparent)", capHeight:"1px", particle:"#fff6dc" },
        nordic: { page:"#e9e5dc", solid:"#788c72", ink:"#fffdf7", fill:"linear-gradient(100deg,#71866c,#91a38a)", canvas:"url("+ASSETS.nordicWallpaper+")", cap:"url("+ASSETS.snowcap+")", capHeight:"3px", particle:"#fffdf5" }
    };
    const CSS = Object.keys(PALETTES).map(function (name) {
        const p = PALETTES[name];
        return "body.k2c-enabled[data-k2c-theme=\"" + name + "\"]{" +
            "--k2c-page:" + p.page + ";--k2c-header-solid:" + p.solid +
            ";--k2c-header-ink:" + p.ink + ";--k2c-fill:" + p.fill +
            ";--k2c-canvas:" + p.canvas + ";--k2c-art:url(" + ASSETS[name] + ")" +
            ";--k2c-cap:" + p.cap + ";--k2c-cap-height:" + p.capHeight +
            ";--k2c-particle:" + p.particle + ";}";
    }).join("\n") + `
body.k2c-enabled.k2c-background,
body.k2c-enabled .k2c-background {
    /* Intentionally paint only the confirmed page backdrop, not the --page-background-color token. */
    background-color: var(--k2c-page) !important;
    background-image: var(--k2c-canvas) !important;
    background-repeat: no-repeat !important;
    background-position: center center !important;
    background-size: cover !important;
    background-attachment: fixed !important;
}
/* Local Style Profile tokens only; all typography, non-header dimensions, margins, borders,
   focus behavior, and other design tokens remain native to the existing profile. */
body.k2c-enabled .k2c-header-host,
body.k2c-enabled .k2c-header-surface {
    --view-header-background-color: var(--k2c-header-solid) !important;
    --view-header-text-color: var(--k2c-header-ink) !important;
    --view-expansion-icon-base-color: var(--k2c-header-ink) !important;
    background-color: var(--k2c-header-solid) !important;
}
body.k2c-enabled .k2c-header-host .panel-header-text,
body.k2c-enabled .k2c-header-host .grid-header-text,
body.k2c-enabled .k2c-header-host .panel-header-text > span,
body.k2c-enabled .k2c-header-host .grid-header-text > span {
    color: var(--k2c-header-ink) !important;
}
body.k2c-enabled .k2c-header-host .collapse-vertical {
    --view-expansion-icon-base-color: var(--k2c-header-ink) !important;
    color: var(--k2c-header-ink) !important;
}
/* Enlarged header shells. K2 5.9.1 wrapper is already display:flex with
   align-items:center, so its native title/controls remain in their original flow.
   Do not alter the title cell, controls, left/right zero-height edges, or view body. */
body.k2c-enabled.k2c-tall-headers .k2c-header-host,
body.k2c-enabled.k2c-tall-headers .k2c-header-host > .panel-header-c,
body.k2c-enabled.k2c-tall-headers .k2c-header-surface {
    height: var(--k2c-header-height,48px) !important;
    min-height: var(--k2c-header-height,48px) !important;
}
/* Warm halo behind native Midnight typography; do not alter family/size/weight. */
body.k2c-enabled[data-k2c-theme="midnight"] .k2c-header-host .panel-header-text,
body.k2c-enabled[data-k2c-theme="midnight"] .k2c-header-host .grid-header-text,
body.k2c-enabled[data-k2c-theme="midnight"] .k2c-header-host .panel-header-text > span,
body.k2c-enabled[data-k2c-theme="midnight"] .k2c-header-host .grid-header-text > span {
    text-shadow:0 0 4px #fff0b790,0 0 11px #edc77e76,0 1px 2px #0b1624 !important;
}
/* Keep both illustrated wallpaper margins visible on desktop: the opaque K2
   form covers the central image. Avoid the edge cropping of background-size:cover. */
@media(min-width:700px){
    body.k2c-enabled[data-k2c-theme="classic"].k2c-background,
    body.k2c-enabled[data-k2c-theme="classic"] .k2c-background,
    body.k2c-enabled[data-k2c-theme="nordic"].k2c-background,
    body.k2c-enabled[data-k2c-theme="nordic"] .k2c-background {
        background-size:100% 100% !important;
    }
}
@media(max-width:699px){
    body.k2c-enabled[data-k2c-theme="classic"].k2c-background,
    body.k2c-enabled[data-k2c-theme="classic"] .k2c-background {background-position:left center !important;}
    body.k2c-enabled[data-k2c-theme="nordic"].k2c-background,
    body.k2c-enabled[data-k2c-theme="nordic"] .k2c-background {background-position:right center !important;}
}
/* Graphics are the background of the existing header wrapper, not extra DOM
   inside a view. No changes to the wrapper's positioning or click targets. */
body.k2c-enabled .k2c-header-surface {
    background-image: var(--k2c-fill) !important;
    background-position: center center !important;
    background-size: 100% 100% !important;
    background-repeat: no-repeat !important;
}
body.k2c-enabled.k2c-decorations .k2c-header-surface {
    background-image: var(--k2c-art),var(--k2c-cap),var(--k2c-fill) !important;
    background-position: calc(100% - var(--k2c-art-gap,42px)) center,left top,center center !important;
    background-size: var(--k2c-art-width,0px) auto,120px var(--k2c-cap-height),100% 100% !important;
    background-repeat: no-repeat,repeat-x,no-repeat !important;
}
/* Snow is a viewport overlay clipped away from the paper/form rectangle. */
body.k2c-enabled .k2c-snow-layer {
    position:fixed !important; inset:0 !important; z-index:2 !important;
    pointer-events:none !important; overflow:hidden !important;
    margin:0 !important; padding:0 !important; border:0 !important;
    background:none !important; box-shadow:none !important;
    visibility:hidden; user-select:none !important;
}
body.k2c-enabled .k2c-snow-layer > i {
    position:absolute !important; top:-10px !important; left:var(--k2c-left) !important;
    width:var(--k2c-size) !important; height:var(--k2c-size) !important;
    border:0 !important; padding:0 !important; margin:0 !important;
    display:block !important; border-radius:50% !important;
    background:var(--k2c-particle) !important; opacity:var(--k2c-opacity) !important;
    box-shadow:0 0 4px var(--k2c-particle);
    pointer-events:none !important;
    animation:k2c-falling-snow var(--k2c-duration) linear var(--k2c-delay) infinite;
}
@keyframes k2c-falling-snow {
    from { transform:translate3d(0,-12px,0); }
    to { transform:translate3d(var(--k2c-drift),calc(100vh + 30px),0); }
}
@media(prefers-reduced-motion:reduce) {
    body.k2c-enabled .k2c-snow-layer > i {
        animation:none !important; top:var(--k2c-static-top) !important;
    }
}
@media(max-aspect-ratio:4/3) {
    body.k2c-enabled[data-k2c-theme="midnight"].k2c-background,
    body.k2c-enabled[data-k2c-theme="midnight"] .k2c-background {
        background-position:right center !important;
    }
}
`;
    let config = Object.assign({},DEFAULTS);
    let active = false, readyPending = false, observersStarted = false;
    let styleNode = null, backgroundNode = null, snowNode = null, snowSignature = "";
    let mutationObserver = null, resizeObserver = null, frame = 0, needsScan = false;
    const headers = new Map();
    const observedRoots = new Set();
    const originalBackgroundClass = { existed:false };
    let previousTheme = null;
    let originalBody = null;
    const requestFrame = typeof global.requestAnimationFrame === "function" ? global.requestAnimationFrame.bind(global) : function (cb) {return global.setTimeout(cb,16);};
    const cancelFrame = typeof global.cancelAnimationFrame === "function" ? global.cancelAnimationFrame.bind(global) : global.clearTimeout.bind(global);

    function normalize(options) {
        const c = Object.assign({}, DEFAULTS, options || {});
        if (typeof c.theme !== "string" || THEME_NAMES.indexOf(c.theme) < 0)
            throw new TypeError("[K2Christmas] theme must be winter, classic, midnight or nordic.");
        ["background","viewHeaders","decorations","snow"].forEach(function(k) {
            if(typeof c[k] !== "boolean") throw new TypeError("[K2Christmas] " + k + " must be a boolean.");
        });
        if(c.headerHeight!==null && (!Number.isInteger(c.headerHeight)||c.headerHeight<28||c.headerHeight>80))
            throw new TypeError("[K2Christmas] headerHeight must be null (native) or an integer from 28 to 80 pixels.");
        if(["light","medium","heavy"].indexOf(c.snowIntensity)<0)
            throw new TypeError("[K2Christmas] snowIntensity must be light, medium or heavy.");
        // Validate selector syntax before changing any DOM.
        ["backgroundTarget","formSelector"].forEach(function (k) {
            if(typeof c[k] !== "string" || !c[k].trim()) throw new TypeError("[K2Christmas] " + k + " must be a CSS selector.");
            try {document.querySelector(c[k]);} catch(e) {throw new TypeError("[K2Christmas] Invalid "+k+": "+c[k]);}
        });
        return c;
    }
    function roots() {return Array.from(document.querySelectorAll(config.formSelector));}
    function ownClass(node,cls,value) {
        if(value && !node.classList.contains(cls)) node.classList.add(cls);
        if(!value && node.classList.contains(cls)) node.classList.remove(cls);
    }
    function ensureStyle() {
        if (styleNode && styleNode.isConnected) return;
        // Do not take over unrelated elements, even if an ID has been reused.
        const existing=document.getElementById(STYLE_ID);
        if(existing && existing!==styleNode) throw new Error("[K2Christmas] Style ID is already occupied.");
        styleNode=document.createElement("style"); styleNode.id=STYLE_ID;
        styleNode.setAttribute("data-k2c-owned",VERSION);styleNode.textContent=CSS;
        (document.head || document.documentElement).appendChild(styleNode);
    }
    function releaseBackground() {
        if(backgroundNode && !originalBackgroundClass.existed) backgroundNode.classList.remove("k2c-background");
        backgroundNode=null;originalBackgroundClass.existed=false;
    }
    function syncBackground() {
        const target=config.background ? document.querySelector(config.backgroundTarget) : null;
        if(target===backgroundNode) return;
        releaseBackground();
        if(target) {
            // Guard against targeting the actual form surface or one of its descendants.
            if((target!==document.body && !document.body.contains(target)) || target.matches(config.formSelector) || target.closest(config.formSelector)) {
                if(global.console) console.warn("[K2Christmas] Background target is outside body or a form surface; left unchanged.");
                return;
            }
            backgroundNode=target;
            originalBackgroundClass.existed=target.classList.contains("k2c-background");
            target.classList.add("k2c-background");
        }
    }
    function snapshotStyle(node) {
        const values={};
        STYLE_PROPERTIES.forEach(function(name){
            values[name]={value:node.style.getPropertyValue(name),priority:node.style.getPropertyPriority(name)};
        });
        return {values:values,hadAttribute:node.hasAttribute("style")};
    }
    function setProp(node,name,value) {
        if(node.style.getPropertyValue(name)!==value) node.style.setProperty(name,value);
    }
    function restoreStyle(node,snapshot) {
        STYLE_PROPERTIES.forEach(function(name){
            const v=snapshot.values[name];
            if(v.value) node.style.setProperty(name,v.value,v.priority);
            else node.style.removeProperty(name);
        });
        if(!snapshot.hadAttribute && !node.getAttribute("style")) node.removeAttribute("style");
    }
    function removeHeader(host,record) {
        if(resizeObserver) resizeObserver.unobserve(record.surface);
        if(!record.hostClass) host.classList.remove(HEADER_CLASS);
        if(!record.surfaceClass) record.surface.classList.remove(SURFACE_CLASS);
        restoreStyle(record.surface,record.styles);
        headers.delete(host);
    }
    function addHeader(host,surface) {
        if(headers.has(host) && headers.get(host).surface===surface) return;
        if(headers.has(host)) removeHeader(host,headers.get(host));
        const record={surface:surface,hostClass:host.classList.contains(HEADER_CLASS),
            surfaceClass:surface.classList.contains(SURFACE_CLASS),styles:snapshotStyle(surface)};
        host.classList.add(HEADER_CLASS);surface.classList.add(SURFACE_CLASS);
        headers.set(host,record);
        if(resizeObserver) resizeObserver.observe(surface);
    }
    function reconcile() {
        const formRoots=roots();
        const wanted=new Set();
        if(config.viewHeaders) formRoots.forEach(function(root){
            root.querySelectorAll(HEADER_SELECTOR).forEach(function(host){
                const surface=host.querySelector(SURFACE_SELECTOR);
                if(!surface) return;
                // A headerless/footer panel never matches .with-header.
                wanted.add(host); addHeader(host,surface);
            });
        });
        Array.from(headers.entries()).forEach(function(pair){
            if(!wanted.has(pair[0])) removeHeader(pair[0],pair[1]);
        });
        if(resizeObserver) {
            Array.from(observedRoots).forEach(function(root){
                if(formRoots.indexOf(root)<0) {resizeObserver.unobserve(root);observedRoots.delete(root);}
            });
            formRoots.forEach(function(root){
                if(!observedRoots.has(root)){resizeObserver.observe(root);observedRoots.add(root);}
            });
        }
        syncBackground();
    }
    // K2 header layouts can use full-width table/flex cells for both the text
    // and controls. Measure the actual label glyphs and clickable controls,
    // not those structural wrapper dimensions.
    function titleRight(title,rect) {
        if(!title) return rect.left+10;
        const text=String(title.textContent||"").trim();
        if(!text) return Math.min(rect.right,Math.max(rect.left,title.getBoundingClientRect().left)+8);
        let right=-Infinity;
        try {
            const walk=document.createTreeWalker(title,4); // SHOW_TEXT
            let n;
            while((n=walk.nextNode())){
                if(!String(n.nodeValue||"").trim()) continue;
                const range=document.createRange();
                range.selectNodeContents(n);
                const r=range.getBoundingClientRect();
                if(r.width>0 && r.height>0) right=Math.max(right,r.right);
            }
            // Fallback for older browser engines without a working text walker.
            if(!Number.isFinite(right)){
                const range=document.createRange();range.selectNodeContents(title);
                const r=range.getBoundingClientRect();
                if(r.width>0 && r.height>0 && r.width<rect.width-4)right=r.right;
            }
        }catch(e){}
        if(Number.isFinite(right))return Math.min(rect.right,Math.max(rect.left,right));
        // If the title span is laid out as a full-width block and Range is
        // unavailable, estimate the actual text width without changing its DOM.
        const labelRect=title.getBoundingClientRect();
        let width=labelRect.width;
        try {
            const cs=global.getComputedStyle(title);
            const canvas=document.createElement("canvas"), ctx=canvas.getContext("2d");
            if(ctx){
                ctx.font=cs.font || [cs.fontWeight,cs.fontSize,cs.fontFamily].join(" ");
                width=ctx.measureText(text).width+6;
            }
        }catch(e){}
        return Math.min(rect.right,Math.max(rect.left,labelRect.left)+Math.max(0,width));
    }
    function trailingControlsGap(surface,rect) {
        const wrapper=surface.querySelector(".panel-header-controls,.grid-header-controls");
        let gap=12;
        const candidates=wrapper ? Array.from(wrapper.querySelectorAll("a,button,input,[role=button]")) : [];
        const collapse=surface.querySelector(".collapse-vertical");
        if(collapse && candidates.indexOf(collapse)<0)candidates.push(collapse);
        let found=false;
        candidates.forEach(function(el){
            const r=el.getBoundingClientRect();
            // Hidden buttons, and structural or stretched links, are not
            // treated as occupying the entire bar. Only trailing controls.
            if(r.width<=0 || r.height<=0 || r.left<rect.left+rect.width*.5 || r.right>rect.right+4)return;
            let visible=true;
            try{const st=global.getComputedStyle(el);visible=st.display!=="none"&&st.visibility!=="hidden";}catch(e){}
            if(!visible)return;
            found=true;gap=Math.max(gap,rect.right-r.left+8);
        });
        if(!found && wrapper){
            const r=wrapper.getBoundingClientRect();
            // Some K2 Style Profiles stretch the entire controls cell.
            // Use its geometry only when actually a narrow trailing cell.
            if(r.width>0&&r.height>0&&r.width<rect.width*.5&&r.left>=rect.left+rect.width*.5){
                found=true;gap=Math.max(gap,rect.right-r.left+8);
            }
        }
        if(!found && (wrapper || collapse)) gap=Math.max(gap,42);
        return Math.min(rect.width,Math.max(0,gap));
    }
    function layoutHeader(host,record) {
        const surface=record.surface, rect=surface.getBoundingClientRect();
        if(!config.decorations || rect.width<1 || rect.height<1) {
            setProp(surface,"--k2c-art-width","0px");
            record.artWidth=0;record.artGap=0;return;
        }
        // querySelector with comma-separated alternatives returns document
        // order (the parent .header-text first). Explicitly prefer the actual
        // data-sf-title span seen in both supplied K2 view types.
        const title=surface.querySelector("[data-sf-title]") ||
            surface.querySelector(".panel-header-text > span,.grid-header-text > span") ||
            surface.querySelector(".panel-header-text,.grid-header-text");
        const gap=trailingControlsGap(surface,rect);
        const right=rect.right-gap;
        const available=Math.max(0,right-titleRight(title,rect)-14);
        const desired=Math.min(246,rect.height*(246/46),available);
        const width=desired>=72?Math.floor(desired):0;
        setProp(surface,"--k2c-art-width",width+"px");
        setProp(surface,"--k2c-art-gap",Math.ceil(gap)+"px");
        record.artWidth=width;record.artGap=Math.ceil(gap);
    }
    function destroySnow() {
        if(snowNode && snowNode.parentNode) snowNode.parentNode.removeChild(snowNode);
        snowNode=null;snowSignature="";
    }
    function ensureSnow() {
        if(!config.snow) {destroySnow();return;}
        const counts={light:40,medium:65,heavy:90};
        const signature=config.snowIntensity;
        if(snowNode && snowNode.isConnected && snowSignature===signature) return;
        destroySnow();
        // Modern Chrome/Edge support an even-odd polygon clip. If not, do not overlay form controls.
        if(!global.CSS || !global.CSS.supports || !global.CSS.supports("clip-path","polygon(evenodd,0 0,100% 0,100% 100%,0 100%)")) return;
        snowNode=document.createElement("div"); snowNode.className="k2c-snow-layer";
        snowNode.setAttribute("aria-hidden","true");
        snowNode.setAttribute("data-k2c-owned",VERSION);
        snowNode.setAttribute("inert","");
        const fragment=document.createDocumentFragment();
        for(let i=0;i<counts[signature];i++){
            const particle=document.createElement("i");
            const duration=16+Math.random()*24;
            const props={
                "--k2c-left":(Math.random()*100).toFixed(2)+"%",
                "--k2c-size":(1.7+Math.random()*3.6).toFixed(2)+"px",
                "--k2c-opacity":(.25+Math.random()*.53).toFixed(2),
                "--k2c-duration":duration.toFixed(2)+"s",
                "--k2c-delay":(-Math.random()*duration).toFixed(2)+"s",
                "--k2c-drift":(18+Math.random()*65).toFixed(1)+"px",
                "--k2c-static-top":(Math.random()*100).toFixed(2)+"%"
            };
            Object.keys(props).forEach(function(key){particle.style.setProperty(key,props[key]);});
            fragment.appendChild(particle);
        }
        snowNode.appendChild(fragment);document.body.appendChild(snowNode);snowSignature=signature;
    }
    function layoutSnow() {
        if(!snowNode) return;
        const width=document.documentElement.clientWidth,height=document.documentElement.clientHeight;
        const rects=roots().map(function(node){return node.getBoundingClientRect();})
            .filter(function(r){return r.width>0 && r.height>0 && r.right>0 && r.bottom>0 && r.left<width && r.top<height;});
        if(!width||!height||rects.length===0) {snowNode.style.visibility="hidden";return;}
        // Exclude the union bounding rectangle of all visible form paper.
        const x1=Math.max(0,Math.floor(Math.min.apply(null,rects.map(r=>r.left))));
        const x2=Math.min(width,Math.ceil(Math.max.apply(null,rects.map(r=>r.right))));
        const y1=Math.max(0,Math.floor(Math.min.apply(null,rects.map(r=>r.top))));
        const y2=Math.min(height,Math.ceil(Math.max.apply(null,rects.map(r=>r.bottom))));
        if(x1===0 && y1===0 && x2===width && y2===height) {snowNode.style.visibility="hidden";return;}
        const clip="polygon(evenodd,0px 0px,"+width+"px 0px,"+width+"px "+height+"px,0px "+height+
            "px,0px 0px,"+x1+"px "+y1+"px,"+x1+"px "+y2+"px,"+x2+"px "+y2+"px,"+
            x2+"px "+y1+"px,"+x1+"px "+y1+"px,0px 0px)";
        if(snowNode.style.clipPath!==clip) snowNode.style.clipPath=clip;
        snowNode.style.visibility="visible";
    }
    function layout() {headers.forEach(function(record,host){layoutHeader(host,record);});layoutSnow();}
    function queue(scan) {
        if(!active) return;
        needsScan=needsScan||Boolean(scan);
        if(frame) return;
        frame=requestFrame(function(){
            frame=0;if(!active)return;
            if(needsScan){needsScan=false;reconcile();ensureSnow();}
            layout();
        });
    }
    function removeOwnClassTokens(value) {
        return String(value||"").trim().split(/\s+/).filter(function(c){return c&&!c.startsWith("k2c-");}).sort().join(" ");
    }
    function relevantMutation(m) {
        const target=m.target.nodeType===1?m.target:m.target.parentElement;
        if(!target || (snowNode && (target===snowNode || snowNode.contains(target)))) return false;
        if(m.type==="attributes"){
            if(m.attributeName==="class" && removeOwnClassTokens(m.oldValue)===removeOwnClassTokens(target.getAttribute("class")))return false;
            return target===document.body || target.matches(STRUCTURE_SELECTOR) || target.matches(HEADER_PARTS);
        }
        if(m.type==="characterData") return Boolean(target.closest(HEADER_PARTS));
        if(target.closest(HEADER_PARTS))return true;
        return Array.from(m.addedNodes).concat(Array.from(m.removedNodes)).some(function(n){
            return n.nodeType===1 && (n.matches(STRUCTURE_SELECTOR)||Boolean(n.querySelector(STRUCTURE_SELECTOR)));
        });
    }
    function onResize(){queue(false);}
    function onScroll(){queue(false);}
    function startObservers() {
        if(observersStarted) return;
        observersStarted=true;
        if(typeof global.ResizeObserver==="function"){
            resizeObserver=new global.ResizeObserver(function(){queue(false);});
        }
        if(typeof global.MutationObserver==="function"){
            mutationObserver=new global.MutationObserver(function(records){
                if(records.some(relevantMutation))queue(true);
            });
            mutationObserver.observe(document.body,{subtree:true,childList:true,characterData:true,
                attributes:true,attributeOldValue:true,attributeFilter:["class","hidden","aria-hidden"]});
        }
        global.addEventListener("resize",onResize,{passive:true});
        global.addEventListener("scroll",onScroll,{passive:true,capture:true});
    }
    function stopObservers() {
        observersStarted=false;
        if(mutationObserver){mutationObserver.disconnect();mutationObserver=null;}
        if(resizeObserver){resizeObserver.disconnect();resizeObserver=null;}
        observedRoots.clear();
        global.removeEventListener("resize",onResize);
        global.removeEventListener("scroll",onScroll,true);
    }
    function getStatus() {
        return {version:VERSION,enabled:active,pending:readyPending,theme:config.theme,
            formCount:roots().length,decoratedHeaders:headers.size,
            headerArtworkApplied:Array.from(headers.values()).filter(function(r){return r.artWidth>0;}).length,
            headerArtworkWidths:Array.from(headers.values()).map(function(r){return r.artWidth||0;}),
            headerHeights:Array.from(headers.values()).map(function(r){return Math.round(r.surface.getBoundingClientRect().height);}),
            headerlessViews:roots().reduce(function(n,r){return n+r.querySelectorAll(".view > .innerpanel > .panel.without-header, .view > .innerpanel > .grid.without-header").length;},0),
            backgroundApplied:Boolean(backgroundNode),snowApplied:Boolean(snowNode),
            options:Object.assign({},config)};
    }
    function restoreHeaderHeightProperty() {
        if(!originalBody)return;
        const node=originalBody.node;
        if(originalBody.originalHeightValue) node.style.setProperty("--k2c-header-height",originalBody.originalHeightValue,originalBody.originalHeightPriority);
        else node.style.removeProperty("--k2c-header-height");
        if(!originalBody.hadStyle && !node.getAttribute("style"))node.removeAttribute("style");
    }
    function apply() {
        if(!active||!document.body)return;
        ensureStyle();
        if(!originalBody){
            originalBody={node:document.body,enabled:document.body.classList.contains("k2c-enabled"),
                decorations:document.body.classList.contains("k2c-decorations"),
                tallHeaders:document.body.classList.contains("k2c-tall-headers"),
                hadStyle:document.body.hasAttribute("style"),
                originalHeightValue:document.body.style.getPropertyValue("--k2c-header-height"),
                originalHeightPriority:document.body.style.getPropertyPriority("--k2c-header-height"),
                hadTheme:document.body.hasAttribute("data-k2c-theme")};
            previousTheme=document.body.getAttribute("data-k2c-theme");
        }
        document.body.classList.add("k2c-enabled");
        document.body.setAttribute("data-k2c-theme",config.theme);
        ownClass(document.body,"k2c-decorations",config.viewHeaders&&config.decorations);
        const tall=config.viewHeaders&&config.headerHeight!==null;
        ownClass(document.body,"k2c-tall-headers",tall);
        if(tall)setProp(document.body,"--k2c-header-height",config.headerHeight+"px");
        else restoreHeaderHeightProperty();
        startObservers();reconcile();ensureSnow();layout();
    }
    function onReady() {readyPending=false;if(active){try{apply();}catch(e){disable();if(global.console)console.error("[K2Christmas]",e);}}}
    function enable(options) {
        const next=normalize(options);
        config=next;active=true;
        if(!document.body){
            if(!readyPending){readyPending=true;document.addEventListener("DOMContentLoaded",onReady,{once:true});}
        }else{
            try {apply();}
            catch(e){disable();throw e;}
        }
        return getStatus();
    }
    function disable() {
        active=false;
        if(readyPending){document.removeEventListener("DOMContentLoaded",onReady);readyPending=false;}
        if(frame){cancelFrame(frame);frame=0;} needsScan=false;
        stopObservers();destroySnow();
        Array.from(headers.entries()).forEach(function(pair){removeHeader(pair[0],pair[1]);});
        releaseBackground();
        if(originalBody){
            ownClass(originalBody.node,"k2c-enabled",originalBody.enabled);
            ownClass(originalBody.node,"k2c-decorations",originalBody.decorations);
            ownClass(originalBody.node,"k2c-tall-headers",originalBody.tallHeaders);
            restoreHeaderHeightProperty();
            if(originalBody.hadTheme)originalBody.node.setAttribute("data-k2c-theme",previousTheme);
            else originalBody.node.removeAttribute("data-k2c-theme");
            originalBody=null;previousTheme=null;
        }
        if(styleNode && styleNode.parentNode)styleNode.parentNode.removeChild(styleNode);
        styleNode=null;
        return getStatus();
    }
    function refresh(){if(active){apply();}return getStatus();}
    global.K2Christmas=Object.freeze({version:VERSION,enable:enable,disable:disable,refresh:refresh,getStatus:getStatus,themes:Object.freeze(THEME_NAMES.slice())});
})(typeof window!=="undefined"?window:null);
