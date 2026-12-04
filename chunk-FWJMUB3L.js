import{i as Ze}from"./chunk-XZNEV3I3.js";import{a as ze,d as j,e as qe,g as Qe,h as $e}from"./chunk-CKG3VD7I.js";import{c as Oe,d as ue,f as _e,h as be,i as fe,j as he}from"./chunk-36JN3LZY.js";import{f as Pe,i as Je,u as Fe}from"./chunk-OOSSFYMH.js";import{b as ie,c as ae,e as Ne,f as Re,i as S,t as je,u as N,v as re}from"./chunk-JFS6VP43.js";import{F as Ve,da as ve,qa as Be,r as ge,ra as te,t as Ae,ua as ne}from"./chunk-AQC3J55R.js";import{j as X,l as Y,p as Le,r as ee}from"./chunk-UV2WXM36.js";import{$ as m,$b as x,Db as Se,Eb as ke,Fb as R,Gb as h,Ha as ye,Ic as E,Jc as g,Kb as b,Ma as l,Mb as r,Nb as G,Nc as L,Ob as W,P as q,Pb as A,Qb as de,Ra as P,Rb as k,S as Q,Sb as T,Sc as O,Tc as Ee,U as D,Wb as pe,Yb as J,Zb as F,_ as c,_b as y,aa as we,ab as M,ac as I,eb as $,fb as Z,fc as ce,gb as _,gc as H,ha as xe,hc as me,ic as Te,jc as Ie,kc as De,lc as U,ma as B,mc as z,nc as K,oc as Me,qb as f,rb as v,sb as C,ub as le,vb as se,wb as s,xb as d,yb as p,zb as w,zc as V}from"./chunk-DOP7W2VP.js";var Ge=`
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
`;var lt=["*"];function st(t,a){if(t&1&&(d(0,"span",3),x(1),p()),t&2){let e=r();y(e.cx("label")),s("pBind",e.ptm("label")),l(),I(e.label)}}function dt(t,a){if(t&1&&w(0,"span",5),t&2){let e=r(2);y(e.icon),s("pBind",e.ptm("icon"))("ngClass",e.cx("icon"))}}function pt(t,a){if(t&1&&_(0,dt,1,4,"span",4),t&2){let e=r(),n=pe(5);s("ngIf",e.icon)("ngIfElse",n)}}function ct(t,a){if(t&1){let e=h();d(0,"img",7),b("error",function(i){c(e);let o=r(2);return m(o.imageError(i))}),p()}if(t&2){let e=r(2);s("pBind",e.ptm("image"))("src",e.image,ye),f("aria-label",e.ariaLabel)}}function mt(t,a){if(t&1&&_(0,ct,1,3,"img",6),t&2){let e=r();s("ngIf",e.image)}}var ut={root:({instance:t})=>["p-avatar p-component",{"p-avatar-image":t.image!=null,"p-avatar-circle":t.shape==="circle","p-avatar-lg":t.size==="large","p-avatar-xl":t.size==="xlarge"}],label:"p-avatar-label",icon:"p-avatar-icon"},We=(()=>{class t extends ne{name="avatar";style=Ge;classes=ut;static \u0275fac=(()=>{let e;return function(i){return(e||(e=B(t)))(i||t)}})();static \u0275prov=q({token:t,factory:t.\u0275fac})}return t})();var He=new Q("AVATAR_INSTANCE"),Tn=(()=>{class t extends ae{$pcAvatar=D(He,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=D(S,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}label;icon;image;size="normal";shape="square";styleClass;ariaLabel;ariaLabelledBy;onImageError=new P;_componentStyle=D(We);imageError(e){this.onImageError.emit(e)}static \u0275fac=(()=>{let e;return function(i){return(e||(e=B(t)))(i||t)}})();static \u0275cmp=M({type:t,selectors:[["p-avatar"]],hostVars:4,hostBindings:function(n,i){n&2&&(f("aria-label",i.ariaLabel)("aria-labelledby",i.ariaLabelledBy),y(i.cn(i.cx("root"),i.styleClass)))},inputs:{label:"label",icon:"icon",image:"image",size:"size",shape:"shape",styleClass:"styleClass",ariaLabel:"ariaLabel",ariaLabelledBy:"ariaLabelledBy"},outputs:{onImageError:"onImageError"},features:[U([We,{provide:He,useExisting:t},{provide:ie,useExisting:t}]),Z([S]),$],ngContentSelectors:lt,decls:6,vars:2,consts:[["iconTemplate",""],["imageTemplate",""],[3,"pBind","class",4,"ngIf","ngIfElse"],[3,"pBind"],[3,"pBind","class","ngClass",4,"ngIf","ngIfElse"],[3,"pBind","ngClass"],[3,"pBind","src","error",4,"ngIf"],[3,"error","pBind","src"]],template:function(n,i){if(n&1&&(G(),W(0),_(1,st,2,4,"span",2)(2,pt,1,2,"ng-template",null,0,V)(4,mt,1,1,"ng-template",null,1,V)),n&2){let o=pe(3);l(),s("ngIf",i.label)("ngIfElse",o)}},dependencies:[ee,X,Y,te,S],encapsulation:2,changeDetection:0})}return t})();var ft=()=>({width:"100%"}),Ue=(t,a)=>a.id;function ht(t,a){if(t&1&&(d(0,"span"),x(1),p()),t&2){let e=r();l(),I(e.brandLabel())}}function gt(t,a){if(t&1){let e=h();d(0,"p-button",14),b("onClick",function(){c(e);let i=r();return m(i.collapsed.set(!i.collapsed()))}),p()}if(t&2){let e=r();s("icon",e.collapsed()?"pi pi-chevron-right":"pi pi-chevron-left")("ariaLabel",e.collapsed()?"Expandir men\xFA JNE":"Contraer men\xFA JNE")("rounded",!0)}}function vt(t,a){if(t&1){let e=h();d(0,"p-button",15),b("onClick",function(){c(e);let i=r();return m(i.collapsed.set(!1))}),p()}t&2&&s("fluid",!0)}function Ct(t,a){if(t&1){let e=h();d(0,"p-select",16),b("ngModelChange",function(i){c(e);let o=r();return m(o.role.set(i))}),p()}if(t&2){let e=r();F(z(5,ft)),s("options",e.roles())("disabled",e.roleSwitchDisabled()||e.roles().length<2)("ngModel",e.role())}}function wt(t,a){if(t&1&&w(0,"i",20),t&2){let e=r().$implicit;y(e.icon)}}function xt(t,a){if(t&1&&w(0,"i",22),t&2){let e=r(2).$implicit,n=r();J("pi-chevron-down",n.groupExpanded(e))("pi-chevron-right",!n.groupExpanded(e))}}function yt(t,a){if(t&1&&(d(0,"span"),x(1),p(),v(2,xt,1,4,"i",21)),t&2){let e=r().$implicit,n=De(0);l(),I(e.label),l(),C(n?2:-1)}}function St(t,a){if(t&1){let e=h();d(0,"li")(1,"button",23),b("click",function(){let i=c(e).$implicit,o=r(3);return m(o.selectItem(i))}),w(2,"i",20),d(3,"span"),x(4),p()()()}if(t&2){let e=a.$implicit,n=r(3);l(),J("sidebar-link-active",n.activeItem()===e.id),s("text",!0),f("aria-current",n.activeItem()===e.id?"page":null),l(),y(e.icon),l(2),I(e.label)}}function kt(t,a){if(t&1&&(d(0,"ul",19),le(1,St,5,7,"li",null,Ue),p()),t&2){let e=r().$implicit;f("aria-label",e.label),l(),se(e.children)}}function Tt(t,a){if(t&1){let e=h();Te(0),d(1,"button",17),b("click",function(){let i=c(e).$implicit,o=r();return m(o.activateItem(i))}),v(2,wt,1,2,"i",18)(3,yt,3,2),p(),v(4,kt,3,1,"ul",19)}if(t&2){let e=a.$implicit,n=r(),i=Ie(!!(e.children!=null&&e.children.length));l(),J("sidebar-link-active",n.activeItem()===e.id||n.hasActiveChild(e)),s("pTooltip",e.label)("tooltipDisabled",!n.collapsed()),f("aria-expanded",i?n.groupExpanded(e):null)("aria-current",n.activeItem()===e.id?"page":null)("aria-label",e.label),l(),C(n.collapsed()?2:3),l(2),C(i&&n.groupExpanded(e)?4:-1)}}function It(t,a){t&1&&w(0,"i",10)}function Dt(t,a){t&1&&(d(0,"span"),x(1,"Ayuda y soporte"),p())}function Mt(t,a){t&1&&w(0,"i",12)}function Et(t,a){t&1&&(d(0,"span"),x(1,"Cerrar sesi\xF3n"),p())}function Lt(t,a){if(t&1&&(d(0,"small",13),x(1),p()),t&2){let e=r();l(),I(e.footerLabel())}}var oe=class t{items=g.required();roles=g.required();role=L("administrador");roleSwitchDisabled=g(!1);activeItem=L("usuarios");collapsed=L(!1);collapsible=g(!0);brandLabel=g("PLATAFORMA VIRTUAL");footerLabel=g("JNE \xB7 Administraci\xF3n");itemSelected=E();supportRequested=E();signOutRequested=E();expandedGroups=xe(new Map);groupExpanded(a){return!this.collapsed()&&(this.expandedGroups().get(a.id)??this.hasActiveChild(a))}hasActiveChild(a){return a.children?.some(e=>e.id===this.activeItem())??!1}activateItem(a){if(!a.children?.length){this.selectItem(a);return}let e=!this.groupExpanded(a);this.collapsed.set(!1),this.expandedGroups.update(n=>new Map(n).set(a.id,e))}selectItem(a){this.activeItem.set(a.id),this.itemSelected.emit(a)}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=M({type:t,selectors:[["app-jne-sidebar"]],hostVars:2,hostBindings:function(e,n){e&2&&J("is-collapsed",n.collapsed())},inputs:{items:[1,"items"],roles:[1,"roles"],role:[1,"role"],roleSwitchDisabled:[1,"roleSwitchDisabled"],activeItem:[1,"activeItem"],collapsed:[1,"collapsed"],collapsible:[1,"collapsible"],brandLabel:[1,"brandLabel"],footerLabel:[1,"footerLabel"]},outputs:{role:"roleChange",activeItem:"activeItemChange",collapsed:"collapsedChange",itemSelected:"itemSelected",supportRequested:"supportRequested",signOutRequested:"signOutRequested"},decls:19,vars:11,consts:[["aria-label","Navegaci\xF3n del Aula Virtual JNE",1,"jne-sidebar"],[1,"sidebar-brand"],["src","assets/images/logos/jne.png","alt","Jurado Nacional de Elecciones"],["size","small",1,"sidebar-toggle",3,"icon","ariaLabel","rounded"],[1,"sidebar-role"],["icon","pi pi-user","ariaLabel","Expandir men\xFA para cambiar de perfil","variant","text","pTooltip","Cambiar perfil","tooltipPosition","right",3,"fluid"],["optionLabel","label","optionValue","id","ariaLabel","Perfil de navegaci\xF3n","appendTo","body",3,"options","disabled","ngModel","style"],["aria-label","Secciones de la plataforma",1,"sidebar-menu"],[1,"sidebar-footer"],["pButton","","type","button","variant","text","aria-label","Ayuda y soporte","pTooltip","Ayuda y soporte","tooltipPosition","right",1,"sidebar-link",3,"click","tooltipDisabled"],["aria-hidden","true",1,"pi","pi-question-circle"],["pButton","","type","button","variant","text","aria-label","Cerrar sesi\xF3n","pTooltip","Cerrar sesi\xF3n","tooltipPosition","right",1,"sidebar-link","sidebar-signout",3,"click","tooltipDisabled"],["aria-hidden","true",1,"pi","pi-sign-out"],[1,"sidebar-caption"],["size","small",1,"sidebar-toggle",3,"onClick","icon","ariaLabel","rounded"],["icon","pi pi-user","ariaLabel","Expandir men\xFA para cambiar de perfil","variant","text","pTooltip","Cambiar perfil","tooltipPosition","right",3,"onClick","fluid"],["optionLabel","label","optionValue","id","ariaLabel","Perfil de navegaci\xF3n","appendTo","body",3,"ngModelChange","options","disabled","ngModel"],["pButton","","type","button","variant","text","tooltipPosition","right",1,"sidebar-link",3,"click","pTooltip","tooltipDisabled"],["aria-hidden","true",3,"class"],[1,"sidebar-submenu"],["aria-hidden","true"],["aria-hidden","true",1,"sidebar-chevron","pi",3,"pi-chevron-down","pi-chevron-right"],["aria-hidden","true",1,"sidebar-chevron","pi"],["pButton","","type","button",1,"sidebar-link","sidebar-sublink",3,"click","text"]],template:function(e,n){e&1&&(d(0,"aside",0)(1,"header",1),w(2,"img",2),v(3,ht,2,1,"span"),p(),v(4,gt,1,3,"p-button",3),d(5,"div",4),v(6,vt,1,1,"p-button",5)(7,Ct,1,6,"p-select",6),p(),d(8,"nav",7),le(9,Tt,5,10,null,null,Ue),p(),d(11,"footer",8)(12,"button",9),b("click",function(){return n.supportRequested.emit()}),v(13,It,1,0,"i",10)(14,Dt,2,0,"span"),p(),d(15,"button",11),b("click",function(){return n.signOutRequested.emit()}),v(16,Mt,1,0,"i",12)(17,Et,2,0,"span"),p(),v(18,Lt,2,1,"small",13),p()()),e&2&&(l(3),C(n.collapsed()?-1:3),l(),C(n.collapsible()?4:-1),l(2),C(n.collapsed()?6:7),l(3),se(n.items()),l(3),J("sidebar-link-active",n.activeItem()==="soporte"),s("tooltipDisabled",!n.collapsed()),f("aria-current",n.activeItem()==="soporte"?"page":null),l(),C(n.collapsed()?13:14),l(2),s("tooltipDisabled",!n.collapsed()),l(),C(n.collapsed()?16:17),l(2),C(!n.collapsed()&&n.footerLabel()?18:-1))},dependencies:[Fe,Pe,Je,re,je,N,Ze,qe],styles:["[_nghost-%COMP%]{display:block;width:18rem;max-width:100%;height:100%;flex-shrink:0;transition:width .18s ease}.is-collapsed[_nghost-%COMP%]{width:5rem}.jne-sidebar[_ngcontent-%COMP%]{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;padding:1.25rem 1rem 1.5rem;border:1px solid #e5e5e5;background:#fff;color:#666;font:inherit}.sidebar-brand[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;flex-shrink:0;gap:1.5rem;padding:.5rem 0 1.75rem}.sidebar-brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{display:block;width:5rem;height:5rem;object-fit:contain;max-width:100%}.sidebar-brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:.75rem;font-weight:600}.sidebar-toggle[_ngcontent-%COMP%]{position:absolute;top:7.25rem;right:-1rem;z-index:1}.sidebar-role[_ngcontent-%COMP%]{margin:0 .25rem .5rem;flex-shrink:0}.sidebar-menu[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem;overflow:auto;min-height:0;flex:1}.sidebar-link.p-button[_ngcontent-%COMP%]{display:flex;justify-content:flex-start;width:100%;min-height:3rem;padding:.875rem 1rem;border:0;border-radius:8px;background:transparent;color:#666;font:inherit;font-weight:400;text-align:start;overflow-wrap:anywhere}.sidebar-link.p-button[_ngcontent-%COMP%]:hover{background:#f7f7f8;color:#252525}.sidebar-link.p-button.sidebar-link-active[_ngcontent-%COMP%]{background:var(--p-primary-50);color:var(--p-primary-700);font-weight:600}.sidebar-link.p-button[_ngcontent-%COMP%]:focus-visible{outline:2px solid #07678d;outline-offset:-2px}.sidebar-link.p-button.sidebar-signout[_ngcontent-%COMP%]{color:var(--p-primary-700)}.sidebar-chevron[_ngcontent-%COMP%]{margin-inline-start:auto;flex-shrink:0;font-size:.75rem}.sidebar-submenu[_ngcontent-%COMP%]{display:grid;gap:.25rem;margin:-.25rem 0 0 1rem;padding:0 0 0 .5rem;border-inline-start:1px solid var(--p-content-border-color);list-style:none}.sidebar-sublink.p-button[_ngcontent-%COMP%]{min-height:2.35rem;padding:.55rem .65rem;font-size:.875em}.sidebar-footer[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem;padding-top:1.5rem;flex-shrink:0}.sidebar-caption[_ngcontent-%COMP%]{display:block;padding:1.25rem 1rem 0;color:#666;font-size:.8125rem}.is-collapsed[_nghost-%COMP%]   .jne-sidebar[_ngcontent-%COMP%]{padding-inline:.5rem}.is-collapsed[_nghost-%COMP%]   .sidebar-link[_ngcontent-%COMP%]{justify-content:center;padding-inline:.5rem}.is-collapsed[_nghost-%COMP%]   .sidebar-toggle[_ngcontent-%COMP%]{top:6rem}@media(prefers-reduced-motion:reduce){[_nghost-%COMP%]{transition:none}}"],changeDetection:0})};var Ke=`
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
`;var Ot=["header"],At=["footer"],Vt=["content"],Bt=["closeicon"],Pt=["headless"],Jt=["container"],Ft=["closeButton"],Nt=["*"],Rt=(t,a)=>({transform:t,transition:a}),zt=t=>({value:"visible",params:t});function jt(t,a){t&1&&R(0)}function qt(t,a){if(t&1&&_(0,jt,1,0,"ng-container",4),t&2){let e=r(2);s("ngTemplateOutlet",e.headlessTemplate||e._headlessTemplate)}}function Qt(t,a){t&1&&R(0)}function $t(t,a){if(t&1&&(d(0,"div",9),x(1),p()),t&2){let e=r(3);y(e.cx("title")),s("pBind",e.ptm("title")),l(),I(e.header)}}function Zt(t,a){t&1&&(we(),w(0,"svg",12)),t&2&&f("data-pc-section","closeicon")}function Gt(t,a){}function Wt(t,a){t&1&&_(0,Gt,0,0,"ng-template")}function Ht(t,a){if(t&1&&_(0,Zt,1,1,"svg",11)(1,Wt,1,0,null,4),t&2){let e=r(4);s("ngIf",!e.closeIconTemplate&&!e._closeIconTemplate),l(),s("ngTemplateOutlet",e.closeIconTemplate||e._closeIconTemplate)}}function Ut(t,a){if(t&1){let e=h();d(0,"p-button",10),b("onClick",function(i){c(e);let o=r(3);return m(o.close(i))})("keydown.enter",function(i){c(e);let o=r(3);return m(o.close(i))}),_(1,Ht,2,2,"ng-template",null,1,V),p()}if(t&2){let e=r(3);s("pt",e.ptm("pcCloseButton"))("ngClass",e.cx("pcCloseButton"))("buttonProps",e.closeButtonProps)("ariaLabel",e.ariaCloseLabel),f("data-pc-group-section","iconcontainer")}}function Kt(t,a){t&1&&R(0)}function Xt(t,a){t&1&&R(0)}function Yt(t,a){if(t&1&&(Se(0),d(1,"div",5),_(2,Xt,1,0,"ng-container",4),p(),ke()),t&2){let e=r(3);l(),s("pBind",e.ptm("footer"))("ngClass",e.cx("footer")),f("data-pc-section","footer"),l(),s("ngTemplateOutlet",e.footerTemplate||e._footerTemplate)}}function en(t,a){if(t&1&&(d(0,"div",5),_(1,Qt,1,0,"ng-container",4)(2,$t,2,4,"div",6)(3,Ut,3,5,"p-button",7),p(),d(4,"div",5),W(5),_(6,Kt,1,0,"ng-container",4),p(),_(7,Yt,3,4,"ng-container",8)),t&2){let e=r(2);s("pBind",e.ptm("header"))("ngClass",e.cx("header")),f("data-pc-section","header"),l(),s("ngTemplateOutlet",e.headerTemplate||e._headerTemplate),l(),s("ngIf",e.header),l(),s("ngIf",e.showCloseIcon&&e.closable),l(),s("pBind",e.ptm("content"))("ngClass",e.cx("content")),f("data-pc-section","content"),l(2),s("ngTemplateOutlet",e.contentTemplate||e._contentTemplate),l(),s("ngIf",e.footerTemplate||e._footerTemplate)}}function tn(t,a){if(t&1){let e=h();d(0,"div",3,0),b("@panelState.start",function(i){c(e);let o=r();return m(o.onAnimationStart(i))})("@panelState.done",function(i){c(e);let o=r();return m(o.onAnimationEnd(i))})("keydown",function(i){c(e);let o=r();return m(o.onKeyDown(i))}),v(2,qt,1,1,"ng-container")(3,en,8,11),p()}if(t&2){let e=r();F(e.style),y(e.cn(e.cx("root"),e.styleClass)),s("pBind",e.ptm("root"))("@panelState",K(10,zt,Me(7,Rt,e.transformOptions,e.transitionOptions))),l(2),C(e.headlessTemplate||e._headlessTemplate?2:3)}}var nn=`
    ${Ke}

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
`,an={mask:({instance:t})=>["p-drawer-mask",{"p-overlay-mask p-overlay-mask-enter":t.modal},{"p-drawer-full":t.fullScreen}],root:({instance:t})=>["p-drawer p-component",{"p-drawer-full":t.fullScreen,"p-drawer-open":t.visible},`p-drawer-${t.position}`],header:"p-drawer-header",title:"p-drawer-title",pcCloseButton:"p-drawer-close-button",content:"p-drawer-content",footer:"p-drawer-footer"},Xe=(()=>{class t extends ne{name="drawer";style=nn;classes=an;static \u0275fac=(()=>{let e;return function(i){return(e||(e=B(t)))(i||t)}})();static \u0275prov=q({token:t,factory:t.\u0275fac})}return t})();var Ye=new Q("DRAWER_INSTANCE"),rn=fe([_e({transform:"{{transform}}",opacity:0}),ue("{{transition}}")]),on=fe([ue("{{transition}}",_e({transform:"{{transform}}",opacity:0}))]),et="translate3d(-100%, 0px, 0px)",tt=(()=>{class t extends ae{$pcDrawer=D(Ye,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=D(S,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm("host"))}appendTo="body";blockScroll=!1;style;styleClass;ariaCloseLabel;autoZIndex=!0;baseZIndex=0;modal=!0;closeButtonProps={severity:"secondary",text:!0,rounded:!0};dismissible=!0;showCloseIcon=!0;closeOnEscape=!0;transitionOptions="150ms cubic-bezier(0, 0, 0.2, 1)";get visible(){return this._visible??!1}set visible(e){this._visible=e}get position(){return this._position}set position(e){if(this._position=e,e==="full"){this.transformOptions="none";return}switch(e){case"left":this.transformOptions="translate3d(-100%, 0px, 0px)";break;case"right":this.transformOptions="translate3d(100%, 0px, 0px)";break;case"bottom":this.transformOptions="translate3d(0px, 100%, 0px)";break;case"top":this.transformOptions="translate3d(0px, -100%, 0px)";break}}get fullScreen(){return this._fullScreen}set fullScreen(e){this._fullScreen=e,e===!0?this.transformOptions="none":this.transformOptions=et}header;maskStyle;closable=!0;onShow=new P;onHide=new P;visibleChange=new P;containerViewChild;closeButtonViewChild;initialized;_visible;_position="left";_fullScreen=!1;container;transformOptions=et;mask;maskClickListener;documentEscapeListener;animationEndListener;_componentStyle=D(Xe);onAfterViewInit(){this.initialized=!0}headerTemplate;footerTemplate;contentTemplate;closeIconTemplate;headlessTemplate;_headerTemplate;_footerTemplate;_contentTemplate;_closeIconTemplate;_headlessTemplate;templates;onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case"content":this._contentTemplate=e.template;break;case"header":this._headerTemplate=e.template;break;case"footer":this._footerTemplate=e.template;break;case"closeicon":this._closeIconTemplate=e.template;break;case"headless":this._headlessTemplate=e.template;break;default:this._contentTemplate=e.template;break}})}onKeyDown(e){e.code==="Escape"&&this.hide(!1)}show(){this.container?.setAttribute(this.$attrSelector,""),this.autoZIndex&&j.set("modal",this.container,this.baseZIndex||this.config.zIndex.modal),this.modal&&this.enableModality(),this.onShow.emit({}),this.visibleChange.emit(!0)}hide(e=!0){e&&this.onHide.emit({}),this.modal&&this.disableModality()}close(e){this.hide(),this.visibleChange.emit(!1),e.preventDefault()}enableModality(){let e=this.document.querySelectorAll(".p-drawer-open"),n=e.length,i=n==1?String(parseInt(this.container.style.zIndex)-1):String(parseInt(e[n-1].style.zIndex)-1);this.mask||(this.mask=this.renderer.createElement("div"),this.mask&&(ve(this.mask,"style",this.getMaskStyle()),ve(this.mask,"style",`z-index: ${i}`),ge(this.mask,this.cx("mask"))),this.dismissible&&(this.maskClickListener=this.renderer.listen(this.mask,"click",o=>{this.dismissible&&this.close(o)})),this.renderer.appendChild(this.document.body,this.mask),this.blockScroll&&Ne())}getMaskStyle(){return this.maskStyle?Object.entries(this.maskStyle).map(([e,n])=>`${e}: ${n}`).join("; "):""}disableModality(){this.mask&&(Ae(this.mask,"p-overlay-mask-enter"),ge(this.mask,"p-overlay-mask-leave"),this.animationEndListener=this.renderer.listen(this.mask,"animationend",this.destroyModal.bind(this)))}destroyModal(){this.unbindMaskClickListener(),this.mask&&this.renderer.removeChild(this.document.body,this.mask),this.blockScroll&&Re(),this.unbindAnimationEndListener(),this.mask=null}onAnimationStart(e){e.toState==="visible"&&(this.container=e.element,this.appendContainer(),this.show(),this.closeOnEscape&&this.bindDocumentEscapeListener())}onAnimationEnd(e){e.toState==="void"&&(this.hide(!1),j.clear(this.container),this.unbindGlobalListeners())}appendContainer(){this.appendTo&&(this.appendTo==="body"&&this.container?this.renderer.appendChild(this.document.body,this.container):this.container&&Ve(this.appendTo,this.container))}bindDocumentEscapeListener(){let e=this.el?this.el.nativeElement.ownerDocument:this.document;this.documentEscapeListener=this.renderer.listen(e,"keydown",n=>{n.which==27&&parseInt(this.container.style.zIndex)===j.get(this.container)&&this.close(n)})}unbindDocumentEscapeListener(){this.documentEscapeListener&&(this.documentEscapeListener(),this.documentEscapeListener=null)}unbindMaskClickListener(){this.maskClickListener&&(this.maskClickListener(),this.maskClickListener=null)}unbindGlobalListeners(){this.unbindMaskClickListener(),this.unbindDocumentEscapeListener()}unbindAnimationEndListener(){this.animationEndListener&&this.mask&&(this.animationEndListener(),this.animationEndListener=null)}onDestroy(){this.initialized=!1,this.visible&&this.modal&&this.destroyModal(),this.appendTo&&this.container&&this.renderer.appendChild(this.el.nativeElement,this.container),this.container&&this.autoZIndex&&j.clear(this.container),this.container=null,this.unbindGlobalListeners(),this.unbindAnimationEndListener()}static \u0275fac=(()=>{let e;return function(i){return(e||(e=B(t)))(i||t)}})();static \u0275cmp=M({type:t,selectors:[["p-drawer"]],contentQueries:function(n,i,o){if(n&1&&(A(o,Ot,4),A(o,At,4),A(o,Vt,4),A(o,Bt,4),A(o,Pt,4),A(o,Be,4)),n&2){let u;k(u=T())&&(i.headerTemplate=u.first),k(u=T())&&(i.footerTemplate=u.first),k(u=T())&&(i.contentTemplate=u.first),k(u=T())&&(i.closeIconTemplate=u.first),k(u=T())&&(i.headlessTemplate=u.first),k(u=T())&&(i.templates=u)}},viewQuery:function(n,i){if(n&1&&(de(Jt,5),de(Ft,5)),n&2){let o;k(o=T())&&(i.containerViewChild=o.first),k(o=T())&&(i.closeButtonViewChild=o.first)}},inputs:{appendTo:"appendTo",blockScroll:[2,"blockScroll","blockScroll",O],style:"style",styleClass:"styleClass",ariaCloseLabel:"ariaCloseLabel",autoZIndex:[2,"autoZIndex","autoZIndex",O],baseZIndex:[2,"baseZIndex","baseZIndex",Ee],modal:[2,"modal","modal",O],closeButtonProps:"closeButtonProps",dismissible:[2,"dismissible","dismissible",O],showCloseIcon:[2,"showCloseIcon","showCloseIcon",O],closeOnEscape:[2,"closeOnEscape","closeOnEscape",O],transitionOptions:"transitionOptions",visible:"visible",position:"position",fullScreen:"fullScreen",header:"header",maskStyle:"maskStyle",closable:[2,"closable","closable",O]},outputs:{onShow:"onShow",onHide:"onHide",visibleChange:"visibleChange"},features:[U([Xe,{provide:Ye,useExisting:t},{provide:ie,useExisting:t}]),Z([S]),$],ngContentSelectors:Nt,decls:1,vars:1,consts:[["container",""],["icon",""],["role","complementary","pFocusTrap","",3,"pBind","class","style","keydown",4,"ngIf"],["role","complementary","pFocusTrap","",3,"keydown","pBind"],[4,"ngTemplateOutlet"],[3,"pBind","ngClass"],[3,"pBind","class",4,"ngIf"],[3,"pt","ngClass","buttonProps","ariaLabel","onClick","keydown.enter",4,"ngIf"],[4,"ngIf"],[3,"pBind"],[3,"onClick","keydown.enter","pt","ngClass","buttonProps","ariaLabel"],["data-p-icon","times",4,"ngIf"],["data-p-icon","times"]],template:function(n,i){n&1&&(G(),_(0,tn,4,12,"div",2)),n&2&&s("ngIf",i.visible)},dependencies:[ee,X,Y,Le,N,ze,te,S,$e,Qe],encapsulation:2,data:{animation:[Oe("panelState",[be("void => visible",[he(rn)]),be("visible => void",[he(on)])])]},changeDetection:0})}return t})();var ln=()=>({width:"20rem",maxWidth:"100vw"}),sn=()=>({"aria-label":"Men\xFA m\xF3vil del Aula Virtual JNE"}),dn=t=>({root:t});function pn(t,a){if(t&1){let e=h();d(0,"div",2)(1,"p-button",3),b("onClick",function(){c(e);let i=r();return m(i.visible.set(!1))}),p(),d(2,"app-jne-sidebar",4),me("roleChange",function(i){c(e);let o=r();return H(o.role,i)||(o.role=i),m(i)})("activeItemChange",function(i){c(e);let o=r();return H(o.activeItem,i)||(o.activeItem=i),m(i)}),b("itemSelected",function(i){c(e);let o=r();return m(o.selectItem(i))})("supportRequested",function(){c(e);let i=r();return i.visible.set(!1),m(i.supportRequested.emit())})("signOutRequested",function(){c(e);let i=r();return i.visible.set(!1),m(i.signOutRequested.emit())}),p()()}if(t&2){let e=r();l(),s("rounded",!0),l(),s("items",e.items())("roles",e.roles()),ce("role",e.role)("activeItem",e.activeItem),s("roleSwitchDisabled",e.roleSwitchDisabled())("collapsible",!1)("brandLabel",e.brandLabel())("footerLabel",e.footerLabel())}}var nt=class t{visible=L(!1);items=g.required();roles=g.required();role=L("administrador");roleSwitchDisabled=g(!1);activeItem=L("usuarios");brandLabel=g("PLATAFORMA VIRTUAL");footerLabel=g("JNE \xB7 Administraci\xF3n");itemSelected=E();supportRequested=E();signOutRequested=E();selectItem(a){this.visible.set(!1),this.itemSelected.emit(a)}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=M({type:t,selectors:[["app-jne-sidebar-drawer"]],inputs:{visible:[1,"visible"],items:[1,"items"],roles:[1,"roles"],role:[1,"role"],roleSwitchDisabled:[1,"roleSwitchDisabled"],activeItem:[1,"activeItem"],brandLabel:[1,"brandLabel"],footerLabel:[1,"footerLabel"]},outputs:{visible:"visibleChange",role:"roleChange",activeItem:"activeItemChange",itemSelected:"itemSelected",supportRequested:"supportRequested",signOutRequested:"signOutRequested"},decls:3,vars:10,consts:[["headless",""],[3,"visibleChange","visible","modal","blockScroll","pt"],[1,"mobile-sidebar"],["icon","pi pi-times","variant","text","ariaLabel","Cerrar men\xFA JNE","size","small",1,"mobile-close",3,"onClick","rounded"],[3,"roleChange","activeItemChange","itemSelected","supportRequested","signOutRequested","items","roles","role","activeItem","roleSwitchDisabled","collapsible","brandLabel","footerLabel"]],template:function(e,n){if(e&1){let i=h();d(0,"p-drawer",1),me("visibleChange",function(u){return c(i),H(n.visible,u)||(n.visible=u),m(u)}),_(1,pn,3,9,"ng-template",null,0,V),p()}e&2&&(F(z(6,ln)),ce("visible",n.visible),s("modal",!0)("blockScroll",!0)("pt",K(8,dn,z(7,sn))))},dependencies:[tt,re,N,oe],styles:[".mobile-sidebar[_ngcontent-%COMP%]{position:relative;height:100%;min-height:0}.mobile-close[_ngcontent-%COMP%]{position:absolute;top:.5rem;right:.5rem;z-index:1}app-jne-sidebar[_ngcontent-%COMP%]{width:100%}"],changeDetection:0})};export{Tn as a,tt as b,oe as c,nt as d};
