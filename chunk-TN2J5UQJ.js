import{b as z,c as q,i as o}from"./chunk-JFS6VP43.js";import{qa as j,ra as O,ua as Q}from"./chunk-AQC3J55R.js";import{l as N,p as R,r as V}from"./chunk-UV2WXM36.js";import{$b as M,Fb as S,Ma as a,Mb as d,P as C,Pb as v,Rb as y,S as k,Sb as h,Sc as A,Tc as F,U as p,Xb as c,_b as s,ab as T,cc as P,eb as x,fb as w,gb as g,lc as D,ma as m,nc as E,qb as B,wb as r,xb as b,yb as f,zb as I}from"./chunk-DOP7W2VP.js";var G=`
    .p-progressbar {
        display: block;
        position: relative;
        overflow: hidden;
        height: dt('progressbar.height');
        background: dt('progressbar.background');
        border-radius: dt('progressbar.border.radius');
    }

    .p-progressbar-value {
        margin: 0;
        background: dt('progressbar.value.background');
    }

    .p-progressbar-label {
        color: dt('progressbar.label.color');
        font-size: dt('progressbar.label.font.size');
        font-weight: dt('progressbar.label.font.weight');
    }

    .p-progressbar-determinate .p-progressbar-value {
        height: 100%;
        width: 0%;
        position: absolute;
        display: none;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        transition: width 1s ease-in-out;
    }

    .p-progressbar-determinate .p-progressbar-label {
        display: inline-flex;
    }

    .p-progressbar-indeterminate .p-progressbar-value::before {
        content: '';
        position: absolute;
        background: inherit;
        inset-block-start: 0;
        inset-inline-start: 0;
        inset-block-end: 0;
        will-change: inset-inline-start, inset-inline-end;
        animation: p-progressbar-indeterminate-anim 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
    }

    .p-progressbar-indeterminate .p-progressbar-value::after {
        content: '';
        position: absolute;
        background: inherit;
        inset-block-start: 0;
        inset-inline-start: 0;
        inset-block-end: 0;
        will-change: inset-inline-start, inset-inline-end;
        animation: p-progressbar-indeterminate-anim-short 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;
        animation-delay: 1.15s;
    }

    @keyframes p-progressbar-indeterminate-anim {
        0% {
            inset-inline-start: -35%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
        100% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
    }
    @-webkit-keyframes p-progressbar-indeterminate-anim {
        0% {
            inset-inline-start: -35%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
        100% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
    }

    @keyframes p-progressbar-indeterminate-anim-short {
        0% {
            inset-inline-start: -200%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
        100% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
    }
    @-webkit-keyframes p-progressbar-indeterminate-anim-short {
        0% {
            inset-inline-start: -200%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
        100% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
    }
`;var J=["content"],K=n=>({$implicit:n});function L(n,u){if(n&1&&(b(0,"div"),M(1),f()),n&2){let e=d(2);c("display",e.value!=null&&e.value!==0?"flex":"none"),a(),P("",e.value,"",e.unit)}}function U(n,u){n&1&&S(0)}function W(n,u){if(n&1&&(b(0,"div",2)(1,"div",2),g(2,L,2,4,"div",3)(3,U,1,0,"ng-container",4),f()()),n&2){let e=d();s(e.cn(e.cx("value"),e.valueStyleClass)),c("width",e.value+"%")("display","flex")("background",e.color),r("pBind",e.ptm("value")),a(),s(e.cx("label")),r("pBind",e.ptm("label")),a(),r("ngIf",e.showValue&&!e.contentTemplate&&!e._contentTemplate),a(),r("ngTemplateOutlet",e.contentTemplate||e._contentTemplate)("ngTemplateOutletContext",E(15,K,e.value))}}function X(n,u){if(n&1&&I(0,"div",2),n&2){let e=d();s(e.cn(e.cx("value"),e.valueStyleClass)),c("background",e.color),r("pBind",e.ptm("value"))}}var Y={root:({instance:n})=>["p-progressbar p-component",{"p-progressbar-determinate":n.mode=="determinate","p-progressbar-indeterminate":n.mode=="indeterminate"}],value:"p-progressbar-value",label:"p-progressbar-label"},H=(()=>{class n extends Q{name="progressbar";style=G;classes=Y;static \u0275fac=(()=>{let e;return function(t){return(e||(e=m(n)))(t||n)}})();static \u0275prov=C({token:n,factory:n.\u0275fac})}return n})();var $=new k("PROGRESSBAR_INSTANCE"),_e=(()=>{class n extends q{$pcProgressBar=p($,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=p(o,{self:!0});value;showValue=!0;styleClass;valueStyleClass;unit="%";mode="determinate";color;contentTemplate;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}_componentStyle=p(H);templates;_contentTemplate;onAfterContentInit(){this.templates?.forEach(e=>{e.getType()==="content"?this._contentTemplate=e.template:this._contentTemplate=e.template})}static \u0275fac=(()=>{let e;return function(t){return(e||(e=m(n)))(t||n)}})();static \u0275cmp=T({type:n,selectors:[["p-progressBar"],["p-progressbar"],["p-progress-bar"]],contentQueries:function(i,t,_){if(i&1&&(v(_,J,4),v(_,j,4)),i&2){let l;y(l=h())&&(t.contentTemplate=l.first),y(l=h())&&(t.templates=l)}},hostVars:6,hostBindings:function(i,t){i&2&&(B("aria-valuemin",0)("aria-valuenow",t.value)("aria-valuemax",100)("aria-level",t.value+t.unit),s(t.cn(t.cx("root"),t.styleClass)))},inputs:{value:[2,"value","value",F],showValue:[2,"showValue","showValue",A],styleClass:"styleClass",valueStyleClass:"valueStyleClass",unit:"unit",mode:"mode",color:"color"},features:[D([H,{provide:$,useExisting:n},{provide:z,useExisting:n}]),w([o]),x],decls:2,vars:2,consts:[[3,"class","pBind","width","display","background",4,"ngIf"],[3,"class","pBind","background",4,"ngIf"],[3,"pBind"],[3,"display",4,"ngIf"],[4,"ngTemplateOutlet","ngTemplateOutletContext"]],template:function(i,t){i&1&&g(0,W,4,17,"div",0)(1,X,1,5,"div",1),i&2&&(r("ngIf",t.mode==="determinate"),a(),r("ngIf",t.mode==="indeterminate"))},dependencies:[V,N,R,O,o],encapsulation:2,changeDetection:0})}return n})();export{_e as a};
