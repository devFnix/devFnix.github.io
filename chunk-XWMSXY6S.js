import{c as Je,f as z,g as Fe,i as Re,j as ze,r as je}from"./chunk-RDBRHRGY.js";import{c as Me,d as ce,f as me,h as ue,i as _e,j as fe}from"./chunk-36JN3LZY.js";import{f as Oe,i as Ae,r as Be}from"./chunk-GYX2YLKL.js";import{b as ie,c as ae,e as Ve,f as Pe,i as y,t as Ne,u as N,v as re}from"./chunk-F4RKAOM5.js";import{Ba as ge,Oa as Le,P as be,Pa as te,R as De,Sa as ne,ba as Ee,j as X,l as Y,p as Ie,r as ee}from"./chunk-SBTC2RNR.js";import{$b as G,Bc as E,Cc as h,Da as we,Db as f,Fb as o,Gb as W,Gc as L,Hb as $,Ia as s,Ib as A,Jb as le,Kb as k,L as j,Lb as S,Lc as O,Mc as Te,Na as P,O as q,Pb as se,Q as I,Rb as H,Sb as J,Tb as T,Ub as C,Vb as D,W as c,X as m,Y as ve,Ya as M,_b as de,ab as Q,ac as pe,bb as Z,cb as _,ec as U,fc as R,gc as K,hc as Se,ia as V,jb as g,kb as v,lb as w,nb as Ce,ob as ye,pb as l,qb as p,rb as d,sb as x,sc as B,wb as xe,xb as ke,yb as F,zb as b}from"./chunk-TFJQJAIM.js";var qe=`
    .p-avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: dt('avatar.width');
        height: dt('avatar.height');
        font-size: dt('avatar.font.size');
        background: dt('avatar.background');
        color: dt('avatar.color');
        border-radius: dt('avatar.border.radius');
    }

    .p-avatar-image {
        background: transparent;
    }

    .p-avatar-circle {
        border-radius: 50%;
    }

    .p-avatar-circle img {
        border-radius: 50%;
    }

    .p-avatar-icon {
        font-size: dt('avatar.icon.size');
        width: dt('avatar.icon.size');
        height: dt('avatar.icon.size');
    }

    .p-avatar img {
        width: 100%;
        height: 100%;
    }

    .p-avatar-lg {
        width: dt('avatar.lg.width');
        height: dt('avatar.lg.width');
        font-size: dt('avatar.lg.font.size');
    }

    .p-avatar-lg .p-avatar-icon {
        font-size: dt('avatar.lg.icon.size');
        width: dt('avatar.lg.icon.size');
        height: dt('avatar.lg.icon.size');
    }

    .p-avatar-xl {
        width: dt('avatar.xl.width');
        height: dt('avatar.xl.width');
        font-size: dt('avatar.xl.font.size');
    }

    .p-avatar-xl .p-avatar-icon {
        font-size: dt('avatar.xl.icon.size');
        width: dt('avatar.xl.icon.size');
        height: dt('avatar.xl.icon.size');
    }

    .p-avatar-group {
        display: flex;
        align-items: center;
    }

    .p-avatar-group .p-avatar + .p-avatar {
        margin-inline-start: dt('avatar.group.offset');
    }

    .p-avatar-group .p-avatar {
        border: 2px solid dt('avatar.group.border.color');
    }

    .p-avatar-group .p-avatar-lg + .p-avatar-lg {
        margin-inline-start: dt('avatar.lg.group.offset');
    }

    .p-avatar-group .p-avatar-xl + .p-avatar-xl {
        margin-inline-start: dt('avatar.xl.group.offset');
    }
`;var nt=["*"];function it(t,a){if(t&1&&(p(0,"span",3),C(1),d()),t&2){let e=o();T(e.cx("label")),l("pBind",e.ptm("label")),s(),D(e.label)}}function at(t,a){if(t&1&&x(0,"span",5),t&2){let e=o(2);T(e.icon),l("pBind",e.ptm("icon"))("ngClass",e.cx("icon"))}}function rt(t,a){if(t&1&&_(0,at,1,4,"span",4),t&2){let e=o(),i=se(5);l("ngIf",e.icon)("ngIfElse",i)}}function ot(t,a){if(t&1){let e=b();p(0,"img",7),f("error",function(n){c(e);let r=o(2);return m(r.imageError(n))}),d()}if(t&2){let e=o(2);l("pBind",e.ptm("image"))("src",e.image,we),g("aria-label",e.ariaLabel)}}function lt(t,a){if(t&1&&_(0,ot,1,3,"img",6),t&2){let e=o();l("ngIf",e.image)}}var st={root:({instance:t})=>["p-avatar p-component",{"p-avatar-image":t.image!=null,"p-avatar-circle":t.shape==="circle","p-avatar-lg":t.size==="large","p-avatar-xl":t.size==="xlarge"}],label:"p-avatar-label",icon:"p-avatar-icon"},Qe=(()=>{class t extends ne{name="avatar";style=qe;classes=st;static \u0275fac=(()=>{let e;return function(n){return(e||(e=V(t)))(n||t)}})();static \u0275prov=j({token:t,factory:t.\u0275fac})}return t})();var Ze=new q("AVATAR_INSTANCE"),vn=(()=>{class t extends ae{$pcAvatar=I(Ze,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(y,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}label;icon;image;size="normal";shape="square";styleClass;ariaLabel;ariaLabelledBy;onImageError=new P;_componentStyle=I(Qe);imageError(e){this.onImageError.emit(e)}static \u0275fac=(()=>{let e;return function(n){return(e||(e=V(t)))(n||t)}})();static \u0275cmp=M({type:t,selectors:[["p-avatar"]],hostVars:4,hostBindings:function(i,n){i&2&&(g("aria-label",n.ariaLabel)("aria-labelledby",n.ariaLabelledBy),T(n.cn(n.cx("root"),n.styleClass)))},inputs:{label:"label",icon:"icon",image:"image",size:"size",shape:"shape",styleClass:"styleClass",ariaLabel:"ariaLabel",ariaLabelledBy:"ariaLabelledBy"},outputs:{onImageError:"onImageError"},features:[U([Qe,{provide:Ze,useExisting:t},{provide:ie,useExisting:t}]),Z([y]),Q],ngContentSelectors:nt,decls:6,vars:2,consts:[["iconTemplate",""],["imageTemplate",""],[3,"pBind","class",4,"ngIf","ngIfElse"],[3,"pBind"],[3,"pBind","class","ngClass",4,"ngIf","ngIfElse"],[3,"pBind","ngClass"],[3,"pBind","src","error",4,"ngIf"],[3,"error","pBind","src"]],template:function(i,n){if(i&1&&(W(),$(0),_(1,it,2,4,"span",2)(2,rt,1,2,"ng-template",null,0,B)(4,lt,1,1,"ng-template",null,1,B)),i&2){let r=se(3);s(),l("ngIf",n.label)("ngIfElse",r)}},dependencies:[ee,X,Y,te,y],encapsulation:2,changeDetection:0})}return t})();var We=`
    .p-drawer {
        display: flex;
        flex-direction: column;
        transform: translate3d(0px, 0px, 0px);
        position: relative;
        transition: transform 0.3s;
        background: dt('drawer.background');
        color: dt('drawer.color');
        border: 1px solid dt('drawer.border.color');
        box-shadow: dt('drawer.shadow');
    }

    .p-drawer-content {
        overflow-y: auto;
        flex-grow: 1;
        padding: dt('drawer.content.padding');
    }

    .p-drawer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('drawer.header.padding');
    }

    .p-drawer-footer {
        padding: dt('drawer.footer.padding');
    }

    .p-drawer-title {
        font-weight: dt('drawer.title.font.weight');
        font-size: dt('drawer.title.font.size');
    }

    .p-drawer-full .p-drawer {
        transition: none;
        transform: none;
        width: 100vw !important;
        height: 100vh !important;
        max-height: 100%;
        top: 0px !important;
        left: 0px !important;
        border-width: 1px;
    }

    .p-drawer-left .p-drawer-enter-from,
    .p-drawer-left .p-drawer-leave-to {
        transform: translateX(-100%);
    }

    .p-drawer-right .p-drawer-enter-from,
    .p-drawer-right .p-drawer-leave-to {
        transform: translateX(100%);
    }

    .p-drawer-top .p-drawer-enter-from,
    .p-drawer-top .p-drawer-leave-to {
        transform: translateY(-100%);
    }

    .p-drawer-bottom .p-drawer-enter-from,
    .p-drawer-bottom .p-drawer-leave-to {
        transform: translateY(100%);
    }

    .p-drawer-full .p-drawer-enter-from,
    .p-drawer-full .p-drawer-leave-to {
        opacity: 0;
    }

    .p-drawer-full .p-drawer-enter-active,
    .p-drawer-full .p-drawer-leave-active {
        transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
    }

    .p-drawer-left .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-end-width: 1px;
    }

    .p-drawer-right .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-start-width: 1px;
    }

    .p-drawer-top .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-end-width: 1px;
    }

    .p-drawer-bottom .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-start-width: 1px;
    }

    .p-drawer-left .p-drawer-content,
    .p-drawer-right .p-drawer-content,
    .p-drawer-top .p-drawer-content,
    .p-drawer-bottom .p-drawer-content {
        width: 100%;
        height: 100%;
    }

    .p-drawer-open {
        display: flex;
    }

    .p-drawer-mask:dir(rtl) {
        flex-direction: row-reverse;
    }
`;var dt=["header"],pt=["footer"],ct=["content"],mt=["closeicon"],ut=["headless"],_t=["container"],ft=["closeButton"],bt=["*"],gt=(t,a)=>({transform:t,transition:a}),ht=t=>({value:"visible",params:t});function vt(t,a){t&1&&F(0)}function wt(t,a){if(t&1&&_(0,vt,1,0,"ng-container",4),t&2){let e=o(2);l("ngTemplateOutlet",e.headlessTemplate||e._headlessTemplate)}}function Ct(t,a){t&1&&F(0)}function yt(t,a){if(t&1&&(p(0,"div",9),C(1),d()),t&2){let e=o(3);T(e.cx("title")),l("pBind",e.ptm("title")),s(),D(e.header)}}function xt(t,a){t&1&&(ve(),x(0,"svg",12)),t&2&&g("data-pc-section","closeicon")}function kt(t,a){}function St(t,a){t&1&&_(0,kt,0,0,"ng-template")}function Tt(t,a){if(t&1&&_(0,xt,1,1,"svg",11)(1,St,1,0,null,4),t&2){let e=o(4);l("ngIf",!e.closeIconTemplate&&!e._closeIconTemplate),s(),l("ngTemplateOutlet",e.closeIconTemplate||e._closeIconTemplate)}}function It(t,a){if(t&1){let e=b();p(0,"p-button",10),f("onClick",function(n){c(e);let r=o(3);return m(r.close(n))})("keydown.enter",function(n){c(e);let r=o(3);return m(r.close(n))}),_(1,Tt,2,2,"ng-template",null,1,B),d()}if(t&2){let e=o(3);l("pt",e.ptm("pcCloseButton"))("ngClass",e.cx("pcCloseButton"))("buttonProps",e.closeButtonProps)("ariaLabel",e.ariaCloseLabel),g("data-pc-group-section","iconcontainer")}}function Mt(t,a){t&1&&F(0)}function Dt(t,a){t&1&&F(0)}function Et(t,a){if(t&1&&(xe(0),p(1,"div",5),_(2,Dt,1,0,"ng-container",4),d(),ke()),t&2){let e=o(3);s(),l("pBind",e.ptm("footer"))("ngClass",e.cx("footer")),g("data-pc-section","footer"),s(),l("ngTemplateOutlet",e.footerTemplate||e._footerTemplate)}}function Lt(t,a){if(t&1&&(p(0,"div",5),_(1,Ct,1,0,"ng-container",4)(2,yt,2,4,"div",6)(3,It,3,5,"p-button",7),d(),p(4,"div",5),$(5),_(6,Mt,1,0,"ng-container",4),d(),_(7,Et,3,4,"ng-container",8)),t&2){let e=o(2);l("pBind",e.ptm("header"))("ngClass",e.cx("header")),g("data-pc-section","header"),s(),l("ngTemplateOutlet",e.headerTemplate||e._headerTemplate),s(),l("ngIf",e.header),s(),l("ngIf",e.showCloseIcon&&e.closable),s(),l("pBind",e.ptm("content"))("ngClass",e.cx("content")),g("data-pc-section","content"),s(2),l("ngTemplateOutlet",e.contentTemplate||e._contentTemplate),s(),l("ngIf",e.footerTemplate||e._footerTemplate)}}function Ot(t,a){if(t&1){let e=b();p(0,"div",3,0),f("@panelState.start",function(n){c(e);let r=o();return m(r.onAnimationStart(n))})("@panelState.done",function(n){c(e);let r=o();return m(r.onAnimationEnd(n))})("keydown",function(n){c(e);let r=o();return m(r.onKeyDown(n))}),v(2,wt,1,1,"ng-container")(3,Lt,8,11),d()}if(t&2){let e=o();J(e.style),T(e.cn(e.cx("root"),e.styleClass)),l("pBind",e.ptm("root"))("@panelState",K(10,ht,Se(7,gt,e.transformOptions,e.transitionOptions))),s(2),w(e.headlessTemplate||e._headlessTemplate?2:3)}}var At=`
    ${We}

    /** For PrimeNG **/
    .p-drawer {
        position: fixed;
        display: flex;
        flex-direction: column;
    }

    .p-drawer-left {
        top: 0;
        left: 0;
        width: 20rem;
        height: 100%;
    }

    .p-drawer-right {
        top: 0;
        right: 0;
        width: 20rem;
        height: 100%;
    }

    .p-drawer-top {
        top: 0;
        left: 0;
        width: 100%;
        height: 10rem;
    }

    .p-drawer-bottom {
        bottom: 0;
        left: 0;
        width: 100%;
        height: 10rem;
    }

    .p-drawer-full {
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        -webkit-transition: none;
        transition: none;
    }

    .p-overlay-mask-enter {
        animation: p-overlay-mask-enter-animation 150ms forwards;
    }

    .p-overlay-mask-leave {
        animation: p-overlay-mask-leave-animation 150ms forwards;
    }

    @keyframes p-overlay-mask-enter-animation {
        from {
            background-color: transparent;
        }
        to {
            background-color: rgba(0, 0, 0, 0.4);
        }
    }
    @keyframes p-overlay-mask-leave-animation {
        from {
            background-color: rgba(0, 0, 0, 0.4);
        }
        to {
            background-color: transparent;
        }
    }
`,Bt={mask:({instance:t})=>["p-drawer-mask",{"p-overlay-mask p-overlay-mask-enter":t.modal},{"p-drawer-full":t.fullScreen}],root:({instance:t})=>["p-drawer p-component",{"p-drawer-full":t.fullScreen,"p-drawer-open":t.visible},`p-drawer-${t.position}`],header:"p-drawer-header",title:"p-drawer-title",pcCloseButton:"p-drawer-close-button",content:"p-drawer-content",footer:"p-drawer-footer"},$e=(()=>{class t extends ne{name="drawer";style=At;classes=Bt;static \u0275fac=(()=>{let e;return function(n){return(e||(e=V(t)))(n||t)}})();static \u0275prov=j({token:t,factory:t.\u0275fac})}return t})();var He=new q("DRAWER_INSTANCE"),Vt=_e([me({transform:"{{transform}}",opacity:0}),ce("{{transition}}")]),Pt=_e([ce("{{transition}}",me({transform:"{{transform}}",opacity:0}))]),Ge="translate3d(-100%, 0px, 0px)",Ue=(()=>{class t extends ae{$pcDrawer=I(He,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(y,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm("host"))}appendTo="body";blockScroll=!1;style;styleClass;ariaCloseLabel;autoZIndex=!0;baseZIndex=0;modal=!0;closeButtonProps={severity:"secondary",text:!0,rounded:!0};dismissible=!0;showCloseIcon=!0;closeOnEscape=!0;transitionOptions="150ms cubic-bezier(0, 0, 0.2, 1)";get visible(){return this._visible??!1}set visible(e){this._visible=e}get position(){return this._position}set position(e){if(this._position=e,e==="full"){this.transformOptions="none";return}switch(e){case"left":this.transformOptions="translate3d(-100%, 0px, 0px)";break;case"right":this.transformOptions="translate3d(100%, 0px, 0px)";break;case"bottom":this.transformOptions="translate3d(0px, 100%, 0px)";break;case"top":this.transformOptions="translate3d(0px, -100%, 0px)";break}}get fullScreen(){return this._fullScreen}set fullScreen(e){this._fullScreen=e,e===!0?this.transformOptions="none":this.transformOptions=Ge}header;maskStyle;closable=!0;onShow=new P;onHide=new P;visibleChange=new P;containerViewChild;closeButtonViewChild;initialized;_visible;_position="left";_fullScreen=!1;container;transformOptions=Ge;mask;maskClickListener;documentEscapeListener;animationEndListener;_componentStyle=I($e);onAfterViewInit(){this.initialized=!0}headerTemplate;footerTemplate;contentTemplate;closeIconTemplate;headlessTemplate;_headerTemplate;_footerTemplate;_contentTemplate;_closeIconTemplate;_headlessTemplate;templates;onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case"content":this._contentTemplate=e.template;break;case"header":this._headerTemplate=e.template;break;case"footer":this._footerTemplate=e.template;break;case"closeicon":this._closeIconTemplate=e.template;break;case"headless":this._headlessTemplate=e.template;break;default:this._contentTemplate=e.template;break}})}onKeyDown(e){e.code==="Escape"&&this.hide(!1)}show(){this.container?.setAttribute(this.$attrSelector,""),this.autoZIndex&&z.set("modal",this.container,this.baseZIndex||this.config.zIndex.modal),this.modal&&this.enableModality(),this.onShow.emit({}),this.visibleChange.emit(!0)}hide(e=!0){e&&this.onHide.emit({}),this.modal&&this.disableModality()}close(e){this.hide(),this.visibleChange.emit(!1),e.preventDefault()}enableModality(){let e=this.document.querySelectorAll(".p-drawer-open"),i=e.length,n=i==1?String(parseInt(this.container.style.zIndex)-1):String(parseInt(e[i-1].style.zIndex)-1);this.mask||(this.mask=this.renderer.createElement("div"),this.mask&&(ge(this.mask,"style",this.getMaskStyle()),ge(this.mask,"style",`z-index: ${n}`),be(this.mask,this.cx("mask"))),this.dismissible&&(this.maskClickListener=this.renderer.listen(this.mask,"click",r=>{this.dismissible&&this.close(r)})),this.renderer.appendChild(this.document.body,this.mask),this.blockScroll&&Ve())}getMaskStyle(){return this.maskStyle?Object.entries(this.maskStyle).map(([e,i])=>`${e}: ${i}`).join("; "):""}disableModality(){this.mask&&(De(this.mask,"p-overlay-mask-enter"),be(this.mask,"p-overlay-mask-leave"),this.animationEndListener=this.renderer.listen(this.mask,"animationend",this.destroyModal.bind(this)))}destroyModal(){this.unbindMaskClickListener(),this.mask&&this.renderer.removeChild(this.document.body,this.mask),this.blockScroll&&Pe(),this.unbindAnimationEndListener(),this.mask=null}onAnimationStart(e){e.toState==="visible"&&(this.container=e.element,this.appendContainer(),this.show(),this.closeOnEscape&&this.bindDocumentEscapeListener())}onAnimationEnd(e){e.toState==="void"&&(this.hide(!1),z.clear(this.container),this.unbindGlobalListeners())}appendContainer(){this.appendTo&&(this.appendTo==="body"&&this.container?this.renderer.appendChild(this.document.body,this.container):this.container&&Ee(this.appendTo,this.container))}bindDocumentEscapeListener(){let e=this.el?this.el.nativeElement.ownerDocument:this.document;this.documentEscapeListener=this.renderer.listen(e,"keydown",i=>{i.which==27&&parseInt(this.container.style.zIndex)===z.get(this.container)&&this.close(i)})}unbindDocumentEscapeListener(){this.documentEscapeListener&&(this.documentEscapeListener(),this.documentEscapeListener=null)}unbindMaskClickListener(){this.maskClickListener&&(this.maskClickListener(),this.maskClickListener=null)}unbindGlobalListeners(){this.unbindMaskClickListener(),this.unbindDocumentEscapeListener()}unbindAnimationEndListener(){this.animationEndListener&&this.mask&&(this.animationEndListener(),this.animationEndListener=null)}onDestroy(){this.initialized=!1,this.visible&&this.modal&&this.destroyModal(),this.appendTo&&this.container&&this.renderer.appendChild(this.el.nativeElement,this.container),this.container&&this.autoZIndex&&z.clear(this.container),this.container=null,this.unbindGlobalListeners(),this.unbindAnimationEndListener()}static \u0275fac=(()=>{let e;return function(n){return(e||(e=V(t)))(n||t)}})();static \u0275cmp=M({type:t,selectors:[["p-drawer"]],contentQueries:function(i,n,r){if(i&1&&(A(r,dt,4),A(r,pt,4),A(r,ct,4),A(r,mt,4),A(r,ut,4),A(r,Le,4)),i&2){let u;k(u=S())&&(n.headerTemplate=u.first),k(u=S())&&(n.footerTemplate=u.first),k(u=S())&&(n.contentTemplate=u.first),k(u=S())&&(n.closeIconTemplate=u.first),k(u=S())&&(n.headlessTemplate=u.first),k(u=S())&&(n.templates=u)}},viewQuery:function(i,n){if(i&1&&(le(_t,5),le(ft,5)),i&2){let r;k(r=S())&&(n.containerViewChild=r.first),k(r=S())&&(n.closeButtonViewChild=r.first)}},inputs:{appendTo:"appendTo",blockScroll:[2,"blockScroll","blockScroll",O],style:"style",styleClass:"styleClass",ariaCloseLabel:"ariaCloseLabel",autoZIndex:[2,"autoZIndex","autoZIndex",O],baseZIndex:[2,"baseZIndex","baseZIndex",Te],modal:[2,"modal","modal",O],closeButtonProps:"closeButtonProps",dismissible:[2,"dismissible","dismissible",O],showCloseIcon:[2,"showCloseIcon","showCloseIcon",O],closeOnEscape:[2,"closeOnEscape","closeOnEscape",O],transitionOptions:"transitionOptions",visible:"visible",position:"position",fullScreen:"fullScreen",header:"header",maskStyle:"maskStyle",closable:[2,"closable","closable",O]},outputs:{onShow:"onShow",onHide:"onHide",visibleChange:"visibleChange"},features:[U([$e,{provide:He,useExisting:t},{provide:ie,useExisting:t}]),Z([y]),Q],ngContentSelectors:bt,decls:1,vars:1,consts:[["container",""],["icon",""],["role","complementary","pFocusTrap","",3,"pBind","class","style","keydown",4,"ngIf"],["role","complementary","pFocusTrap","",3,"keydown","pBind"],[4,"ngTemplateOutlet"],[3,"pBind","ngClass"],[3,"pBind","class",4,"ngIf"],[3,"pt","ngClass","buttonProps","ariaLabel","onClick","keydown.enter",4,"ngIf"],[4,"ngIf"],[3,"pBind"],[3,"onClick","keydown.enter","pt","ngClass","buttonProps","ariaLabel"],["data-p-icon","times",4,"ngIf"],["data-p-icon","times"]],template:function(i,n){i&1&&(W(),_(0,Ot,4,12,"div",2)),i&2&&l("ngIf",n.visible)},dependencies:[ee,X,Y,Ie,N,Je,te,y,ze,Re],encapsulation:2,data:{animation:[Me("panelState",[ue("void => visible",[fe(Vt)]),ue("visible => void",[fe(Pt)])])]},changeDetection:0})}return t})();var Ft=()=>({width:"100%"}),Rt=(t,a)=>a.id;function zt(t,a){if(t&1&&(p(0,"span"),C(1),d()),t&2){let e=o();s(),D(e.brandLabel())}}function jt(t,a){if(t&1){let e=b();p(0,"p-button",15),f("onClick",function(){c(e);let n=o();return m(n.collapsed.set(!n.collapsed()))}),d()}if(t&2){let e=o();l("icon",e.collapsed()?"pi pi-chevron-right":"pi pi-chevron-left")("ariaLabel",e.collapsed()?"Expandir men\xFA JNE":"Contraer men\xFA JNE")("rounded",!0)}}function qt(t,a){if(t&1){let e=b();p(0,"p-button",16),f("onClick",function(){c(e);let n=o();return m(n.collapsed.set(!1))}),d()}t&2&&l("fluid",!0)}function Qt(t,a){if(t&1){let e=b();p(0,"p-select",17),f("ngModelChange",function(n){c(e);let r=o();return m(r.role.set(n))}),d()}if(t&2){let e=o();J(R(4,Ft)),l("options",e.roles())("ngModel",e.role())}}function Zt(t,a){if(t&1&&x(0,"i",20),t&2){let e=o().$implicit;T(e.icon)}}function Wt(t,a){if(t&1&&(p(0,"span"),C(1),d()),t&2){let e=o().$implicit;s(),D(e.label)}}function $t(t,a){if(t&1){let e=b();p(0,"button",18),f("click",function(){let n=c(e).$implicit,r=o();return m(r.selectItem(n))}),v(1,Zt,1,2,"i",19)(2,Wt,2,1,"span"),d()}if(t&2){let e=a.$implicit,i=o();H("sidebar-link-active",i.activeItem()===e.id),l("pTooltip",e.label)("tooltipDisabled",!i.collapsed()),g("aria-current",i.activeItem()===e.id?"page":null)("aria-label",e.label),s(),w(i.collapsed()?1:2)}}function Ht(t,a){t&1&&x(0,"i",11)}function Gt(t,a){t&1&&(p(0,"span"),C(1,"Ayuda y soporte"),d())}function Ut(t,a){t&1&&x(0,"i",13)}function Kt(t,a){t&1&&(p(0,"span"),C(1,"Cerrar sesi\xF3n"),d())}function Xt(t,a){if(t&1&&(p(0,"small",14),C(1),d()),t&2){let e=o();s(),D(e.footerLabel())}}var oe=class t{items=h.required();roles=h.required();role=L("administrador");activeItem=L("usuarios");collapsed=L(!1);collapsible=h(!0);brandLabel=h("PLATAFORMA VIRTUAL");footerLabel=h("JNE \xB7 Administraci\xF3n");itemSelected=E();supportRequested=E();signOutRequested=E();selectItem(a){this.activeItem.set(a.id),this.itemSelected.emit(a)}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=M({type:t,selectors:[["app-jne-sidebar"]],hostVars:2,hostBindings:function(e,i){e&2&&H("is-collapsed",i.collapsed())},inputs:{items:[1,"items"],roles:[1,"roles"],role:[1,"role"],activeItem:[1,"activeItem"],collapsed:[1,"collapsed"],collapsible:[1,"collapsible"],brandLabel:[1,"brandLabel"],footerLabel:[1,"footerLabel"]},outputs:{role:"roleChange",activeItem:"activeItemChange",collapsed:"collapsedChange",itemSelected:"itemSelected",supportRequested:"supportRequested",signOutRequested:"signOutRequested"},decls:19,vars:11,consts:[["aria-label","Navegaci\xF3n del Aula Virtual JNE",1,"jne-sidebar"],[1,"sidebar-brand"],["src","assets/images/logos/jne.png","alt","Jurado Nacional de Elecciones"],["size","small",1,"sidebar-toggle",3,"icon","ariaLabel","rounded"],[1,"sidebar-role"],["icon","pi pi-user","ariaLabel","Expandir men\xFA para cambiar de perfil","variant","text","pTooltip","Cambiar perfil","tooltipPosition","right",3,"fluid"],["optionLabel","label","optionValue","id","ariaLabel","Perfil de navegaci\xF3n","appendTo","body",3,"options","ngModel","style"],["aria-label","Secciones de la plataforma",1,"sidebar-menu"],["pButton","","type","button","variant","text","tooltipPosition","right",1,"sidebar-link",3,"sidebar-link-active","pTooltip","tooltipDisabled"],[1,"sidebar-footer"],["pButton","","type","button","variant","text","aria-label","Ayuda y soporte","pTooltip","Ayuda y soporte","tooltipPosition","right",1,"sidebar-link",3,"click","tooltipDisabled"],["aria-hidden","true",1,"pi","pi-question-circle"],["pButton","","type","button","variant","text","aria-label","Cerrar sesi\xF3n","pTooltip","Cerrar sesi\xF3n","tooltipPosition","right",1,"sidebar-link","sidebar-signout",3,"click","tooltipDisabled"],["aria-hidden","true",1,"pi","pi-sign-out"],[1,"sidebar-caption"],["size","small",1,"sidebar-toggle",3,"onClick","icon","ariaLabel","rounded"],["icon","pi pi-user","ariaLabel","Expandir men\xFA para cambiar de perfil","variant","text","pTooltip","Cambiar perfil","tooltipPosition","right",3,"onClick","fluid"],["optionLabel","label","optionValue","id","ariaLabel","Perfil de navegaci\xF3n","appendTo","body",3,"ngModelChange","options","ngModel"],["pButton","","type","button","variant","text","tooltipPosition","right",1,"sidebar-link",3,"click","pTooltip","tooltipDisabled"],["aria-hidden","true",3,"class"],["aria-hidden","true"]],template:function(e,i){e&1&&(p(0,"aside",0)(1,"header",1),x(2,"img",2),v(3,zt,2,1,"span"),d(),v(4,jt,1,3,"p-button",3),p(5,"div",4),v(6,qt,1,1,"p-button",5)(7,Qt,1,5,"p-select",6),d(),p(8,"nav",7),Ce(9,$t,3,7,"button",8,Rt),d(),p(11,"footer",9)(12,"button",10),f("click",function(){return i.supportRequested.emit()}),v(13,Ht,1,0,"i",11)(14,Gt,2,0,"span"),d(),p(15,"button",12),f("click",function(){return i.signOutRequested.emit()}),v(16,Ut,1,0,"i",13)(17,Kt,2,0,"span"),d(),v(18,Xt,2,1,"small",14),d()()),e&2&&(s(3),w(i.collapsed()?-1:3),s(),w(i.collapsible()?4:-1),s(2),w(i.collapsed()?6:7),s(3),ye(i.items()),s(3),H("sidebar-link-active",i.activeItem()==="soporte"),l("tooltipDisabled",!i.collapsed()),g("aria-current",i.activeItem()==="soporte"?"page":null),s(),w(i.collapsed()?13:14),s(2),l("tooltipDisabled",!i.collapsed()),s(),w(i.collapsed()?16:17),s(2),w(!i.collapsed()&&i.footerLabel()?18:-1))},dependencies:[Be,Oe,Ae,re,Ne,N,je,Fe],styles:["[_nghost-%COMP%]{display:block;width:18rem;max-width:100%;height:100%;flex-shrink:0;transition:width .18s ease}.is-collapsed[_nghost-%COMP%]{width:5rem}.jne-sidebar[_ngcontent-%COMP%]{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;padding:1.25rem 1rem 1.5rem;border:1px solid #e5e5e5;background:#fff;color:#666;font:inherit}.sidebar-brand[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;flex-shrink:0;gap:1.5rem;padding:.5rem 0 1.75rem}.sidebar-brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{display:block;width:5rem;height:5rem;object-fit:contain;max-width:100%}.sidebar-brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:.75rem;font-weight:600}.sidebar-toggle[_ngcontent-%COMP%]{position:absolute;top:7.25rem;right:-1rem;z-index:1}.sidebar-role[_ngcontent-%COMP%]{margin:0 .25rem .5rem;flex-shrink:0}.sidebar-menu[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem;overflow:auto;min-height:0;flex:1}.sidebar-link.p-button[_ngcontent-%COMP%]{display:flex;justify-content:flex-start;width:100%;min-height:3rem;padding:.875rem 1rem;border:0;border-radius:8px;background:transparent;color:#666;font:inherit;font-weight:400;text-align:start;overflow-wrap:anywhere}.sidebar-link.p-button[_ngcontent-%COMP%]:hover{background:#f7f7f8;color:#252525}.sidebar-link.p-button.sidebar-link-active[_ngcontent-%COMP%]{background:var(--p-primary-50);color:var(--p-primary-700);font-weight:600}.sidebar-link.p-button[_ngcontent-%COMP%]:focus-visible{outline:2px solid #07678d;outline-offset:-2px}.sidebar-link.p-button.sidebar-signout[_ngcontent-%COMP%]{color:var(--p-primary-700)}.sidebar-footer[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem;padding-top:1.5rem;flex-shrink:0}.sidebar-caption[_ngcontent-%COMP%]{display:block;padding:1.25rem 1rem 0;color:#666;font-size:.8125rem}.is-collapsed[_nghost-%COMP%]   .jne-sidebar[_ngcontent-%COMP%]{padding-inline:.5rem}.is-collapsed[_nghost-%COMP%]   .sidebar-link[_ngcontent-%COMP%]{justify-content:center;padding-inline:.5rem}.is-collapsed[_nghost-%COMP%]   .sidebar-toggle[_ngcontent-%COMP%]{top:6rem}@media(prefers-reduced-motion:reduce){[_nghost-%COMP%]{transition:none}}"],changeDetection:0})};var Yt=()=>({width:"20rem",maxWidth:"100vw"}),en=()=>({"aria-label":"Men\xFA m\xF3vil del Aula Virtual JNE"}),tn=t=>({root:t});function nn(t,a){if(t&1){let e=b();p(0,"div",2)(1,"p-button",3),f("onClick",function(){c(e);let n=o();return m(n.visible.set(!1))}),d(),p(2,"app-jne-sidebar",4),pe("roleChange",function(n){c(e);let r=o();return G(r.role,n)||(r.role=n),m(n)})("activeItemChange",function(n){c(e);let r=o();return G(r.activeItem,n)||(r.activeItem=n),m(n)}),f("itemSelected",function(n){c(e);let r=o();return m(r.selectItem(n))})("supportRequested",function(){c(e);let n=o();return n.visible.set(!1),m(n.supportRequested.emit())})("signOutRequested",function(){c(e);let n=o();return n.visible.set(!1),m(n.signOutRequested.emit())}),d()()}if(t&2){let e=o();s(),l("rounded",!0),s(),l("items",e.items())("roles",e.roles()),de("role",e.role)("activeItem",e.activeItem),l("collapsible",!1)("brandLabel",e.brandLabel())("footerLabel",e.footerLabel())}}var Ke=class t{visible=L(!1);items=h.required();roles=h.required();role=L("administrador");activeItem=L("usuarios");brandLabel=h("PLATAFORMA VIRTUAL");footerLabel=h("JNE \xB7 Administraci\xF3n");itemSelected=E();supportRequested=E();signOutRequested=E();selectItem(a){this.visible.set(!1),this.itemSelected.emit(a)}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=M({type:t,selectors:[["app-jne-sidebar-drawer"]],inputs:{visible:[1,"visible"],items:[1,"items"],roles:[1,"roles"],role:[1,"role"],activeItem:[1,"activeItem"],brandLabel:[1,"brandLabel"],footerLabel:[1,"footerLabel"]},outputs:{visible:"visibleChange",role:"roleChange",activeItem:"activeItemChange",itemSelected:"itemSelected",supportRequested:"supportRequested",signOutRequested:"signOutRequested"},decls:3,vars:10,consts:[["headless",""],[3,"visibleChange","visible","modal","blockScroll","pt"],[1,"mobile-sidebar"],["icon","pi pi-times","variant","text","ariaLabel","Cerrar men\xFA JNE","size","small",1,"mobile-close",3,"onClick","rounded"],[3,"roleChange","activeItemChange","itemSelected","supportRequested","signOutRequested","items","roles","role","activeItem","collapsible","brandLabel","footerLabel"]],template:function(e,i){if(e&1){let n=b();p(0,"p-drawer",1),pe("visibleChange",function(u){return c(n),G(i.visible,u)||(i.visible=u),m(u)}),_(1,nn,3,8,"ng-template",null,0,B),d()}e&2&&(J(R(6,Yt)),de("visible",i.visible),l("modal",!0)("blockScroll",!0)("pt",K(8,tn,R(7,en))))},dependencies:[Ue,re,N,oe],styles:[".mobile-sidebar[_ngcontent-%COMP%]{position:relative;height:100%;min-height:0}.mobile-close[_ngcontent-%COMP%]{position:absolute;top:.5rem;right:.5rem;z-index:1}app-jne-sidebar[_ngcontent-%COMP%]{width:100%}"],changeDetection:0})};export{vn as a,Ue as b,oe as c,Ke as d};
