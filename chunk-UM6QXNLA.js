import{a as xe,b as tn}from"./chunk-VXJ4IBU7.js";import{a as We}from"./chunk-2LLVBPRZ.js";import{a as nn}from"./chunk-62DXYREE.js";import{a as en}from"./chunk-EXNWXERQ.js";import{g as jt}from"./chunk-FUD6J4P6.js";import{c as Xt}from"./chunk-3KP3PECH.js";import{g as Kt,k as ve}from"./chunk-RDBRHRGY.js";import{c as Ft,d as at,f as Re,h as ct,i as dt,j as pt}from"./chunk-36JN3LZY.js";import{a as Yt}from"./chunk-ZPGYTYCB.js";import{b as Zt}from"./chunk-UJLZPE3U.js";import{a as Nt,b as At,c as ge,d as be,f as ee,g as Rt,i as qe,j as zt,k as $t,l as Ht,o as He,q as Ut,r as Ce,s as Jt,u as he}from"./chunk-GYX2YLKL.js";import{a as ut,b as Ue,c as Wt,i as H,j as Gt,t as Je,u as L,v as N}from"./chunk-F4RKAOM5.js";import{Ba as mt,Ga as _e,Ha as Te,Ma as Qt,Na as Lt,Oa as ze,Pa as fe,Qa as _t,Sa as $e,ga as G,j as Pt,l as Le,o as Vt,p as Ne,r as Ae,w as It}from"./chunk-SBTC2RNR.js";import{$ as Pe,Bc as y,Ca as kt,Cc as k,Da as Se,Db as f,Dc as Qe,Ea as wt,Ec as Me,Fb as c,Gb as se,Hb as oe,Ia as l,Ib as V,K as vt,Kb as I,L as De,Lb as j,Lc as R,M as ot,Mc as Ot,Na as z,Nb as J,Nc as Bt,O as Oe,Oa as St,Ob as K,Pa as Y,Pb as Fe,Q as S,Qb as Mt,Rb as ae,Sb as X,Ta as rt,Tb as F,Ub as m,Vb as M,W as u,Wb as W,X as _,Xb as ce,Ya as T,Z as Be,Za as lt,_ as xt,ab as Ie,bb as je,bc as de,cb as x,cc as pe,da as A,dc as w,ec as me,fc as re,gc as ue,ia as Ve,ic as Tt,jb as D,ka as yt,kb as g,lb as b,mb as st,nb as O,ob as B,pb as d,qb as s,rb as a,sb as v,sc as Q,wc as Et,xc as P,yb as le,zb as C,zc as Dt}from"./chunk-TFJQJAIM.js";import{a as q,b as h,h as ie}from"./chunk-VZXUKQ6R.js";var on=`
    /*!
* Quill Editor v1.3.3
* https://quilljs.com/
* Copyright (c) 2014, Jason Chen
* Copyright (c) 2013, salesforce.com
*/
    .ql-container {
        box-sizing: border-box;
        font-family: Helvetica, Arial, sans-serif;
        font-size: 13px;
        height: 100%;
        margin: 0;
        position: relative;
    }
    .ql-container.ql-disabled .ql-tooltip {
        visibility: hidden;
    }
    .ql-container.ql-disabled .ql-editor ul[data-checked] > li::before {
        pointer-events: none;
    }
    .ql-clipboard {
        inset-inline-start: -100000px;
        height: 1px;
        overflow-y: hidden;
        position: absolute;
        top: 50%;
    }
    .ql-clipboard p {
        margin: 0;
        padding: 0;
    }
    .ql-editor {
        box-sizing: border-box;
        line-height: 1.42;
        height: 100%;
        outline: none;
        overflow-y: auto;
        padding: 12px 15px;
        tab-size: 4;
        -moz-tab-size: 4;
        text-align: left;
        white-space: pre-wrap;
        word-wrap: break-word;
    }
    .ql-editor > * {
        cursor: text;
    }
    .ql-editor p,
    .ql-editor ol,
    .ql-editor ul,
    .ql-editor pre,
    .ql-editor blockquote,
    .ql-editor h1,
    .ql-editor h2,
    .ql-editor h3,
    .ql-editor h4,
    .ql-editor h5,
    .ql-editor h6 {
        margin: 0;
        padding: 0;
        counter-reset: list-1 list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol,
    .ql-editor ul {
        padding-inline-start: 1.5rem;
    }
    .ql-editor ol > li,
    .ql-editor ul > li {
        list-style-type: none;
    }
    .ql-editor ul > li::before {
        content: '\\2022';
    }
    .ql-editor ul[data-checked='true'],
    .ql-editor ul[data-checked='false'] {
        pointer-events: none;
    }
    .ql-editor ul[data-checked='true'] > li *,
    .ql-editor ul[data-checked='false'] > li * {
        pointer-events: all;
    }
    .ql-editor ul[data-checked='true'] > li::before,
    .ql-editor ul[data-checked='false'] > li::before {
        color: #777;
        cursor: pointer;
        pointer-events: all;
    }
    .ql-editor ul[data-checked='true'] > li::before {
        content: '\\2611';
    }
    .ql-editor ul[data-checked='false'] > li::before {
        content: '\\2610';
    }
    .ql-editor li::before {
        display: inline-block;
        white-space: nowrap;
        width: 1.2rem;
    }
    .ql-editor li:not(.ql-direction-rtl)::before {
        margin-inline-start: -1.5rem;
        margin-inline-end: 0.3rem;
        text-align: right;
    }
    .ql-editor li.ql-direction-rtl::before {
        margin-inline-start: 0.3rem;
        margin-inline-end: -1.5rem;
    }
    .ql-editor ol li:not(.ql-direction-rtl),
    .ql-editor ul li:not(.ql-direction-rtl) {
        padding-inline-start: 1.5rem;
    }
    .ql-editor ol li.ql-direction-rtl,
    .ql-editor ul li.ql-direction-rtl {
        padding-inline-end: 1.5rem;
    }
    .ql-editor ol li {
        counter-reset: list-1 list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
        counter-increment: list-0;
    }
    .ql-editor ol li:before {
        content: counter(list-0, decimal) '. ';
    }
    .ql-editor ol li.ql-indent-1 {
        counter-increment: list-1;
    }
    .ql-editor ol li.ql-indent-1:before {
        content: counter(list-1, lower-alpha) '. ';
    }
    .ql-editor ol li.ql-indent-1 {
        counter-reset: list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-2 {
        counter-increment: list-2;
    }
    .ql-editor ol li.ql-indent-2:before {
        content: counter(list-2, lower-roman) '. ';
    }
    .ql-editor ol li.ql-indent-2 {
        counter-reset: list-3 list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-3 {
        counter-increment: list-3;
    }
    .ql-editor ol li.ql-indent-3:before {
        content: counter(list-3, decimal) '. ';
    }
    .ql-editor ol li.ql-indent-3 {
        counter-reset: list-4 list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-4 {
        counter-increment: list-4;
    }
    .ql-editor ol li.ql-indent-4:before {
        content: counter(list-4, lower-alpha) '. ';
    }
    .ql-editor ol li.ql-indent-4 {
        counter-reset: list-5 list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-5 {
        counter-increment: list-5;
    }
    .ql-editor ol li.ql-indent-5:before {
        content: counter(list-5, lower-roman) '. ';
    }
    .ql-editor ol li.ql-indent-5 {
        counter-reset: list-6 list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-6 {
        counter-increment: list-6;
    }
    .ql-editor ol li.ql-indent-6:before {
        content: counter(list-6, decimal) '. ';
    }
    .ql-editor ol li.ql-indent-6 {
        counter-reset: list-7 list-8 list-9;
    }
    .ql-editor ol li.ql-indent-7 {
        counter-increment: list-7;
    }
    .ql-editor ol li.ql-indent-7:before {
        content: counter(list-7, lower-alpha) '. ';
    }
    .ql-editor ol li.ql-indent-7 {
        counter-reset: list-8 list-9;
    }
    .ql-editor ol li.ql-indent-8 {
        counter-increment: list-8;
    }
    .ql-editor ol li.ql-indent-8:before {
        content: counter(list-8, lower-roman) '. ';
    }
    .ql-editor ol li.ql-indent-8 {
        counter-reset: list-9;
    }
    .ql-editor ol li.ql-indent-9 {
        counter-increment: list-9;
    }
    .ql-editor ol li.ql-indent-9:before {
        content: counter(list-9, decimal) '. ';
    }
    .ql-editor .ql-video {
        display: block;
        max-width: 100%;
    }
    .ql-editor .ql-video.ql-align-center {
        margin: 0 auto;
    }
    .ql-editor .ql-video.ql-align-right {
        margin: 0 0 0 auto;
    }
    .ql-editor .ql-bg-black {
        background: #000;
    }
    .ql-editor .ql-bg-red {
        background: #e60000;
    }
    .ql-editor .ql-bg-orange {
        background: #f90;
    }
    .ql-editor .ql-bg-yellow {
        background: #ff0;
    }
    .ql-editor .ql-bg-green {
        background: #008a00;
    }
    .ql-editor .ql-bg-blue {
        background: #06c;
    }
    .ql-editor .ql-bg-purple {
        background: #93f;
    }
    .ql-editor .ql-color-white {
        color: #fff;
    }
    .ql-editor .ql-color-red {
        color: #e60000;
    }
    .ql-editor .ql-color-orange {
        color: #f90;
    }
    .ql-editor .ql-color-yellow {
        color: #ff0;
    }
    .ql-editor .ql-color-green {
        color: #008a00;
    }
    .ql-editor .ql-color-blue {
        color: #06c;
    }
    .ql-editor .ql-color-purple {
        color: #93f;
    }
    .ql-editor .ql-font-serif {
        font-family:
            Georgia,
            Times New Roman,
            serif;
    }
    .ql-editor .ql-font-monospace {
        font-family:
            Monaco,
            Courier New,
            monospace;
    }
    .ql-editor .ql-size-small {
        font-size: 0.75rem;
    }
    .ql-editor .ql-size-large {
        font-size: 1.5rem;
    }
    .ql-editor .ql-size-huge {
        font-size: 2.5rem;
    }
    .ql-editor .ql-direction-rtl {
        direction: rtl;
        text-align: inherit;
    }
    .ql-editor .ql-align-center {
        text-align: center;
    }
    .ql-editor .ql-align-justify {
        text-align: justify;
    }
    .ql-editor .ql-align-right {
        text-align: right;
    }
    .ql-editor.ql-blank::before {
        color: dt('form.field.placeholder.color');
        content: attr(data-placeholder);
        font-style: italic;
        inset-inline-start: 15px;
        pointer-events: none;
        position: absolute;
        inset-inline-end: 15px;
    }
    .ql-snow.ql-toolbar:after,
    .ql-snow .ql-toolbar:after {
        clear: both;
        content: '';
        display: table;
    }
    .ql-snow.ql-toolbar button,
    .ql-snow .ql-toolbar button {
        background: none;
        border: none;
        cursor: pointer;
        display: inline-block;
        float: left;
        height: 24px;
        padding-block: 3px;
        padding-inline: 5px;
        width: 28px;
    }
    .ql-snow.ql-toolbar button svg,
    .ql-snow .ql-toolbar button svg {
        float: left;
        height: 100%;
    }
    .ql-snow.ql-toolbar button:active:hover,
    .ql-snow .ql-toolbar button:active:hover {
        outline: none;
    }
    .ql-snow.ql-toolbar input.ql-image[type='file'],
    .ql-snow .ql-toolbar input.ql-image[type='file'] {
        display: none;
    }
    .ql-snow.ql-toolbar button:hover,
    .ql-snow .ql-toolbar button:hover,
    .ql-snow.ql-toolbar button:focus,
    .ql-snow .ql-toolbar button:focus,
    .ql-snow.ql-toolbar button.ql-active,
    .ql-snow .ql-toolbar button.ql-active,
    .ql-snow.ql-toolbar .ql-picker-label:hover,
    .ql-snow .ql-toolbar .ql-picker-label:hover,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active,
    .ql-snow.ql-toolbar .ql-picker-item:hover,
    .ql-snow .ql-toolbar .ql-picker-item:hover,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected {
        color: #06c;
    }
    .ql-snow.ql-toolbar button:hover .ql-fill,
    .ql-snow .ql-toolbar button:hover .ql-fill,
    .ql-snow.ql-toolbar button:focus .ql-fill,
    .ql-snow .ql-toolbar button:focus .ql-fill,
    .ql-snow.ql-toolbar button.ql-active .ql-fill,
    .ql-snow .ql-toolbar button.ql-active .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-fill,
    .ql-snow.ql-toolbar button:hover .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar button:hover .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar button:focus .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar button:focus .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar button.ql-active .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke.ql-fill,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke.ql-fill {
        fill: #06c;
    }
    .ql-snow.ql-toolbar button:hover .ql-stroke,
    .ql-snow .ql-toolbar button:hover .ql-stroke,
    .ql-snow.ql-toolbar button:focus .ql-stroke,
    .ql-snow .ql-toolbar button:focus .ql-stroke,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke,
    .ql-snow .ql-toolbar button.ql-active .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke,
    .ql-snow.ql-toolbar button:hover .ql-stroke-miter,
    .ql-snow .ql-toolbar button:hover .ql-stroke-miter,
    .ql-snow.ql-toolbar button:focus .ql-stroke-miter,
    .ql-snow .ql-toolbar button:focus .ql-stroke-miter,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke-miter,
    .ql-snow.ql-toolbar button.ql-active .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke-miter,
    .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke-miter,
    .ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke-miter {
        stroke: #06c;
    }
    @media (pointer: coarse) {
        .ql-snow.ql-toolbar button:hover:not(.ql-active),
        .ql-snow .ql-toolbar button:hover:not(.ql-active) {
            color: #444;
        }
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-fill,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-fill,
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke.ql-fill,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke.ql-fill {
            fill: #444;
        }
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke,
        .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke-miter,
        .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke-miter {
            stroke: #444;
        }
    }
    .ql-snow {
        box-sizing: border-box;
    }
    .ql-snow * {
        box-sizing: border-box;
    }
    .ql-snow .ql-hidden {
        display: none;
    }
    .ql-snow .ql-out-bottom,
    .ql-snow .ql-out-top {
        visibility: hidden;
    }
    .ql-snow .ql-tooltip {
        position: absolute;
        transform: translateY(10px);
    }
    .ql-snow .ql-tooltip a {
        cursor: pointer;
        text-decoration: none;
    }
    .ql-snow .ql-tooltip.ql-flip {
        transform: translateY(-10px);
    }
    .ql-snow .ql-formats {
        display: inline-block;
        vertical-align: middle;
    }
    .ql-snow .ql-formats:after {
        clear: both;
        content: '';
        display: table;
    }
    .ql-snow .ql-stroke {
        fill: none;
        stroke: #444;
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-width: 2;
    }
    .ql-snow .ql-stroke-miter {
        fill: none;
        stroke: #444;
        stroke-miterlimit: 10;
        stroke-width: 2;
    }
    .ql-snow .ql-fill,
    .ql-snow .ql-stroke.ql-fill {
        fill: #444;
    }
    .ql-snow .ql-empty {
        fill: none;
    }
    .ql-snow .ql-even {
        fill-rule: evenodd;
    }
    .ql-snow .ql-thin,
    .ql-snow .ql-stroke.ql-thin {
        stroke-width: 1;
    }
    .ql-snow .ql-transparent {
        opacity: 0.4;
    }
    .ql-snow .ql-direction svg:last-child {
        display: none;
    }
    .ql-snow .ql-direction.ql-active svg:last-child {
        display: inline;
    }
    .ql-snow .ql-direction.ql-active svg:first-child {
        display: none;
    }
    .ql-snow .ql-editor h1 {
        font-size: 2rem;
    }
    .ql-snow .ql-editor h2 {
        font-size: 1.5rem;
    }
    .ql-snow .ql-editor h3 {
        font-size: 1.17rem;
    }
    .ql-snow .ql-editor h4 {
        font-size: 1rem;
    }
    .ql-snow .ql-editor h5 {
        font-size: 0.83rem;
    }
    .ql-snow .ql-editor h6 {
        font-size: 0.67rem;
    }
    .ql-snow .ql-editor a {
        text-decoration: underline;
    }
    .ql-snow .ql-editor blockquote {
        border-inline-start: 4px solid #ccc;
        margin-block-end: 5px;
        margin-block-start: 5px;
        padding-inline-start: 16px;
    }
    .ql-snow .ql-editor code,
    .ql-snow .ql-editor pre {
        background: #f0f0f0;
        border-radius: 3px;
    }
    .ql-snow .ql-editor pre {
        white-space: pre-wrap;
        margin-block-end: 5px;
        margin-block-start: 5px;
        padding: 5px 10px;
    }
    .ql-snow .ql-editor code {
        font-size: 85%;
        padding: 2px 4px;
    }
    .ql-snow .ql-editor pre.ql-syntax {
        background: #23241f;
        color: #f8f8f2;
        overflow: visible;
    }
    .ql-snow .ql-editor img {
        max-width: 100%;
    }
    .ql-snow .ql-picker {
        color: #444;
        display: inline-block;
        float: left;
        inset-inline-start: 0;
        font-size: 14px;
        font-weight: 500;
        height: 24px;
        position: relative;
        vertical-align: middle;
    }
    .ql-snow .ql-picker-label {
        cursor: pointer;
        display: inline-block;
        height: 100%;
        padding-inline-start: 8px;
        padding-inline-end: 2px;
        position: relative;
        width: 100%;
    }
    .ql-snow .ql-picker-label::before {
        display: inline-block;
        line-height: 22px;
    }
    .ql-snow .ql-picker-options {
        background: #fff;
        display: none;
        min-width: 100%;
        padding: 4px 8px;
        position: absolute;
        white-space: nowrap;
    }
    .ql-snow .ql-picker-options .ql-picker-item {
        cursor: pointer;
        display: block;
        padding-block-end: 5px;
        padding-block-start: 5px;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-label {
        color: #ccc;
        z-index: 2;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-fill {
        fill: #ccc;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-stroke {
        stroke: #ccc;
    }
    .ql-snow .ql-picker.ql-expanded .ql-picker-options {
        display: block;
        margin-block-start: -1px;
        top: 100%;
        z-index: 1;
    }
    .ql-snow .ql-color-picker,
    .ql-snow .ql-icon-picker {
        width: 28px;
    }
    .ql-snow .ql-color-picker .ql-picker-label,
    .ql-snow .ql-icon-picker .ql-picker-label {
        padding: 2px 4px;
    }
    .ql-snow .ql-color-picker .ql-picker-label svg,
    .ql-snow .ql-icon-picker .ql-picker-label svg {
        inset-inline-end: 4px;
    }
    .ql-snow .ql-icon-picker .ql-picker-options {
        padding: 4px 0;
    }
    .ql-snow .ql-icon-picker .ql-picker-item {
        height: 24px;
        width: 24px;
        padding: 2px 4px;
    }
    .ql-snow .ql-color-picker .ql-picker-options {
        padding: 3px 5px;
        width: 152px;
    }
    .ql-snow .ql-color-picker .ql-picker-item {
        border: 1px solid transparent;
        float: left;
        height: 16px;
        margin: 2px;
        padding: 0;
        width: 16px;
    }
    .ql-snow .ql-picker:not(.ql-color-picker):not(.ql-icon-picker) svg {
        position: absolute;
        margin-block-start: -9px;
        inset-inline-end: 0;
        top: 50%;
        width: 18px;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-font .ql-picker-label[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-label]:not([data-label=''])::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-label]:not([data-label=''])::before {
        content: attr(data-label);
    }
    .ql-snow .ql-picker.ql-header {
        width: 98px;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item::before {
        content: 'Normal';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='1']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='1']::before {
        content: 'Heading 1';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='2']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='2']::before {
        content: 'Heading 2';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='3']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='3']::before {
        content: 'Heading 3';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='4']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='4']::before {
        content: 'Heading 4';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='5']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='5']::before {
        content: 'Heading 5';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-label[data-value='6']::before,
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='6']::before {
        content: 'Heading 6';
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='1']::before {
        font-size: 2rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='2']::before {
        font-size: 1.5rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='3']::before {
        font-size: 1.17rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='4']::before {
        font-size: 1rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='5']::before {
        font-size: 0.83rem;
    }
    .ql-snow .ql-picker.ql-header .ql-picker-item[data-value='6']::before {
        font-size: 0.67rem;
    }
    .ql-snow .ql-picker.ql-font {
        width: 108px;
    }
    .ql-snow .ql-picker.ql-font .ql-picker-label::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item::before {
        content: 'Sans Serif';
    }
    .ql-snow .ql-picker.ql-font .ql-picker-label[data-value='serif']::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='serif']::before {
        content: 'Serif';
    }
    .ql-snow .ql-picker.ql-font .ql-picker-label[data-value='monospace']::before,
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='monospace']::before {
        content: 'Monospace';
    }
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='serif']::before {
        font-family:
            Georgia,
            Times New Roman,
            serif;
    }
    .ql-snow .ql-picker.ql-font .ql-picker-item[data-value='monospace']::before {
        font-family:
            Monaco,
            Courier New,
            monospace;
    }
    .ql-snow .ql-picker.ql-size {
        width: 98px;
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item::before {
        content: 'Normal';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-value='small']::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='small']::before {
        content: 'Small';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-value='large']::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='large']::before {
        content: 'Large';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-label[data-value='huge']::before,
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='huge']::before {
        content: 'Huge';
    }
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='small']::before {
        font-size: 10px;
    }
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='large']::before {
        font-size: 18px;
    }
    .ql-snow .ql-picker.ql-size .ql-picker-item[data-value='huge']::before {
        font-size: 32px;
    }
    .ql-snow .ql-color-picker.ql-background .ql-picker-item {
        background: #fff;
    }
    .ql-snow .ql-color-picker.ql-color .ql-picker-item {
        background: #000;
    }
    .ql-toolbar.ql-snow {
        border: 1px solid #ccc;
        box-sizing: border-box;
        font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
        padding: 8px;
    }
    .ql-toolbar.ql-snow .ql-formats {
        margin-inline-end: 15px;
    }
    .ql-toolbar.ql-snow .ql-picker-label {
        border: 1px solid transparent;
    }
    .ql-toolbar.ql-snow .ql-picker-options {
        border: 1px solid transparent;
        box-shadow: rgba(0, 0, 0, 0.2) 0 2px 8px;
    }
    .ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label {
        border-color: #ccc;
    }
    .ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options {
        border-color: #ccc;
    }
    .ql-toolbar.ql-snow .ql-color-picker .ql-picker-item.ql-selected,
    .ql-toolbar.ql-snow .ql-color-picker .ql-picker-item:hover {
        border-color: #000;
    }
    .ql-toolbar.ql-snow + .ql-container.ql-snow {
        border-block-start: 0;
    }
    .ql-snow .ql-tooltip {
        background: #fff;
        border: 1px solid #ccc;
        box-shadow: 0 0 5px #ddd;
        color: #444;
        padding: 5px 12px;
        white-space: nowrap;
    }
    .ql-snow .ql-tooltip::before {
        content: 'Visit URL:';
        line-height: 26px;
        margin-inline-end: 8px;
    }
    .ql-snow .ql-tooltip input[type='text'] {
        display: none;
        border: 1px solid #ccc;
        font-size: 13px;
        height: 26px;
        margin: 0;
        padding: 3px 5px;
        width: 170px;
    }
    .ql-snow .ql-tooltip a.ql-preview {
        display: inline-block;
        max-width: 200px;
        overflow-x: hidden;
        text-overflow: ellipsis;
        vertical-align: top;
    }
    .ql-snow .ql-tooltip a.ql-action::after {
        border-inline-end: 1px solid #ccc;
        content: 'Edit';
        margin-inline-start: 16px;
        padding-inline-end: 8px;
    }
    .ql-snow .ql-tooltip a.ql-remove::before {
        content: 'Remove';
        margin-inline-start: 8px;
    }
    .ql-snow .ql-tooltip a {
        line-height: 26px;
    }
    .ql-snow .ql-tooltip.ql-editing a.ql-preview,
    .ql-snow .ql-tooltip.ql-editing a.ql-remove {
        display: none;
    }
    .ql-snow .ql-tooltip.ql-editing input[type='text'] {
        display: inline-block;
    }
    .ql-snow .ql-tooltip.ql-editing a.ql-action::after {
        border-inline-end: 0;
        content: 'Save';
        padding-inline-end: 0;
    }
    .ql-snow .ql-tooltip[data-mode='link']::before {
        content: 'Enter link:';
    }
    .ql-snow .ql-tooltip[data-mode='formula']::before {
        content: 'Enter formula:';
    }
    .ql-snow .ql-tooltip[data-mode='video']::before {
        content: 'Enter video:';
    }
    .ql-snow a {
        color: #06c;
    }
    .ql-container.ql-snow {
        border: 1px solid #ccc;
    }

    .p-editor {
        display: block;
    }

    .p-editor .p-editor-toolbar {
        background: dt('editor.toolbar.background');
        border-start-end-radius: dt('editor.toolbar.border.radius');
        border-start-start-radius: dt('editor.toolbar.border.radius');
    }

    .p-editor .p-editor-toolbar.ql-snow {
        border: 1px solid dt('editor.toolbar.border.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-stroke {
        stroke: dt('editor.toolbar.item.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-fill {
        fill: dt('editor.toolbar.item.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label {
        border: 0 none;
        color: dt('editor.toolbar.item.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover {
        color: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover .ql-stroke {
        stroke: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover .ql-fill {
        fill: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label {
        color: dt('editor.toolbar.item.active.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-stroke {
        stroke: dt('editor.toolbar.item.active.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-fill {
        fill: dt('editor.toolbar.item.active.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options {
        background: dt('editor.overlay.background');
        border: 1px solid dt('editor.overlay.border.color');
        box-shadow: dt('editor.overlay.shadow');
        border-radius: dt('editor.overlay.border.radius');
        padding: dt('editor.overlay.padding');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options .ql-picker-item {
        color: dt('editor.overlay.option.color');
        border-radius: dt('editor.overlay.option.border.radius');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options .ql-picker-item:hover {
        background: dt('editor.overlay.option.focus.background');
        color: dt('editor.overlay.option.focus.color');
    }

    .p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded:not(.ql-color-picker, .ql-icon-picker) .ql-picker-item {
        padding: dt('editor.overlay.option.padding');
    }

    .p-editor .p-editor-content {
        border-end-end-radius: dt('editor.content.border.radius');
        border-end-start-radius: dt('editor.content.border.radius');
    }

    .p-editor .p-editor-content.ql-snow {
        border: 1px solid dt('editor.content.border.color');
    }

    .p-editor .p-editor-content .ql-editor {
        background: dt('editor.content.background');
        color: dt('editor.content.color');
        border-end-end-radius: dt('editor.content.border.radius');
        border-end-start-radius: dt('editor.content.border.radius');
    }

    .p-editor .ql-snow.ql-toolbar button:hover,
    .p-editor .ql-snow.ql-toolbar button:focus {
        color: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .ql-snow.ql-toolbar button:hover .ql-stroke,
    .p-editor .ql-snow.ql-toolbar button:focus .ql-stroke {
        stroke: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .ql-snow.ql-toolbar button:hover .ql-fill,
    .p-editor .ql-snow.ql-toolbar button:focus .ql-fill {
        fill: dt('editor.toolbar.item.hover.color');
    }

    .p-editor .ql-snow.ql-toolbar button.ql-active,
    .p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active,
    .p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected {
        color: dt('editor.toolbar.item.active.color');
    }

    .p-editor .ql-snow.ql-toolbar button.ql-active .ql-stroke,
    .p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke,
    .p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke {
        stroke: dt('editor.toolbar.item.active.color');
    }

    .p-editor .ql-snow.ql-toolbar button.ql-active .ql-fill,
    .p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-fill,
    .p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-fill {
        fill: dt('editor.toolbar.item.active.color');
    }

    .p-editor .ql-snow.ql-toolbar button.ql-active .ql-picker-label,
    .p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-picker-label,
    .p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-picker-label {
        color: dt('editor.toolbar.item.active.color');
    }
`;var Cn=["header"],hn=[[["p-header"]]],vn=["p-header"];function xn(n,i){n&1&&le(0)}function yn(n,i){if(n&1&&(s(0,"div",2),oe(1),x(2,xn,1,0,"ng-container",3),a()),n&2){let e=c();F(e.cx("toolbar")),d("pBind",e.ptm("toolbar")),l(2),d("ngTemplateOutlet",e.headerTemplate||e._headerTemplate)}}function kn(n,i){if(n&1&&(s(0,"div",2)(1,"span",4)(2,"select",5)(3,"option",6),m(4,"Heading"),a(),s(5,"option",7),m(6,"Subheading"),a(),s(7,"option",8),m(8,"Normal"),a()(),s(9,"select",9)(10,"option",8),m(11,"Sans Serif"),a(),s(12,"option",10),m(13,"Serif"),a(),s(14,"option",11),m(15,"Monospace"),a()()(),s(16,"span",4),v(17,"button",12)(18,"button",13)(19,"button",14),a(),s(20,"span",4),v(21,"select",15)(22,"select",16),a(),s(23,"span",4),v(24,"button",17)(25,"button",18),s(26,"select",19),v(27,"option",8),s(28,"option",20),m(29,"center"),a(),s(30,"option",21),m(31,"right"),a(),s(32,"option",22),m(33,"justify"),a()()(),s(34,"span",4),v(35,"button",23)(36,"button",24)(37,"button",25),a(),s(38,"span",4),v(39,"button",26),a()()),n&2){let e=c();F(e.cx("toolbar")),d("pBind",e.ptm("toolbar")),l(),d("pBind",e.ptm("formats")),l(),d("pBind",e.ptm("header")),l(),d("pBind",e.ptm("option")),l(2),d("pBind",e.ptm("option")),l(2),d("pBind",e.ptm("option")),l(2),d("pBind",e.ptm("select")),l(),d("pBind",e.ptm("option")),l(2),d("pBind",e.ptm("option")),l(2),d("pBind",e.ptm("option")),l(2),d("pBind",e.ptm("formats")),l(),d("pBind",e.ptm("bold")),l(),d("pBind",e.ptm("italic")),l(),d("pBind",e.ptm("underline")),l(),d("pBind",e.ptm("formats")),l(),d("pBind",e.ptm("color")),l(),d("pBind",e.ptm("background")),l(),d("pBind",e.ptm("formats")),l(),d("pBind",e.ptm("list")),l(),d("pBind",e.ptm("list")),l(),d("pBind",e.ptm("select")),l(),d("pBind",e.ptm("option")),l(),d("pBind",e.ptm("option")),l(2),d("pBind",e.ptm("option")),l(2),d("pBind",e.ptm("option")),l(2),d("pBind",e.ptm("formats")),l(),d("pBind",e.ptm("link")),l(),d("pBind",e.ptm("image")),l(),d("pBind",e.ptm("codeBlock")),l(),d("pBind",e.ptm("formats")),l(),d("pBind",e.ptm("clean"))}}var wn={root:({instance:n})=>["p-editor",{"p-invalid":n.invalid()}],toolbar:"p-editor-toolbar",content:"p-editor-content"},rn=(()=>{class n extends $e{name="editor";style=on;classes=wn;static \u0275fac=(()=>{let e;return function(o){return(e||(e=Ve(n)))(o||n)}})();static \u0275prov=De({token:n,factory:n.\u0275fac})}return n})();var ln=new Oe("EDITOR_INSTANCE"),Sn={provide:Nt,useExisting:vt(()=>Ge),multi:!0},Ge=(()=>{class n extends Zt{$pcEditor=S(ln,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(H,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}style;styleClass;placeholder;formats;modules;bounds;scrollingContainer;debug;get readonly(){return this._readonly}set readonly(e){this._readonly=e,this.quill&&(this._readonly?this.quill.disable():this.quill.enable())}onEditorInit=new z;onTextChange=new z;onSelectionChange=new z;onEditorChange=new z;onFocus=new z;onBlur=new z;toolbar;value;delayedCommand=null;_readonly=!1;quill;dynamicQuill;headerTemplate;templates;_headerTemplate;get isAttachedQuillEditorToDOM(){return this.quillElements?.editorElement?.isConnected}quillElements;focusListener=null;blurListener=null;_componentStyle=S(rn);constructor(){super(),Y(()=>{this.initQuillElements(),this.initQuillEditor()})}onAfterContentInit(){this.templates.forEach(e=>{e.getType()==="header"&&(this.headerTemplate=e.template)})}writeControlValue(e){if(this.value=e,this.quill)if(e){let t=()=>{this.quill.setContents(this.quill.clipboard.convert(this.dynamicQuill.version.startsWith("2")?{html:this.value}:this.value))};this.isAttachedQuillEditorToDOM?t():this.delayedCommand=t}else{let t=()=>{this.quill.setText("")};this.isAttachedQuillEditorToDOM?t():this.delayedCommand=t}}getQuill(){return this.quill}initQuillEditor(){It(this.platformId)||(this.dynamicQuill?this.createQuillEditor():import("./chunk-RJWEKXEH.js").then(e=>{this.dynamicQuill=e.default,this.createQuillEditor()}).catch(e=>console.error(e.message)))}createQuillEditor(){this.initQuillElements();let{toolbarElement:e,editorElement:t}=this.quillElements,o={toolbar:e},r=this.modules?q(q({},o),this.modules):o;this.quill=new this.dynamicQuill(t,{modules:r,placeholder:this.placeholder,readOnly:this.readonly,theme:"snow",formats:this.formats,bounds:this.bounds,debug:this.debug,scrollingContainer:this.scrollingContainer});let p=this.dynamicQuill.version.startsWith("2");this.value&&this.quill.setContents(this.quill.clipboard.convert(p?{html:this.value}:this.value)),this.quill.on("text-change",(U,Z,ne)=>{if(ne==="user"){let $=p?this.quill.getSemanticHTML():G(t,".ql-editor")?.innerHTML,gn=this.quill.getText().trim();$==="<p><br></p>"&&($=null),this.onTextChange.emit({htmlValue:$,textValue:gn,delta:U,source:ne}),this.onModelChange($),this.onModelTouched()}}),this.quill.on("selection-change",(U,Z,ne)=>{this.onSelectionChange.emit({range:U,oldRange:Z,source:ne})}),this.quill.on("editor-change",(U,...Z)=>{this.onEditorChange.emit({eventName:U,args:Z})});let E=this.quill.root;this.focusListener=()=>{this.onFocus.emit({source:"user"})},this.blurListener=()=>{this.onBlur.emit({source:"user"})},E.addEventListener("focus",this.focusListener),E.addEventListener("blur",this.blurListener),this.onEditorInit.emit({editor:this.quill})}onDestroy(){if(this.quill&&this.quill.root){let e=this.quill.root;this.focusListener&&(e.removeEventListener("focus",this.focusListener),this.focusListener=null),this.blurListener&&(e.removeEventListener("blur",this.blurListener),this.blurListener=null)}}initQuillElements(){this.quillElements||(this.quillElements={editorElement:G(this.el.nativeElement,"div.p-editor-content"),toolbarElement:G(this.el.nativeElement,"div.p-editor-toolbar")})}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=T({type:n,selectors:[["p-editor"]],contentQueries:function(t,o,r){if(t&1&&(V(r,Qt,5),V(r,Cn,4),V(r,ze,4)),t&2){let p;I(p=j())&&(o.toolbar=p.first),I(p=j())&&(o.headerTemplate=p.first),I(p=j())&&(o.templates=p)}},hostVars:2,hostBindings:function(t,o){t&2&&F(o.cn(o.cx("root"),o.styleClass))},inputs:{style:"style",styleClass:"styleClass",placeholder:"placeholder",formats:"formats",modules:"modules",bounds:"bounds",scrollingContainer:"scrollingContainer",debug:"debug",readonly:"readonly"},outputs:{onEditorInit:"onInit",onTextChange:"onTextChange",onSelectionChange:"onSelectionChange",onEditorChange:"onEditorChange",onFocus:"onFocus",onBlur:"onBlur"},features:[me([Sn,rn,{provide:ln,useExisting:n},{provide:Ue,useExisting:n}]),je([H]),Ie],ngContentSelectors:vn,decls:3,vars:6,consts:[[3,"class","pBind",4,"ngIf"],[3,"ngStyle","pBind"],[3,"pBind"],[4,"ngTemplateOutlet"],[1,"ql-formats",3,"pBind"],[1,"ql-header",3,"pBind"],["value","1",3,"pBind"],["value","2",3,"pBind"],["selected","",3,"pBind"],[1,"ql-font",3,"pBind"],["value","serif",3,"pBind"],["value","monospace",3,"pBind"],["aria-label","Bold","type","button",1,"ql-bold",3,"pBind"],["aria-label","Italic","type","button",1,"ql-italic",3,"pBind"],["aria-label","Underline","type","button",1,"ql-underline",3,"pBind"],[1,"ql-color",3,"pBind"],[1,"ql-background",3,"pBind"],["value","ordered","aria-label","Ordered List","type","button",1,"ql-list",3,"pBind"],["value","bullet","aria-label","Unordered List","type","button",1,"ql-list",3,"pBind"],[1,"ql-align",3,"pBind"],["value","center",3,"pBind"],["value","right",3,"pBind"],["value","justify",3,"pBind"],["aria-label","Insert Link","type","button",1,"ql-link",3,"pBind"],["aria-label","Insert Image","type","button",1,"ql-image",3,"pBind"],["aria-label","Insert Code Block","type","button",1,"ql-code-block",3,"pBind"],["aria-label","Remove Styles","type","button",1,"ql-clean",3,"pBind"]],template:function(t,o){t&1&&(se(hn),x(0,yn,3,4,"div",0)(1,kn,40,33,"div",0),v(2,"div",1)),t&2&&(d("ngIf",o.toolbar||o.headerTemplate||o._headerTemplate),l(),d("ngIf",!o.toolbar&&!o.headerTemplate&&!o._headerTemplate),l(),F(o.cx("content")),d("ngStyle",o.style)("pBind",o.ptm("content")))},dependencies:[Ae,Le,Ne,Vt,fe,Gt,H],encapsulation:2,changeDetection:0})}return n})(),sn=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=lt({type:n});static \u0275inj=ot({imports:[Ge,fe,fe]})}return n})();var ft=[{id:"satisfaction",label:"Cuestionario de satisfacci\xF3n",detail:"Sin puntaje \xB7 Opini\xF3n del participante",icon:"pi pi-comments"},{id:"questions",label:"Preguntas",detail:"Con puntaje \xB7 Nota m\xEDnima",icon:"pi pi-question-circle"},{id:"multimedia",label:"Multimedia",detail:"Video, texto, im\xE1genes y PDF",icon:"pi pi-play"}];function gt(n,i,e,t=!1){let o={id:n,order:i,title:e.title,description:e.description,required:t,status:"draft"};switch(e.type){case"multimedia":return h(q({},o),{type:e.type,blocks:[]});case"questions":return h(q({},o),{type:e.type,questions:[],passingScore:0});case"satisfaction":return h(q({},o),{type:e.type,questions:[]})}}function Ze(n){return n.type==="multimedia"?n.blocks.length>0:n.questions.length>0||n.type==="questions"&&n.passingScore>0}function an(n){return{id:n.id,title:n.title,contentType:ft.find(i=>i.id===n.type)?.label,status:{draft:"Borrador",published:"Publicado",editing:"En edici\xF3n"}[n.status]}}var cn=`
    .p-confirmdialog .p-dialog-content {
        display: flex;
        align-items: center;
        gap: dt('confirmdialog.content.gap');
    }

    .p-confirmdialog-icon {
        color: dt('confirmdialog.icon.color');
        font-size: dt('confirmdialog.icon.size');
        width: dt('confirmdialog.icon.size');
        height: dt('confirmdialog.icon.size');
    }
`;var Tn=["header"],En=["footer"],Dn=["rejecticon"],On=["accepticon"],Bn=["message"],Pn=["icon"],Vn=["headless"],In=[[["p-footer"]]],jn=["p-footer"],Fn=(n,i,e)=>({$implicit:n,onAccept:i,onReject:e}),Qn=n=>({$implicit:n});function Ln(n,i){n&1&&le(0)}function Nn(n,i){if(n&1&&x(0,Ln,1,0,"ng-container",7),n&2){let e=c(2);d("ngTemplateOutlet",e.headlessTemplate||e._headlessTemplate)("ngTemplateOutletContext",Tt(2,Fn,e.confirmation,e.onAccept.bind(e),e.onReject.bind(e)))}}function An(n,i){n&1&&x(0,Nn,1,6,"ng-template",null,2,Q)}function Rn(n,i){n&1&&le(0)}function zn(n,i){if(n&1&&x(0,Rn,1,0,"ng-container",8),n&2){let e=c(3);d("ngTemplateOutlet",e.headerTemplate||e._headerTemplate)}}function $n(n,i){n&1&&x(0,zn,1,1,"ng-template",null,4,Q)}function Hn(n,i){}function Un(n,i){n&1&&x(0,Hn,0,0,"ng-template")}function Jn(n,i){if(n&1&&x(0,Un,1,0,null,8),n&2){let e=c(3);d("ngTemplateOutlet",e.iconTemplate||e._iconTemplate)}}function Wn(n,i){if(n&1&&v(0,"i",12),n&2){let e=c(4);F(e.option("icon")),d("ngClass",e.cx("icon"))("pBind",e.ptm("icon"))}}function Gn(n,i){if(n&1&&x(0,Wn,1,4,"i",11),n&2){let e=c(3);d("ngIf",e.option("icon"))}}function Zn(n,i){}function Yn(n,i){n&1&&x(0,Zn,0,0,"ng-template")}function Kn(n,i){if(n&1&&x(0,Yn,1,0,null,7),n&2){let e=c(3);d("ngTemplateOutlet",e.messageTemplate||e._messageTemplate)("ngTemplateOutletContext",ue(2,Qn,e.confirmation))}}function Xn(n,i){if(n&1&&v(0,"span",13),n&2){let e=c(3);F(e.cx("message")),d("pBind",e.ptm("message"))("innerHTML",e.option("message"),kt)}}function ei(n,i){if(n&1&&(g(0,Jn,1,1)(1,Gn,1,1,"i",9),g(2,Kn,1,4)(3,Xn,1,4,"span",10)),n&2){let e=c(2);b(e.iconTemplate||e._iconTemplate?0:!e.iconTemplate&&!e._iconTemplate&&!e._messageTemplate&&!e.messageTemplate?1:-1),l(2),b(e.messageTemplate||e._messageTemplate?2:3)}}function ti(n,i){if(n&1&&(g(0,$n,2,0),x(1,ei,4,2,"ng-template",null,3,Q)),n&2){let e=c();b(e.headerTemplate||e._headerTemplate?0:-1)}}function ni(n,i){n&1&&le(0)}function ii(n,i){if(n&1&&(oe(0),x(1,ni,1,0,"ng-container",8)),n&2){let e=c(2);l(),d("ngTemplateOutlet",e.footerTemplate||e._footerTemplate)}}function oi(n,i){if(n&1&&v(0,"i",18),n&2){let e=c(6);F(e.option("rejectIcon")),d("pBind",e.ptm("pcRejectButton").icon)}}function ri(n,i){if(n&1&&x(0,oi,1,3,"i",17),n&2){let e=c(5);d("ngIf",e.option("rejectIcon"))}}function li(n,i){}function si(n,i){n&1&&x(0,li,0,0,"ng-template")}function ai(n,i){if(n&1&&(g(0,ri,1,1,"i",16),x(1,si,1,0,null,8)),n&2){let e=c(4);b(e.rejectIcon&&!e.rejectIconTemplate&&!e._rejectIconTemplate?0:-1),l(),d("ngTemplateOutlet",e.rejectIconTemplate||e._rejectIconTemplate)}}function ci(n,i){if(n&1){let e=C();s(0,"p-button",15),f("onClick",function(){u(e);let o=c(3);return _(o.onReject())}),x(1,ai,2,2,"ng-template",null,5,Q),a()}if(n&2){let e=c(3);d("pt",e.ptm("pcRejectButton"))("label",e.rejectButtonLabel)("styleClass",e.getButtonStyleClass("pcRejectButton","rejectButtonStyleClass"))("ariaLabel",e.option("rejectButtonProps","ariaLabel"))("buttonProps",e.getRejectButtonProps())}}function di(n,i){if(n&1&&v(0,"i",18),n&2){let e=c(6);F(e.option("acceptIcon")),d("pBind",e.ptm("pcAcceptButton").icon)}}function pi(n,i){if(n&1&&x(0,di,1,3,"i",17),n&2){let e=c(5);d("ngIf",e.option("acceptIcon"))}}function mi(n,i){}function ui(n,i){n&1&&x(0,mi,0,0,"ng-template")}function _i(n,i){if(n&1&&(g(0,pi,1,1,"i",16),x(1,ui,1,0,null,8)),n&2){let e=c(4);b(e.acceptIcon&&!e._acceptIconTemplate&&!e.acceptIconTemplate?0:-1),l(),d("ngTemplateOutlet",e.acceptIconTemplate||e._acceptIconTemplate)}}function fi(n,i){if(n&1){let e=C();s(0,"p-button",15),f("onClick",function(){u(e);let o=c(3);return _(o.onAccept())}),x(1,_i,2,2,"ng-template",null,5,Q),a()}if(n&2){let e=c(3);d("pt",e.ptm("pcAcceptButton"))("label",e.acceptButtonLabel)("styleClass",e.getButtonStyleClass("pcAcceptButton","acceptButtonStyleClass"))("ariaLabel",e.option("acceptButtonProps","ariaLabel"))("buttonProps",e.getAcceptButtonProps())}}function gi(n,i){if(n&1&&x(0,ci,3,5,"p-button",14)(1,fi,3,5,"p-button",14),n&2){let e=c(2);d("ngIf",e.option("rejectVisible")),l(),d("ngIf",e.option("acceptVisible"))}}function bi(n,i){if(n&1&&(g(0,ii,2,1),g(1,gi,2,2)),n&2){let e=c();b(e.footerTemplate||e._footerTemplate?0:-1),l(),b(!e.footerTemplate&&!e._footerTemplate?1:-1)}}var qi={root:"p-confirmdialog",icon:"p-confirmdialog-icon",message:"p-confirmdialog-message",pcRejectButton:"p-confirmdialog-reject-button",pcAcceptButton:"p-confirmdialog-accept-button"},dn=(()=>{class n extends $e{name="confirmdialog";style=cn;classes=qi;static \u0275fac=(()=>{let e;return function(o){return(e||(e=Ve(n)))(o||n)}})();static \u0275prov=De({token:n,factory:n.\u0275fac})}return n})();var pn=new Oe("CONFIRMDIALOG_INSTANCE"),Ci=dt([Re({transform:"{{transform}}",opacity:0}),at("{{transition}}",Re({transform:"none",opacity:1}))]),hi=dt([at("{{transition}}",Re({transform:"{{transform}}",opacity:0}))]),mn=(()=>{class n extends Wt{confirmationService;zone;$pcConfirmDialog=S(pn,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(H,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm("host"))}header;icon;message;get style(){return this._style}set style(e){this._style=e,this.cd.markForCheck()}styleClass;maskStyleClass;acceptIcon;acceptLabel;closeAriaLabel;acceptAriaLabel;acceptVisible=!0;rejectIcon;rejectLabel;rejectAriaLabel;rejectVisible=!0;acceptButtonStyleClass;rejectButtonStyleClass;closeOnEscape=!0;dismissableMask;blockScroll=!0;rtl=!1;closable=!0;appendTo="body";key;autoZIndex=!0;baseZIndex=0;transitionOptions="150ms cubic-bezier(0, 0, 0.2, 1)";focusTrap=!0;defaultFocus="accept";breakpoints;modal=!0;get visible(){return this._visible}set visible(e){this._visible=e,this._visible&&!this.maskVisible&&(this.maskVisible=!0),this.cd.markForCheck()}get position(){return this._position}set position(e){switch(this._position=e,e){case"topleft":case"bottomleft":case"left":this.transformOptions="translate3d(-100%, 0px, 0px)";break;case"topright":case"bottomright":case"right":this.transformOptions="translate3d(100%, 0px, 0px)";break;case"bottom":this.transformOptions="translate3d(0px, 100%, 0px)";break;case"top":this.transformOptions="translate3d(0px, -100%, 0px)";break;default:this.transformOptions="scale(0.7)";break}}draggable=!0;onHide=new z;footer;_componentStyle=S(dn);headerTemplate;footerTemplate;rejectIconTemplate;acceptIconTemplate;messageTemplate;iconTemplate;headlessTemplate;templates;_headerTemplate;_footerTemplate;_rejectIconTemplate;_acceptIconTemplate;_messageTemplate;_iconTemplate;_headlessTemplate;confirmation;_visible;_style;maskVisible;dialog;wrapper;contentContainer;subscription;preWidth;_position="center";transformOptions="scale(0.7)";styleElement;id=ut("pn_id_");ariaLabelledBy=this.getAriaLabelledBy();translationSubscription;constructor(e,t){super(),this.confirmationService=e,this.zone=t,this.subscription=this.confirmationService.requireConfirmation$.subscribe(o=>{if(!o){this.hide();return}o.key===this.key&&(this.confirmation=o,Object.keys(o).forEach(p=>{this[p]=o[p]}),this.confirmation.accept&&(this.confirmation.acceptEvent=new z,this.confirmation.acceptEvent.subscribe(this.confirmation.accept)),this.confirmation.reject&&(this.confirmation.rejectEvent=new z,this.confirmation.rejectEvent.subscribe(this.confirmation.reject)),this.visible=!0)})}onInit(){this.breakpoints&&this.createStyle(),this.translationSubscription=this.config.translationObserver.subscribe(()=>{this.visible&&this.cd.markForCheck()})}onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case"header":this._headerTemplate=e.template;break;case"footer":this._footerTemplate=e.template;break;case"message":this._messageTemplate=e.template;break;case"icon":this._iconTemplate=e.template;break;case"rejecticon":this._rejectIconTemplate=e.template;break;case"accepticon":this._acceptIconTemplate=e.template;break;case"headless":this._headlessTemplate=e.template;break}})}getAriaLabelledBy(){return this.header!==null?ut("pn_id_")+"_header":null}option(e,t){let o=this;if(o.hasOwnProperty(e))return t?o[t]:o[e]}getButtonStyleClass(e,t){let o=this.cx(e),r=this.option(t);return[o,r].filter(Boolean).join(" ")}getElementToFocus(){if(this.dialog?.el?.nativeElement)switch(this.option("defaultFocus")){case"accept":return G(this.dialog.el.nativeElement,".p-confirm-dialog-accept");case"reject":return G(this.dialog.el.nativeElement,".p-confirm-dialog-reject");case"close":return G(this.dialog.el.nativeElement,".p-dialog-header-close");case"none":return null;default:return G(this.dialog.el.nativeElement,".p-confirm-dialog-accept")}}createStyle(){if(!this.styleElement){this.styleElement=this.document.createElement("style"),this.styleElement.type="text/css",mt(this.styleElement,"nonce",this.config?.csp()?.nonce),this.document.head.appendChild(this.styleElement);let e="";for(let t in this.breakpoints)e+=`
                    @media screen and (max-width: ${t}) {
                        .p-dialog[${this.id}] {
                            width: ${this.breakpoints[t]} !important;
                        }
                    }
                `;this.styleElement.innerHTML=e,mt(this.styleElement,"nonce",this.config?.csp()?.nonce)}}close(){this.confirmation?.rejectEvent&&this.confirmation.rejectEvent.emit(_e.CANCEL),this.hide(_e.CANCEL)}hide(e){this.onHide.emit(e),this.visible=!1,this.unsubscribeConfirmationEvents(),this.confirmation=null}destroyStyle(){this.styleElement&&(this.document.head.removeChild(this.styleElement),this.styleElement=null)}onDestroy(){this.subscription.unsubscribe(),this.unsubscribeConfirmationEvents(),this.translationSubscription&&this.translationSubscription.unsubscribe(),this.destroyStyle()}onVisibleChange(e){e?this.visible=e:this.close()}onAccept(){this.confirmation&&this.confirmation.acceptEvent&&this.confirmation.acceptEvent.emit(),this.hide(_e.ACCEPT)}onReject(){this.confirmation&&this.confirmation.rejectEvent&&this.confirmation.rejectEvent.emit(_e.REJECT),this.hide(_e.REJECT)}unsubscribeConfirmationEvents(){this.confirmation&&(this.confirmation.acceptEvent?.unsubscribe(),this.confirmation.rejectEvent?.unsubscribe())}get acceptButtonLabel(){return this.option("acceptLabel")||this.getAcceptButtonProps()?.label||this.config.getTranslation(_t.ACCEPT)}get rejectButtonLabel(){return this.option("rejectLabel")||this.getRejectButtonProps()?.label||this.config.getTranslation(_t.REJECT)}getAcceptButtonProps(){return this.option("acceptButtonProps")}getRejectButtonProps(){return this.option("rejectButtonProps")}static \u0275fac=function(t){return new(t||n)(rt(Te),rt(St))};static \u0275cmp=T({type:n,selectors:[["p-confirmDialog"],["p-confirmdialog"],["p-confirm-dialog"]],contentQueries:function(t,o,r){if(t&1&&(V(r,Lt,5),V(r,Tn,4),V(r,En,4),V(r,Dn,4),V(r,On,4),V(r,Bn,4),V(r,Pn,4),V(r,Vn,4),V(r,ze,4)),t&2){let p;I(p=j())&&(o.footer=p.first),I(p=j())&&(o.headerTemplate=p.first),I(p=j())&&(o.footerTemplate=p.first),I(p=j())&&(o.rejectIconTemplate=p.first),I(p=j())&&(o.acceptIconTemplate=p.first),I(p=j())&&(o.messageTemplate=p.first),I(p=j())&&(o.iconTemplate=p.first),I(p=j())&&(o.headlessTemplate=p.first),I(p=j())&&(o.templates=p)}},inputs:{header:"header",icon:"icon",message:"message",style:"style",styleClass:"styleClass",maskStyleClass:"maskStyleClass",acceptIcon:"acceptIcon",acceptLabel:"acceptLabel",closeAriaLabel:"closeAriaLabel",acceptAriaLabel:"acceptAriaLabel",acceptVisible:[2,"acceptVisible","acceptVisible",R],rejectIcon:"rejectIcon",rejectLabel:"rejectLabel",rejectAriaLabel:"rejectAriaLabel",rejectVisible:[2,"rejectVisible","rejectVisible",R],acceptButtonStyleClass:"acceptButtonStyleClass",rejectButtonStyleClass:"rejectButtonStyleClass",closeOnEscape:[2,"closeOnEscape","closeOnEscape",R],dismissableMask:[2,"dismissableMask","dismissableMask",R],blockScroll:[2,"blockScroll","blockScroll",R],rtl:[2,"rtl","rtl",R],closable:[2,"closable","closable",R],appendTo:"appendTo",key:"key",autoZIndex:[2,"autoZIndex","autoZIndex",R],baseZIndex:[2,"baseZIndex","baseZIndex",Ot],transitionOptions:"transitionOptions",focusTrap:[2,"focusTrap","focusTrap",R],defaultFocus:"defaultFocus",breakpoints:"breakpoints",modal:[2,"modal","modal",R],visible:"visible",position:"position",draggable:[2,"draggable","draggable",R]},outputs:{onHide:"onHide"},features:[me([dn,{provide:pn,useExisting:n},{provide:Ue,useExisting:n}]),je([H]),Ie],ngContentSelectors:jn,decls:6,vars:18,consts:[["dialog",""],["footer",""],["headless",""],["content",""],["header",""],["icon",""],["role","alertdialog",3,"visibleChange","pt","visible","closable","styleClass","modal","header","closeOnEscape","blockScroll","appendTo","position","dismissableMask","draggable","baseZIndex","autoZIndex","maskStyleClass"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],[4,"ngTemplateOutlet"],[3,"ngClass","class","pBind"],[3,"class","pBind","innerHTML"],[3,"ngClass","class","pBind",4,"ngIf"],[3,"ngClass","pBind"],[3,"pBind","innerHTML"],[3,"pt","label","styleClass","ariaLabel","buttonProps","onClick",4,"ngIf"],[3,"onClick","pt","label","styleClass","ariaLabel","buttonProps"],[3,"class","pBind"],[3,"class","pBind",4,"ngIf"],[3,"pBind"]],template:function(t,o){if(t&1){let r=C();se(In),s(0,"p-dialog",6,0),f("visibleChange",function(E){return u(r),_(o.onVisibleChange(E))}),g(2,An,2,0)(3,ti,3,1),x(4,bi,2,2,"ng-template",null,1,Q),a()}t&2&&(X(o.style),d("pt",o.pt)("visible",o.visible)("closable",o.option("closable"))("styleClass",o.cn(o.cx("root"),o.styleClass))("modal",o.option("modal"))("header",o.option("header"))("closeOnEscape",o.option("closeOnEscape"))("blockScroll",o.option("blockScroll"))("appendTo",o.option("appendTo"))("position",o.position)("dismissableMask",o.dismissableMask)("draggable",o.draggable)("baseZIndex",o.baseZIndex)("autoZIndex",o.autoZIndex)("maskStyleClass",o.cn(o.cx("mask"),o.maskStyleClass)),l(2),b(o.headlessTemplate||o._headlessTemplate?2:3))},dependencies:[Ae,Pt,Le,Ne,L,ve,fe,H],encapsulation:2,data:{animation:[Ft("animation",[ct("void => visible",[pt(Ci)]),ct("visible => void",[pt(hi)])])]},changeDetection:0})}return n})();function vi(n,i){n&1&&(s(0,"span",7),m(1),a()),n&2&&(l(),M(i))}var Ye=class n{session=k.required();position=k.required();selected=k(!1);first=k(!1);last=k(!1);selectSession=y();reorderSession=y();editSession=y();deleteSession=y();static \u0275fac=function(e){return new(e||n)};static \u0275cmp=T({type:n,selectors:[["app-jne-session-card"]],hostVars:2,hostBindings:function(e,t){e&2&&ae("is-selected",t.selected())},inputs:{session:[1,"session"],position:[1,"position"],selected:[1,"selected"],first:[1,"first"],last:[1,"last"]},outputs:{selectSession:"selectSession",reorderSession:"reorderSession",editSession:"editSession",deleteSession:"deleteSession"},decls:16,vars:16,consts:[["role","group","aria-label","Orden de la sesi\xF3n",1,"order-actions"],["pButton","","type","button","size","small","pTooltip","Mover arriba","tooltipEvent","focus",3,"click","text","disabled"],["aria-hidden","true",1,"pi","pi-arrow-up"],["pButton","","type","button","size","small","pTooltip","Mover abajo","tooltipEvent","focus",3,"click","text","disabled"],["aria-hidden","true",1,"pi","pi-arrow-down"],["pButton","","type","button",1,"session-select",3,"click","text"],[1,"session-title"],[1,"session-meta"],["role","group","aria-label","Acciones de la sesi\xF3n",1,"edit-actions"],["pButton","","type","button","severity","secondary","size","small","pTooltip","Editar sesi\xF3n","tooltipEvent","focus",3,"click","text"],["aria-hidden","true",1,"pi","pi-pencil"],["pButton","","type","button","severity","secondary","size","small","pTooltip","Eliminar sesi\xF3n","tooltipEvent","focus",3,"click","text"],["aria-hidden","true",1,"pi","pi-trash"]],template:function(e,t){if(e&1&&(s(0,"div",0)(1,"button",1),f("click",function(r){return r.stopPropagation(),t.reorderSession.emit({id:t.session().id,direction:"up"})}),v(2,"i",2),a(),s(3,"button",3),f("click",function(r){return r.stopPropagation(),t.reorderSession.emit({id:t.session().id,direction:"down"})}),v(4,"i",4),a()(),s(5,"button",5),f("click",function(){return t.selectSession.emit(t.session().id)}),s(6,"span",6),m(7),a(),g(8,vi,2,1,"span",7),s(9,"span",7),m(10),a()(),s(11,"div",8)(12,"button",9),f("click",function(r){return r.stopPropagation(),t.editSession.emit(t.session().id)}),v(13,"i",10),a(),s(14,"button",11),f("click",function(r){return r.stopPropagation(),t.deleteSession.emit(t.session().id)}),v(15,"i",12),a()()),e&2){let o;l(),d("text",!0)("disabled",t.first()),D("aria-label","Subir "+t.session().title),l(2),d("text",!0)("disabled",t.last()),D("aria-label","Bajar "+t.session().title),l(2),d("text",!0),D("aria-current",t.selected()?"true":null),l(2),ce("",t.position().toString().padStart(2,"0")," \xB7 ",t.session().title),l(),b((o=t.session().contentType)?8:-1,o),l(2),M(t.selected()?"En edici\xF3n":t.session().status??"Borrador"),l(2),d("text",!0),D("aria-label","Editar "+t.session().title),l(2),d("text",!0),D("aria-label","Eliminar "+t.session().title)}},dependencies:[N,Je,Kt],styles:['[_nghost-%COMP%]{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:.4rem;min-height:6.25rem;padding:.45rem;border:1px solid var(--p-content-border-color);border-radius:var(--p-card-border-radius);background:var(--p-surface-0)}.is-selected[_nghost-%COMP%], [_nghost-%COMP%]:hover{border-color:var(--p-primary-700);background:var(--p-primary-50)}.order-actions[_ngcontent-%COMP%]{display:grid;align-content:center;border-radius:var(--p-content-border-radius);background:var(--p-surface-100)}.is-selected[_nghost-%COMP%]   .order-actions[_ngcontent-%COMP%], [_nghost-%COMP%]:hover   .order-actions[_ngcontent-%COMP%]{background:var(--p-primary-100)}.session-select.p-button[_ngcontent-%COMP%]{position:static;display:grid;align-content:start;justify-content:stretch;gap:.3rem;min-width:0;padding:.35rem .15rem;text-align:start;color:var(--p-text-color);overflow-wrap:anywhere}.session-select.p-button.p-button-text[_ngcontent-%COMP%]:hover{background:transparent}.session-select[_ngcontent-%COMP%]:after{position:absolute;inset:0;border-radius:var(--p-card-border-radius);content:""}.session-title[_ngcontent-%COMP%]{font-weight:700}.is-selected[_nghost-%COMP%]   .session-title[_ngcontent-%COMP%], [_nghost-%COMP%]:hover   .session-title[_ngcontent-%COMP%]{color:var(--p-primary-700)}.session-meta[_ngcontent-%COMP%]{color:var(--p-text-muted-color);font-size:.8125rem}.edit-actions[_ngcontent-%COMP%]{display:flex;align-items:flex-start}.order-actions[_ngcontent-%COMP%]   .p-button[_ngcontent-%COMP%], .edit-actions[_ngcontent-%COMP%]   .p-button[_ngcontent-%COMP%]{position:relative;z-index:1;width:1.75rem;min-height:1.75rem;padding:0;color:var(--p-text-muted-color)}.is-selected[_nghost-%COMP%]   .order-actions[_ngcontent-%COMP%]   .p-button[_ngcontent-%COMP%], [_nghost-%COMP%]:hover   .order-actions[_ngcontent-%COMP%]   .p-button[_ngcontent-%COMP%]{color:var(--p-primary-700)}.session-select[_ngcontent-%COMP%]:focus-visible{outline:none}.session-select[_ngcontent-%COMP%]:focus-visible:after, .order-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible, .edit-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--p-primary-700);outline-offset:-2px}'],changeDetection:0})};var xi=["sessionList"],yi=[[["","sessionHeading",""]],"*"],ki=["[sessionHeading]","*"],wi=(n,i)=>i.id;function Si(n,i){n&1&&(s(0,"h2"),m(1,"Secciones y contenidos"),a())}function Mi(n,i){if(n&1){let e=C();s(0,"li")(1,"app-jne-session-card",9),f("selectSession",function(o){u(e);let r=c(2);return _(r.selectSession.emit(o))})("reorderSession",function(o){u(e);let r=c(2);return _(r.reorderSession.emit(o))})("editSession",function(o){u(e);let r=c(2);return _(r.editSession.emit(o))})("deleteSession",function(o){u(e);let r=c(2);return _(r.deleteSession.emit(o))}),a()()}if(n&2){let e=i.$implicit,t=i.$index,o=i.$index,r=i.$count,p=c(2);l(),d("session",e)("position",t+1)("selected",p.selectedId()===e.id)("first",o===0)("last",o===r-1)}}function Ti(n,i){if(n&1&&(s(0,"ul",6,2),O(2,Mi,2,5,"li",null,wi),a()),n&2){let e=c();l(2),B(e.sessions())}}function Ei(n,i){if(n&1){let e=C();s(0,"section",10)(1,"h3"),v(2,"i",11),m(3," Certificado opcional"),a(),s(4,"p"),m(5,"Config\xFAralo al finalizar la actividad."),a(),s(6,"p-button",12),f("onClick",function(){u(e);let o=c();return _(o.configureCertificate.emit())}),a()()}if(n&2){let e=c();l(6),d("disabled",!e.sessions().length)}}var Ke=class n{fitViewport=k(!1);sessions=k([]);selectedId=k(null);addSession=y();selectSession=y();reorderSession=y();editSession=y();deleteSession=y();configureCertificate=y();host=S(yt);destroyRef=S(Pe);list=Qe("sessionList");viewportOffset=A(0);constructor(){Y(()=>{if(!this.fitViewport())return;let i=this.host.nativeElement,e=i.ownerDocument.defaultView;if(!e)return;let t=()=>{i.getClientRects().length&&this.viewportOffset.set(Math.round(i.getBoundingClientRect().top+e.scrollY))},o=new ResizeObserver(t);o.observe(i);let r=i.closest("main");r&&o.observe(r),e.addEventListener("resize",t),t(),this.destroyRef.onDestroy(()=>{o.disconnect(),e.removeEventListener("resize",t)})}),Bt(()=>{let i=this.selectedId(),e=Et(this.sessions).findIndex(E=>E.id===i),t=this.list()?.nativeElement,o=t?.children.item(e);if(!t||!o||t.scrollHeight<=t.clientHeight)return;let r=t.getBoundingClientRect(),p=o.getBoundingClientRect();p.top<r.top?t.scrollTop+=p.top-r.top:p.bottom>r.bottom&&(t.scrollTop+=p.bottom-r.bottom)})}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=T({type:n,selectors:[["app-jne-session-workspace"]],viewQuery:function(e,t){e&1&&J(t.list,xi,5),e&2&&K()},hostVars:4,hostBindings:function(e,t){e&2&&(Mt("--session-viewport-offset",t.viewportOffset(),"px"),ae("fit-viewport",t.fitViewport()))},inputs:{fitViewport:[1,"fitViewport"],sessions:[1,"sessions"],selectedId:[1,"selectedId"]},outputs:{addSession:"addSession",selectSession:"selectSession",reorderSession:"reorderSession",editSession:"editSession",deleteSession:"deleteSession",configureCertificate:"configureCertificate"},ngContentSelectors:ki,decls:13,vars:2,consts:[["title",""],["footer",""],["sessionList",""],[1,"session-sidebar"],[1,"session-controls"],["label","Agregar sesi\xF3n","icon","pi pi-plus","variant","outlined",3,"onClick","fluid"],["aria-label","Sesiones","tabindex","0",1,"session-list"],["aria-label","Contenido de la sesi\xF3n",1,"session-canvas"],[1,"session-canvas-body"],[3,"selectSession","reorderSession","editSession","deleteSession","session","position","selected","first","last"],[1,"certificate"],["aria-hidden","true",1,"pi","pi-verified"],["label","Configurar certificado","icon","pi pi-cog","variant","text",3,"onClick","disabled"]],template:function(e,t){if(e&1){let o=C();se(yi),s(0,"p-card",3),x(1,Si,2,0,"ng-template",null,0,Q),s(3,"div",4)(4,"p-button",5),f("onClick",function(){return u(o),_(t.addSession.emit())}),a(),g(5,Ti,4,0,"ul",6),a(),x(6,Ei,7,1,"ng-template",null,1,Q),a(),s(8,"section",7)(9,"header"),oe(10),a(),s(11,"div",8),oe(12,1),a()()}e&2&&(l(4),d("fluid",!0),l(),b(t.sessions().length?5:-1))},dependencies:[N,L,en,Ye],styles:["[_nghost-%COMP%]{display:grid;grid-template-columns:minmax(15rem,1fr) minmax(0,2.65fr);gap:clamp(1rem,2vw,1.5rem);grid-template-rows:minmax(0,1fr);block-size:clamp(21rem,65dvh,46rem)}.fit-viewport[_nghost-%COMP%]{block-size:max(21rem,calc(100dvh - var(--session-viewport-offset, 0px) - 1rem))}.session-sidebar[_ngcontent-%COMP%], .session-canvas[_ngcontent-%COMP%]{border:1px solid var(--p-surface-200);border-radius:var(--p-card-border-radius);background:var(--p-surface-0);overflow:hidden}.session-sidebar[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-block-size:0;--p-card-shadow: none;--p-card-body-gap: .75rem}.session-sidebar[_ngcontent-%COMP%]     .p-card{flex:1;min-block-size:0;background:transparent}.session-sidebar[_ngcontent-%COMP%]     .p-card-body{flex:1;min-block-size:0}.session-sidebar[_ngcontent-%COMP%]     .p-card-content{display:flex;flex:1;min-block-size:0}.session-sidebar[_ngcontent-%COMP%]     :is(.p-card-caption,.p-card-footer){flex:none}.session-controls[_ngcontent-%COMP%]{display:flex;flex:1;flex-direction:column;gap:.65rem;min-block-size:0;min-inline-size:0}.session-controls[_ngcontent-%COMP%] > p-button[_ngcontent-%COMP%]{flex:none}.session-sidebar[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .certificate[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:1.1rem;font-weight:700}.session-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem;min-block-size:0;margin:0;padding:0;list-style:none;overflow-y:auto;overscroll-behavior-block:contain;scrollbar-gutter:stable}.session-list[_ngcontent-%COMP%] > li[_ngcontent-%COMP%]{flex:none;min-inline-size:0}.session-list[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--p-primary-700);outline-offset:-2px}.certificate[_ngcontent-%COMP%]{border-top:1px solid var(--p-surface-200);padding-top:1rem}.certificate[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   .pi[_ngcontent-%COMP%]{color:var(--p-primary-700);margin-inline-end:.35rem}.certificate[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:var(--p-text-muted-color);margin:.65rem 0}.session-canvas[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-block-size:0}.session-canvas-body[_ngcontent-%COMP%]{min-block-size:0;overflow-y:auto;flex:1}.session-canvas[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]{flex:none;min-height:4.75rem;padding:1rem;border-bottom:1px solid var(--p-surface-200)}@media(max-width:52rem){[_nghost-%COMP%], .fit-viewport[_nghost-%COMP%]{block-size:auto;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,clamp(21rem,60dvh,32rem)) minmax(0,1fr)}.session-canvas[_ngcontent-%COMP%]{min-block-size:16rem}}"],changeDetection:0})};var Di=()=>({height:"9rem"});function Oi(n,i){if(n&1){let e=C();s(0,"p-editor",8),f("ngModelChange",function(o){u(e);let r=c(),p=w(0);return _(r.changed.emit({id:p.id,kind:"text",html:o??""}))}),a()}if(n&2){c();let e=w(0);X(re(3,Di)),d("ngModel",e.html)}}function Bi(n,i){n&1&&v(0,"iframe",10),n&2&&d("src",i,wt)}function Pi(n,i){n&1&&(s(0,"p-message",11),m(1,"Ingresa un enlace HTTPS v\xE1lido de YouTube o Vimeo."),a())}function Vi(n,i){if(n&1){let e=C();s(0,"label"),m(1,"URL de YouTube o Vimeo "),s(2,"input",9),f("ngModelChange",function(o){u(e);let r=c(),p=w(0);return _(r.changed.emit({id:p.id,kind:"video",url:o}))}),a()(),g(3,Bi,1,1,"iframe",10)(4,Pi,2,0,"p-message",11)}if(n&2){let e,t=c(),o=w(0);l(2),d("ngModel",o.url),l(),b((e=t.safeVideo())?3:o.url?4:-1,e)}}function Ii(n,i){if(n&1&&v(0,"img",13),n&2){c(2);let e=w(0);d("src",e.file,Se)("alt",e.alt)}}function ji(n,i){if(n&1){let e=C();s(0,"label"),m(1,"Texto alternativo "),s(2,"input",12),f("ngModelChange",function(o){u(e);let r=c(),p=w(0);return _(r.changed.emit({id:p.id,kind:"image",file:p.file,alt:o}))}),a()(),g(3,Ii,1,2,"img",13)}if(n&2){c();let e=w(0);l(2),d("ngModel",e.alt),l(),b(e.file?3:-1)}}function Fi(n,i){if(n&1&&(s(0,"a",14),m(1),a()),n&2){c(2);let e=w(0);d("href",e.file,Se)("download",(e.title.trim()||"documento")+".pdf"),l(),W("Descargar ",e.title||"PDF")}}function Qi(n,i){n&1&&(s(0,"a",15),m(1,"Abrir PDF"),a()),n&2&&d("href",i,Se)}function Li(n,i){n&1&&(s(0,"p-message",11),m(1,"Ingresa una URL HTTPS v\xE1lida."),a())}function Ni(n,i){if(n&1){let e=C();s(0,"label"),m(1,"T\xEDtulo del documento "),s(2,"input",12),f("ngModelChange",function(o){u(e);let r=c(),p=w(0);return _(r.changed.emit({id:p.id,kind:"pdf",title:o,url:p.url,file:p.file}))}),a()(),s(3,"label"),m(4,"URL del PDF "),s(5,"input",9),f("ngModelChange",function(o){u(e);let r=c(),p=w(0);return _(r.changed.emit({id:p.id,kind:"pdf",title:p.title,url:o,file:""}))}),a()(),g(6,Fi,2,3,"a",14)(7,Qi,2,1,"a",15)(8,Li,2,0,"p-message",11)}if(n&2){let e,t=c(),o=w(0);l(2),d("ngModel",o.title),l(3),d("ngModel",o.url),l(),b(o.file?6:(e=t.link())?7:o.url?8:-1,e)}}function Ai(n,i){if(n&1&&(s(0,"a",15),m(1),a()),n&2){c(2);let e=w(0);d("href",i,Se),l(),M(e.title||"Abrir enlace")}}function Ri(n,i){n&1&&(s(0,"p-message",11),m(1,"Ingresa una URL HTTPS v\xE1lida."),a())}function zi(n,i){if(n&1){let e=C();s(0,"label"),m(1,"T\xEDtulo del enlace "),s(2,"input",12),f("ngModelChange",function(o){u(e);let r=c(),p=w(0);return _(r.changed.emit({id:p.id,kind:"link",title:o,url:p.url}))}),a()(),s(3,"label"),m(4,"URL del enlace "),s(5,"input",9),f("ngModelChange",function(o){u(e);let r=c(),p=w(0);return _(r.changed.emit({id:p.id,kind:"link",title:p.title,url:o}))}),a()(),g(6,Ai,2,2,"a",15)(7,Ri,2,0,"p-message",11)}if(n&2){let e,t=c(),o=w(0);l(2),d("ngModel",o.title),l(3),d("ngModel",o.url),l(),b((e=t.link())?6:o.url?7:-1,e)}}function $i(n,i){if(n&1&&(s(0,"p-message",11),m(1),a()),n&2){let e=c(2);l(),M(e.error())}}function Hi(n,i){if(n&1){let e=C();s(0,"p-fileUpload",16,0),f("onSelect",function(o){u(e);let r=Fe(1);return c().upload(o),_(r.clear())}),a(),s(2,"small"),m(3,"M\xE1ximo 10 MB."),a(),g(4,$i,2,1,"p-message",11)}if(n&2){let e=c(),t=w(0);d("customUpload",!0)("disabled",e.uploading())("accept",t.kind==="image"?"image/png,image/jpeg,image/webp":"application/pdf"),l(4),b(e.error()?4:-1)}}var qt=[{kind:"text",label:"Texto",icon:"pi pi-align-left"},{kind:"video",label:"Video",icon:"pi pi-video"},{kind:"image",label:"Imagen",icon:"pi pi-image"},{kind:"pdf",label:"Documento PDF",icon:"pi pi-file-pdf"},{kind:"link",label:"Enlace",icon:"pi pi-link"}];function Xe(n){try{let i=new URL(n.trim());return i.protocol==="https:"&&!i.username&&!i.password?i:null}catch{return null}}function _n(n){let i=Xe(n);if(!i||i.port)return null;let e=i.pathname.split("/").filter(Boolean);if(["youtube.com","www.youtube.com","m.youtube.com","youtu.be"].includes(i.hostname)){let t=i.hostname==="youtu.be"?e[0]:e[0]==="watch"?i.searchParams.get("v"):["embed","shorts"].includes(e[0])?e[1]:null;return t&&/^[\w-]{11}$/.test(t)?"https://www.youtube-nocookie.com/embed/"+t:null}if(["vimeo.com","www.vimeo.com","player.vimeo.com"].includes(i.hostname)){let t=i.hostname==="player.vimeo.com"&&e[0]==="video"?e[1]:e[0];return t&&/^\d+$/.test(t)?"https://player.vimeo.com/video/"+t:null}return null}function Ee(n){switch(n.kind){case"text":return!!n.html.replace(/<[^>]*>|&nbsp;|&#160;/gi,"").trim();case"video":return!!_n(n.url);case"image":return!!n.file;case"pdf":return!!n.title.trim()&&(!!n.file||!!Xe(n.url));case"link":return!!n.title.trim()&&!!Xe(n.url)}}var un=10*1024*1024,Ui=[{mime:"image/png",matches:n=>[137,80,78,71,13,10,26,10].every((i,e)=>n[e]===i)},{mime:"image/jpeg",matches:n=>n[0]===255&&n[1]===216&&n[2]===255},{mime:"image/webp",matches:n=>new TextDecoder().decode(n.slice(0,4))==="RIFF"&&new TextDecoder().decode(n.slice(8,12))==="WEBP"}],we=class n{block=k.required();first=k(!1);last=k(!1);changed=y();duplicated=y();removed=y();moved=y();uploadLimit=un;error=A("");uploading=A(!1);uploadRequest=0;destroyRef=S(Pe);sanitizer=S(jt);type=P(()=>qt.find(i=>i.kind===this.block().kind));video=P(()=>{let i=this.block();return i.kind==="video"?_n(i.url):null});safeVideo=P(()=>{let i=this.video();return i?this.sanitizer.bypassSecurityTrustResourceUrl(i):null});link=P(()=>{let i=this.block();return i.kind==="link"||i.kind==="pdf"?Xe(i.url)?.href:void 0});upload(i){return ie(this,null,function*(){let e=this.block(),t=i.files[0];if(!t||e.kind!=="image"&&e.kind!=="pdf")return;let o=++this.uploadRequest;this.error.set(""),this.uploading.set(!0);try{if(!t.size||t.size>un)throw new Error("Selecciona un archivo de hasta 10 MB.");let r=new Uint8Array(yield t.slice(0,12).arrayBuffer()),p=e.kind==="image"?Ui.find(Z=>Z.matches(r))?.mime:new TextDecoder().decode(r.slice(0,5))==="%PDF-"?"application/pdf":void 0;if(!p)throw new Error(e.kind==="image"?"Selecciona una imagen PNG, JPEG o WebP v\xE1lida.":"Selecciona un PDF v\xE1lido.");let E=yield new Promise((Z,ne)=>{let $=new FileReader;$.onerror=()=>ne(new Error("No se pudo leer el archivo.")),$.onload=()=>typeof $.result=="string"?Z($.result):ne(new Error("No se pudo leer el archivo.")),$.readAsDataURL(t.slice(0,t.size,p))});if(this.destroyRef.destroyed||o!==this.uploadRequest)return;let U=this.block();(U.kind==="pdf"||U.kind==="image")&&this.changed.emit(h(q({},U),{file:E}))}catch(r){!this.destroyRef.destroyed&&o===this.uploadRequest&&this.error.set(r instanceof Error?r.message:"No se pudo cargar el archivo.")}finally{!this.destroyRef.destroyed&&o===this.uploadRequest&&this.uploading.set(!1)}})}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=T({type:n,selectors:[["app-jne-media-block"]],inputs:{block:[1,"block"],first:[1,"first"],last:[1,"last"]},outputs:{changed:"changed",duplicated:"duplicated",removed:"removed",moved:"moved"},decls:17,vars:8,consts:[["picker",""],["aria-hidden","true"],[1,"actions"],["icon","pi pi-arrow-up","ariaLabel","Subir bloque","variant","text","size","small",3,"onClick","disabled"],["icon","pi pi-arrow-down","ariaLabel","Bajar bloque","variant","text","size","small",3,"onClick","disabled"],["icon","pi pi-copy","ariaLabel","Duplicar bloque","variant","text","size","small",3,"onClick"],["icon","pi pi-trash","ariaLabel","Eliminar bloque","variant","text","severity","danger","size","small",3,"onClick"],[3,"ngModel","style"],[3,"ngModelChange","ngModel"],["pInputText","","type","url",3,"ngModelChange","ngModel"],["title","Vista previa del video","loading","lazy","referrerpolicy","strict-origin-when-cross-origin","allowfullscreen","",3,"src"],["severity","error","size","small"],["pInputText","",3,"ngModelChange","ngModel"],[3,"src","alt"],[3,"href","download"],["target","_blank","rel","noopener noreferrer",3,"href"],["mode","basic","chooseLabel","Seleccionar archivo",3,"onSelect","customUpload","disabled","accept"]],template:function(e,t){if(e&1){let o=C();de(0),s(1,"article")(2,"header")(3,"h3"),v(4,"i",1),m(5),a(),s(6,"div",2)(7,"p-button",3),f("onClick",function(){return u(o),_(t.moved.emit(-1))}),a(),s(8,"p-button",4),f("onClick",function(){return u(o),_(t.moved.emit(1))}),a(),s(9,"p-button",5),f("onClick",function(){return u(o),_(t.duplicated.emit())}),a(),s(10,"p-button",6),f("onClick",function(){return u(o),_(t.removed.emit())}),a()()(),g(11,Oi,1,4,"p-editor",7)(12,Vi,5,2)(13,ji,4,2)(14,Ni,9,3)(15,zi,8,3),g(16,Hi,5,4),a()}if(e&2){let o,r,p,E=pe(t.block());l(4),F((o=t.type())==null?null:o.icon),l(),W(" ",(r=t.type())==null?null:r.label),l(2),d("disabled",t.first()),l(),d("disabled",t.last()),l(3),b((p=E.kind)==="text"?11:p==="video"?12:p==="image"?13:p==="pdf"?14:p==="link"?15:-1),l(5),b(E.kind==="image"||E.kind==="pdf"?16:-1)}},dependencies:[N,L,sn,Ge,tn,Ce,ge,ee,qe,he,xe],styles:["article[_ngcontent-%COMP%]{display:grid;gap:.75rem;padding:1rem;border:1px solid var(--p-content-border-color);border-radius:var(--p-card-border-radius)}header[_ngcontent-%COMP%], .actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center}header[_ngcontent-%COMP%]{justify-content:space-between;gap:.5rem}h3[_ngcontent-%COMP%]{margin:0;font-size:1rem}h3[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], a[_ngcontent-%COMP%]{color:var(--p-primary-700)}label[_ngcontent-%COMP%]{display:grid;gap:.35rem}input[_ngcontent-%COMP%]{width:100%}iframe[_ngcontent-%COMP%], img[_ngcontent-%COMP%]{display:block;max-width:100%;border:0;border-radius:var(--p-content-border-radius)}iframe[_ngcontent-%COMP%]{width:100%;aspect-ratio:16/9}small[_ngcontent-%COMP%]{color:var(--p-text-muted-color)}"],changeDetection:0})};var Ji=["prompt"],Wi=["optionInput"],ht=(n,i)=>i.id;function Gi(n,i){if(n&1&&m(0),n&2){let e=c();W(" \xB7 Puntaje total: ",e.total()," ")}}function Zi(n,i){n&1&&m(0," \xB7 Sin puntaje acad\xE9mico ")}function Yi(n,i){n&1&&(s(0,"small",13),m(1,"El m\xEDnimo no puede superar el puntaje total."),a())}function Ki(n,i){if(n&1){let e=C();s(0,"div",6)(1,"label",11),m(2,"M\xEDnimo aprobatorio"),a(),s(3,"p-inputnumber",12),f("ngModelChange",function(o){u(e);let r=c();return _(r.setPassingScore(o))}),a(),g(4,Yi,2,0,"small",13),a()}if(n&2){let e=c(),t=w(0);l(3),d("min",0)("maxFractionDigits",2)("ngModel",t.passingScore),l(),b(t.passingScore>e.total()?4:-1)}}function Xi(n,i){n&1&&(s(0,"span",14),m(1,"*"),a())}function eo(n,i){if(n&1&&(s(0,"label"),v(1,"input",20),m(2),a()),n&2){let e=i.$implicit,t=c(3).$implicit;l(),d("name","preview-"+t.id)("value",e),l(),W(" ",e)}}function to(n,i){if(n&1&&(s(0,"fieldset")(1,"legend",17),m(2,"Valoraci\xF3n de 1 a 5"),a(),s(3,"div",18),O(4,eo,3,3,"label",null,st),a()(),s(6,"div",19)(7,"span"),m(8),a(),s(9,"span"),m(10),a()()),n&2){let e=c(2).$implicit,t=c();l(4),B(t.scale),l(4),M(e.scaleStart??"Muy insatisfecho"),l(2),M(e.scaleEnd??"Muy satisfecho")}}function no(n,i){if(n&1&&v(0,"textarea",15),n&2){let e=c(2).$implicit;D("aria-label",e.prompt||"Respuesta abierta")}}function io(n,i){if(n&1&&(s(0,"label",21),v(1,"input",22),m(2),a()),n&2){let e=c().$implicit,t=c(3).$implicit;l(),d("type",t.mode==="single"?"radio":"checkbox")("name","preview-"+t.id),l(),W(" ",e.label)}}function oo(n,i){if(n&1&&g(0,io,3,3,"label",21),n&2){let e=i.$implicit;b(e.label.trim()?0:-1)}}function ro(n,i){if(n&1&&(s(0,"fieldset",16)(1,"legend",17),m(2,"Opciones de respuesta"),a(),O(3,oo,1,1,null,null,ht),a()),n&2){let e=c(2).$implicit;l(3),B(e.options)}}function lo(n,i){if(n&1&&(s(0,"h4"),m(1),g(2,Xi,2,0,"span",14),a(),g(3,to,11,2)(4,no,1,1,"textarea",15)(5,ro,5,0,"fieldset",16)),n&2){let e=c(),t=e.$implicit,o=e.$index;l(),ce("",o+1,". ",t.prompt||"Pregunta sin enunciado"," "),l(),b(t.required?2:-1),l(),b(t.mode==="rating"?3:t.mode==="open"?4:5)}}function so(n,i){if(n&1){let e=C();s(0,"div",28)(1,"label"),m(2,"Etiqueta de 1 "),s(3,"input",30),f("ngModelChange",function(o){u(e);let r=c(2).$implicit,p=c();return _(p.setScaleLabel(r.id,"scaleStart",o))}),a()(),s(4,"label"),m(5,"Etiqueta de 5 "),s(6,"input",30),f("ngModelChange",function(o){u(e);let r=c(2).$implicit,p=c();return _(p.setScaleLabel(r.id,"scaleEnd",o))}),a()()()}if(n&2){let e=c(2).$implicit;l(3),d("ngModel",e.scaleStart??"Muy insatisfecho"),l(3),d("ngModel",e.scaleEnd??"Muy satisfecho")}}function ao(n,i){n&1&&(s(0,"p",4),m(1,"El participante escribir\xE1 su respuesta."),a())}function co(n,i){if(n&1){let e=C();s(0,"div",33)(1,"input",34,1),f("change",function(){let o=u(e).$implicit,r=Fe(2),p=c(3).$implicit,E=c();return _(E.setCorrect(p.id,o.id,r.checked))}),a(),s(3,"input",35,2),f("ngModelChange",function(o){let r=u(e).$implicit,p=c(3).$implicit,E=c();return _(E.updateOption(p.id,r.id,o))}),a(),s(5,"div",23)(6,"p-button",24),f("onClick",function(){let o=u(e).$index,r=c(3).$implicit,p=c();return _(p.moveOption(r.id,o,-1))}),a(),s(7,"p-button",25),f("onClick",function(){let o=u(e).$index,r=c(3).$implicit,p=c();return _(p.moveOption(r.id,o,1))}),a(),s(8,"p-button",36),f("onClick",function(){let o=u(e).$implicit,r=c(3).$implicit,p=c();return _(p.removeOption(r.id,o.id))}),a()()()}if(n&2){let e=i.$implicit,t=i.$index,o=i.$count,r=c(3).$implicit;ae("correct",r.correctOptionIds.includes(e.id)),l(),d("type",r.mode==="single"?"radio":"checkbox")("name","correct-"+r.id)("checked",r.correctOptionIds.includes(e.id)),D("aria-label","Marcar opci\xF3n "+(t+1)+" como correcta"),l(2),d("ngModel",e.label),D("data-item-id",e.id)("aria-label","Opci\xF3n "+(t+1)),l(3),d("ariaLabel","Subir opci\xF3n "+(t+1))("disabled",t===0),l(),d("ariaLabel","Bajar opci\xF3n "+(t+1))("disabled",t===o-1),l(),d("ariaLabel","Quitar opci\xF3n "+(t+1))("disabled",r.options.length<=2)}}function po(n,i){if(n&1){let e=C();s(0,"fieldset",16)(1,"legend"),m(2),a(),O(3,co,9,15,"div",31,ht),a(),s(5,"p-button",32),f("onClick",function(){u(e);let o=c(2).$implicit,r=c();return _(r.addOption(o.id))}),a()}if(n&2){let e=c(2).$implicit;l(2),M(e.mode==="single"?"Marca una respuesta correcta.":"Marca las respuestas correctas."),l(),B(e.options)}}function mo(n,i){if(n&1){let e=C();s(0,"div",21)(1,"label",37),m(2,"Puntaje"),a(),s(3,"p-inputnumber",38),f("ngModelChange",function(o){u(e);let r=c(2).$implicit,p=c();return _(p.setPoints(r.id,o))}),a()()}if(n&2){let e=c(2).$implicit;l(),d("for","points-"+e.id),l(2),d("inputId","points-"+e.id)("min",0)("maxFractionDigits",2)("ngModel",e.points)}}function uo(n,i){n&1&&(s(0,"small",4),m(1,"Sin puntaje"),a())}function _o(n,i){if(n&1){let e=C();s(0,"div",3)(1,"h4"),m(2),a(),s(3,"div",23)(4,"p-button",24),f("onClick",function(){u(e);let o=c().$index,r=c();return _(r.moveQuestion(o,-1))}),a(),s(5,"p-button",25),f("onClick",function(){u(e);let o=c().$index,r=c();return _(r.moveQuestion(o,1))}),a(),s(6,"p-button",26),f("onClick",function(){u(e);let o=c().$implicit,r=c();return _(r.removeQuestion(o.id))}),a()()(),s(7,"input",27,0),f("ngModelChange",function(o){u(e);let r=c().$implicit,p=c();return _(p.setPrompt(r.id,o))}),a(),g(9,so,7,2,"div",28)(10,ao,2,0,"p",4)(11,po,6,1),s(12,"div",19),g(13,mo,4,5,"div",21)(14,uo,2,0,"small",4),s(15,"label",21)(16,"input",29),f("ngModelChange",function(o){u(e);let r=c().$implicit,p=c();return _(p.setRequired(r.id,o))}),a(),m(17," Obligatoria"),a()()}if(n&2){let e=c(),t=e.$implicit,o=e.$index,r=e.$count,p=c();l(2),ce("Pregunta ",o+1," \xB7 ",p.labels[t.mode].label),l(2),d("ariaLabel","Subir pregunta "+(o+1))("disabled",o===0),l(),d("ariaLabel","Bajar pregunta "+(o+1))("disabled",o===r-1),l(),d("ariaLabel","Quitar pregunta "+(o+1)),l(),d("ngModel",t.prompt),D("data-item-id",t.id)("aria-label","Enunciado de la pregunta "+(o+1)),l(2),b(t.mode==="rating"?9:t.mode==="open"?10:11),l(4),b(t.mode==="single"||t.mode==="multiple"?13:14),l(3),d("ngModel",t.required??!1)}}function fo(n,i){if(n&1&&(s(0,"li",8),g(1,lo,6,4)(2,_o,18,13),a()),n&2){let e=c();l(),b(e.preview()?1:2)}}function go(n,i){n&1&&(s(0,"li",9),m(1,"A\xFAn no hay preguntas en esta sesi\xF3n."),a())}function bo(n,i){if(n&1){let e=C();s(0,"p-button",40),f("onClick",function(){let o=u(e).$implicit,r=c(2);return _(r.addQuestion(o))}),a()}if(n&2){let e=i.$implicit,t=c(2);d("icon",t.labels[e].icon)("label",t.labels[e].label)}}function qo(n,i){if(n&1&&(s(0,"div",10)(1,"strong"),m(2,"Agregar pregunta"),a(),O(3,bo,1,2,"p-button",39,st),a()),n&2){let e=c();l(3),B(e.modes())}}var Co={rating:{label:"Escala",icon:"pi pi-star"},open:{label:"Abierta",icon:"pi pi-align-left"},single:{label:"Opci\xF3n \xFAnica",icon:"pi pi-check-circle"},multiple:{label:"Opci\xF3n m\xFAltiple",icon:"pi pi-list-check"}};function tt(n){if(n.type==="questions"){let i=n.questions.reduce((e,t)=>e+t.points,0);if(!Number.isFinite(n.passingScore)||n.passingScore<0||n.passingScore>i)return!1}return n.questions.every(i=>i.prompt.trim()?"options"in i?Number.isFinite(i.points)&&i.points>=0&&i.options.length>=2&&i.options.every(e=>e.label.trim())&&i.correctOptionIds.length>0&&(i.mode!=="single"||i.correctOptionIds.length===1)&&i.correctOptionIds.every(e=>i.options.some(t=>t.id===e)):!0:!1)}function Ct(n,i,e){let t=i+e;if(i<0||i>=n.length||t<0||t>=n.length)return n;let o=[...n];return[o[i],o[t]]=[o[t],o[i]],o}var et=class n{session=k.required();changed=y();preview=A(!1);labels=Co;scale=[1,2,3,4,5];modes=P(()=>this.session().type==="satisfaction"?["rating","open"]:["single","multiple"]);total=P(()=>{let i=this.session();return i.type==="questions"?i.questions.reduce((e,t)=>e+t.points,0):0});injector=S(Be);prompts=Me("prompt");optionInputs=Me("optionInput");addQuestion(i){let e=this.session(),t={id:crypto.randomUUID(),prompt:"",required:!0};if(e.type==="questions"&&(i==="single"||i==="multiple")){let o=[this.newOption(),this.newOption()];this.changed.emit(h(q({},e),{questions:[...e.questions,h(q({},t),{mode:i,points:0,options:o,correctOptionIds:[]})]}))}else e.type==="satisfaction"&&(i==="open"||i==="rating")&&this.changed.emit(h(q({},e),{questions:[...e.questions,h(q({},t),{mode:i})]}));this.focusField(this.prompts,t.id)}setPassingScore(i){let e=this.session();e.type==="questions"&&this.changed.emit(h(q({},e),{passingScore:i??0}))}setPrompt(i,e){this.updateQuestion(i,t=>h(q({},t),{prompt:e}))}setRequired(i,e){this.updateQuestion(i,t=>h(q({},t),{required:e}))}setScaleLabel(i,e,t){this.updateQuestion(i,o=>o.mode==="rating"?h(q({},o),{[e]:t}):o)}setPoints(i,e){this.updateScored(i,t=>h(q({},t),{points:e??0}))}moveQuestion(i,e){let t=this.session();t.type==="questions"?this.changed.emit(h(q({},t),{questions:Ct(t.questions,i,e)})):this.changed.emit(h(q({},t),{questions:Ct(t.questions,i,e)}));let o=t.questions[i]?.id;o&&this.focusField(this.prompts,o)}removeQuestion(i){let e=this.session();e.type==="questions"?this.changed.emit(h(q({},e),{questions:e.questions.filter(t=>t.id!==i)})):this.changed.emit(h(q({},e),{questions:e.questions.filter(t=>t.id!==i)}))}addOption(i){let e=this.newOption();this.updateScored(i,t=>h(q({},t),{options:[...t.options,e]})),this.focusField(this.optionInputs,e.id)}updateOption(i,e,t){this.updateScored(i,o=>h(q({},o),{options:o.options.map(r=>r.id===e?h(q({},r),{label:t}):r)}))}moveOption(i,e,t){this.updateScored(i,o=>h(q({},o),{options:Ct(o.options,e,t)}))}removeOption(i,e){this.updateScored(i,t=>h(q({},t),{options:t.options.filter(o=>o.id!==e),correctOptionIds:t.correctOptionIds.filter(o=>o!==e)}))}setCorrect(i,e,t){this.updateScored(i,o=>h(q({},o),{correctOptionIds:t?o.mode==="single"?[e]:[...new Set([...o.correctOptionIds,e])]:o.correctOptionIds.filter(r=>r!==e)}))}updateQuestion(i,e){let t=this.session();t.type==="questions"?this.changed.emit(h(q({},t),{questions:t.questions.map(o=>o.id===i?e(o):o)})):this.changed.emit(h(q({},t),{questions:t.questions.map(o=>o.id===i?e(o):o)}))}updateScored(i,e){let t=this.session();t.type==="questions"&&this.changed.emit(h(q({},t),{questions:t.questions.map(o=>o.id===i?e(o):o)}))}newOption(){return{id:crypto.randomUUID(),label:""}}focusField(i,e){Y(()=>i().find(t=>t.nativeElement.dataset.itemId===e)?.nativeElement.focus(),{injector:this.injector})}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=T({type:n,selectors:[["app-jne-session-questions"]],viewQuery:function(e,t){e&1&&(J(t.prompts,Ji,5),J(t.optionInputs,Wi,5)),e&2&&K(2)},inputs:{session:[1,"session"]},outputs:{changed:"changed"},decls:16,vars:11,consts:[["prompt",""],["correctInput",""],["optionInput",""],[1,"question-header"],[1,"muted"],["variant","outlined","size","small",3,"onClick","label","icon"],[1,"settings","passing-score"],["aria-label","Preguntas de la sesi\xF3n",1,"questions"],[1,"question"],[1,"empty","muted"],["role","group","aria-label","Agregar pregunta",1,"toolbar"],["for","session-passing-score"],["inputId","session-passing-score",3,"ngModelChange","min","maxFractionDigits","ngModel"],["role","alert"],["aria-label","Obligatoria"],["pTextarea","","rows","3","placeholder","Escribe tu respuesta"],[1,"options"],[1,"sr-only"],[1,"scale"],[1,"settings"],["type","radio",3,"name","value"],[1,"check"],[3,"type","name"],[1,"actions"],["icon","pi pi-arrow-up","variant","text","size","small",3,"onClick","ariaLabel","disabled"],["icon","pi pi-arrow-down","variant","text","size","small",3,"onClick","ariaLabel","disabled"],["icon","pi pi-trash","severity","danger","variant","text","size","small",3,"onClick","ariaLabel"],["pInputText","","placeholder","Escribe el enunciado","maxlength","300",3,"ngModelChange","ngModel"],[1,"scale-labels"],["type","checkbox",3,"ngModelChange","ngModel"],["pInputText","","maxlength","80",3,"ngModelChange","ngModel"],[1,"option",3,"correct"],["label","Agregar opci\xF3n","icon","pi pi-plus","variant","text","size","small",3,"onClick"],[1,"option"],[3,"change","type","name","checked"],["pInputText","","placeholder","Escribe una opci\xF3n","maxlength","150",3,"ngModelChange","ngModel"],["icon","pi pi-trash","variant","text","severity","danger","size","small",3,"onClick","ariaLabel","disabled"],[3,"for"],[3,"ngModelChange","inputId","min","maxFractionDigits","ngModel"],["variant","outlined","size","small",3,"icon","label"],["variant","outlined","size","small",3,"onClick","icon","label"]],template:function(e,t){if(e&1){let o=C();de(0),s(1,"header",3)(2,"div")(3,"h3"),m(4),a(),s(5,"p",4),m(6),g(7,Gi,1,1),g(8,Zi,1,0),a()(),s(9,"p-button",5),f("onClick",function(){return u(o),_(t.preview.set(!t.preview()))}),a()(),g(10,Ki,5,4,"div",6),s(11,"ol",7),O(12,fo,3,1,"li",8,ht,!1,go,2,0,"li",9),a(),g(15,qo,5,0,"div",10)}if(e&2){let o=pe(t.session());l(4),M(t.preview()?"Vista del participante":"Preguntas de la sesi\xF3n"),l(2),ce("",o.questions.length," ",o.questions.length===1?"pregunta":"preguntas"," "),l(),b(!t.preview()&&o.type==="questions"?7:-1),l(),b(!t.preview()&&o.type==="satisfaction"?8:-1),l(),d("label",t.preview()?"Volver a edici\xF3n":"Vista del participante")("icon",t.preview()?"pi pi-pencil":"pi pi-eye"),l(),b(!t.preview()&&o.type==="questions"?10:-1),l(2),B(o.questions),l(3),b(t.preview()?-1:15)}},dependencies:[N,L,Ce,ge,At,ee,He,qe,Xt,he,We],styles:["[_nghost-%COMP%]{display:grid;gap:.85rem;min-width:0}h3[_ngcontent-%COMP%], h4[_ngcontent-%COMP%], p[_ngcontent-%COMP%]{margin:0;overflow-wrap:anywhere}h3[_ngcontent-%COMP%]{font-size:1.1rem}h4[_ngcontent-%COMP%]{font-size:.95rem}.muted[_ngcontent-%COMP%], legend[_ngcontent-%COMP%]{color:var(--p-text-muted-color)}.question-header[_ngcontent-%COMP%], .actions[_ngcontent-%COMP%], .settings[_ngcontent-%COMP%], .toolbar[_ngcontent-%COMP%], .check[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.question-header[_ngcontent-%COMP%], .settings[_ngcontent-%COMP%]{justify-content:space-between}.passing-score[_ngcontent-%COMP%]{justify-content:flex-start}.passing-score[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--p-primary-700)}.questions[_ngcontent-%COMP%]{display:grid;gap:.75rem;list-style:none;padding:0;margin:0}.question[_ngcontent-%COMP%]{display:grid;gap:.75rem;min-width:0;padding:.85rem;border:1px solid var(--p-content-border-color);border-radius:var(--p-card-border-radius)}.empty[_ngcontent-%COMP%]{padding:.65rem 0}fieldset[_ngcontent-%COMP%]{border:0;padding:0;margin:0;min-width:0}legend[_ngcontent-%COMP%]{padding:0;margin-bottom:.4rem}.options[_ngcontent-%COMP%]{display:grid;gap:.4rem}.option[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:.45rem}.option.correct[_ngcontent-%COMP%]   input[pInputText][_ngcontent-%COMP%]{border-color:var(--p-green-600)}.option[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]{gap:0}input[type=radio][_ngcontent-%COMP%], input[type=checkbox][_ngcontent-%COMP%]{accent-color:var(--p-primary-700)}.scale-labels[_ngcontent-%COMP%], .scale[_ngcontent-%COMP%]{display:grid;gap:.55rem}.scale-labels[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.scale-labels[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:grid;gap:.3rem}.scale[_ngcontent-%COMP%]{grid-template-columns:repeat(5,minmax(0,1fr));max-width:28rem}.scale[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:grid;justify-items:center;gap:.15rem;padding:.35rem;border:1px solid var(--p-content-border-color);border-radius:var(--p-content-border-radius)}input[pInputText][_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]{min-width:0;width:100%}p-inputnumber[_ngcontent-%COMP%]{max-width:8rem}.toolbar[_ngcontent-%COMP%]{padding:.65rem;background:var(--p-surface-50);border:1px solid var(--p-content-border-color);border-radius:var(--p-content-border-radius)}.toolbar[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-inline-end:.25rem}.sr-only[_ngcontent-%COMP%]{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}@media(max-width:34rem){.option[_ngcontent-%COMP%]{grid-template-columns:auto minmax(0,1fr)}.option[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]{grid-column:2;justify-content:flex-end}}"],changeDetection:0})};var ho=(n,i)=>i.id,vo=(n,i)=>i.kind;function xo(n,i){if(n&1&&(s(0,"p",0),m(1),a()),n&2){c();let e=w(0);l(),M(e.description)}}function yo(n,i){if(n&1){let e=C();s(0,"app-jne-media-block",11),f("changed",function(o){u(e);let r=c(2);return _(r.setBlock(o))})("duplicated",function(){let o=u(e).$index,r=c(2);return _(r.duplicateBlock(o))})("removed",function(){let o=u(e).$implicit,r=c(2);return _(r.removeBlock(o.id))})("moved",function(o){let r=u(e).$index,p=c(2);return _(p.moveBlock(r,o))}),a()}if(n&2){let e=i.$implicit,t=i.$index,o=i.$count;d("block",e)("first",t===0)("last",t===o-1)}}function ko(n,i){n&1&&(s(0,"p",0),m(1,"Agrega un bloque para empezar a preparar el contenido."),a())}function wo(n,i){if(n&1){let e=C();s(0,"p-button",12),f("onClick",function(){let o=u(e).$implicit,r=c(2);return _(r.addBlock(o.kind))}),a()}if(n&2){let e=i.$implicit;d("label",e.label)("icon",e.icon)}}function So(n,i){n&1&&(s(0,"p-message",10),m(1,"Completa los datos de cada bloque antes de guardar."),a())}function Mo(n,i){if(n&1&&(s(0,"div",6),O(1,yo,1,3,"app-jne-media-block",7,ho,!1,ko,2,0,"p",0),a(),s(4,"div",8)(5,"strong"),m(6,"Agregar bloque"),a(),O(7,wo,1,2,"p-button",9,vo),a(),g(9,So,2,0,"p-message",10)),n&2){let e=c(),t=w(0);l(),B(t.blocks),l(6),B(e.mediaTypes),l(2),b(e.invalid()?9:-1)}}function To(n,i){n&1&&(s(0,"p-message",10),m(1," Completa los enunciados y, cuando corresponda, las opciones y las respuestas correctas. "),a())}function Eo(n,i){if(n&1){let e=C();s(0,"app-jne-session-questions",13),f("changed",function(o){u(e);let r=c();return _(r.changed.emit(o))}),a(),g(1,To,2,0,"p-message",10)}if(n&2){let e=c(),t=w(0);d("session",t),l(),b(e.invalid()?1:-1)}}var nt=class n{session=k.required();dirty=k(!1);changed=y();saved=y();discarded=y();mediaTypes=qt;mediaBlocks=Me(we);uploading=P(()=>this.mediaBlocks().some(i=>i.uploading()));validBlock=Ee;invalid=P(()=>{let i=this.session();return i.type==="multimedia"?!i.blocks.every(Ee):!tt(i)});setRequired(i){this.changed.emit(h(q({},this.session()),{required:i}))}addBlock(i){let e=this.session();if(e.type!=="multimedia")return;let t=crypto.randomUUID(),o=()=>{switch(i){case"text":return{id:t,kind:i,html:""};case"video":return{id:t,kind:i,url:""};case"image":return{id:t,kind:i,file:"",alt:""};case"pdf":return{id:t,kind:i,title:"",url:"",file:""};case"link":return{id:t,kind:i,title:"",url:""}}};this.changed.emit(h(q({},e),{blocks:[...e.blocks,o()]}))}setBlock(i){this.updateBlocks(e=>e.map(t=>t.id===i.id?i:t))}duplicateBlock(i){this.updateBlocks(e=>[...e.slice(0,i+1),h(q({},e[i]),{id:crypto.randomUUID()}),...e.slice(i+1)])}removeBlock(i){this.updateBlocks(e=>e.filter(t=>t.id!==i))}moveBlock(i,e){this.updateBlocks(t=>{let o=i+e;if(o<0||o>=t.length)return t;let r=[...t];return[r[i],r[o]]=[r[o],r[i]],r})}updateBlocks(i){let e=this.session();e.type==="multimedia"&&this.changed.emit(h(q({},e),{blocks:i(e.blocks)}))}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=T({type:n,selectors:[["app-jne-session-canvas"]],viewQuery:function(e,t){e&1&&J(t.mediaBlocks,we,5),e&2&&K()},inputs:{session:[1,"session"],dirty:[1,"dirty"]},outputs:{changed:"changed",saved:"saved",discarded:"discarded"},decls:11,vars:7,consts:[[1,"muted"],[1,"required"],["inputId","session-required",3,"ngModelChange","binary","ngModel"],["for","session-required"],["label","Descartar cambios","variant","outlined",3,"onClick","disabled"],["label","Guardar sesi\xF3n",3,"onClick","disabled"],[1,"blocks"],[3,"block","first","last"],["role","group","aria-label","Agregar bloque",1,"block-toolbar"],["variant","text","size","small",3,"label","icon"],["severity","warn","size","small"],[3,"changed","duplicated","removed","moved","block","first","last"],["variant","text","size","small",3,"onClick","label","icon"],[3,"changed","session"]],template:function(e,t){if(e&1){let o=C();de(0),g(1,xo,2,1,"p",0),g(2,Mo,10,2)(3,Eo,2,2),s(4,"div",1)(5,"p-checkbox",2),f("ngModelChange",function(p){return u(o),_(t.setRequired(p))}),a(),s(6,"label",3),m(7,"Esta sesi\xF3n es obligatoria"),a()(),s(8,"footer")(9,"p-button",4),f("onClick",function(){return u(o),_(t.discarded.emit())}),a(),s(10,"p-button",5),f("onClick",function(){return u(o),_(t.saved.emit())}),a()()}if(e&2){let o=pe(t.session());l(),b(o.description?1:-1),l(),b(o.type==="multimedia"?2:3),l(3),d("binary",!0)("ngModel",o.required),l(4),d("disabled",!t.dirty()),l(),d("disabled",!t.dirty()||t.invalid()||t.uploading())}},dependencies:[N,L,Yt,Ce,ee,qe,we,xe,et],styles:["[_nghost-%COMP%]{display:grid;gap:.9rem;padding:1rem;min-width:0}.blocks[_ngcontent-%COMP%]{display:grid;gap:.85rem}.muted[_ngcontent-%COMP%]{color:var(--p-text-muted-color);margin:0;overflow-wrap:anywhere}.block-toolbar[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:.25rem;padding:.5rem;background:var(--p-surface-50);border-radius:var(--p-content-border-radius)}.block-toolbar[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{padding-inline:.4rem}.required[_ngcontent-%COMP%], footer[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:.65rem}footer[_ngcontent-%COMP%]{justify-content:space-between}"],changeDetection:0})};var Do=["titleInput"],Oo=()=>({width:"min(51rem, calc(100vw - 1.5rem))",maxHeight:"92dvh"}),Bo=()=>({"aria-describedby":"session-dialog-description"}),Po=n=>({root:n}),Vo=(n,i)=>i.id;function Io(n,i){n&1&&(s(0,"p-message",8),m(1,"Ingresa un t\xEDtulo de hasta 100 caracteres."),a())}function jo(n,i){n&1&&(s(0,"p-message",8),m(1,"La descripci\xF3n admite hasta 500 caracteres."),a())}function Fo(n,i){if(n&1){let e=C();s(0,"button",15),f("blur",function(){u(e);let o=c();return _(o.form.controls.type.markAsTouched())})("click",function(){let o=u(e).$implicit,r=c();return _(r.choose(o.id))})("keydown",function(o){let r=u(e).$index,p=c();return _(p.navigate(o,r))}),v(1,"i",16),s(2,"strong"),m(3),a(),s(4,"small"),m(5),a()()}if(n&2){let e=i.$implicit,t=i.$index,o=c();d("disabled",o.locked),D("aria-checked",o.form.controls.type.value===e.id)("tabindex",o.form.controls.type.value===e.id||!o.form.controls.type.value&&t===0?0:-1),l(),F(e.icon),l(2),M(e.label),l(2),M(e.detail)}}function Qo(n,i){if(n&1&&(s(0,"p",14),m(1),a()),n&2){let e=c();l(),M(e.copy.locked)}}function Lo(n,i){n&1&&(s(0,"p-message",8),m(1,"Selecciona un tipo de sesi\xF3n."),a())}function No(n,i){if(n&1){let e=C();s(0,"div",17)(1,"p-button",18),f("onClick",function(){u(e);let o=c();return _(o.close())}),a(),s(2,"button",19),m(3),a()()}if(n&2){let e=c();l(2),d("disabled",e.form.invalid||e.submitting()),l(),W(" ",e.existing()?"Guardar cambios":"Crear sesi\xF3n"," ")}}var it=class n{existing=k();saved=y();closeRequested=y();dirtyChanged=y();types=ft;submitting=A(!1);titleInput=Qe("titleInput");fb=S(Ut).nonNullable;form=this.fb.group({title:["",[be.required,be.maxLength(100),be.pattern(/\S/)]],description:["",be.maxLength(500)],type:this.fb.control("",be.required)});copy={subtitle:"Define la informaci\xF3n y el tipo de contenido de esta sesi\xF3n.",description:"Describe qu\xE9 encontrar\xE1 el participante en esta sesi\xF3n.",hint:"Puedes combinar secciones multimedia y preguntas dentro del curso.",locked:"El tipo est\xE1 bloqueado porque la sesi\xF3n ya tiene contenido."};constructor(){this.form.events.pipe(nn()).subscribe(()=>this.dirtyChanged.emit(this.form.dirty))}get locked(){let i=this.existing();return!!i&&Ze(i)}ngOnInit(){let i=this.existing();i&&this.form.setValue({title:i.title,description:i.description??"",type:i.type})}focusTitle(){this.titleInput()?.nativeElement.focus()}choose(i){this.locked||(this.form.controls.type.setValue(i),this.form.controls.type.markAsDirty())}navigate(i,e){if(this.locked)return;let t={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[i.key];if(!t)return;i.preventDefault();let o=(e+t+this.types.length)%this.types.length;this.choose(this.types[o].id),i.currentTarget.parentElement?.querySelectorAll("button")?.item(o).focus()}close(){this.closeRequested.emit(this.form.dirty)}save(){this.form.markAllAsTouched();let{title:i,description:e,type:t}=this.form.getRawValue();this.submitting()||!t||!i.trim()||this.form.invalid||(this.submitting.set(!0),this.saved.emit({title:i.trim(),description:e.trim(),type:t}))}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=T({type:n,selectors:[["app-jne-session-dialog"]],viewQuery:function(e,t){e&1&&J(t.titleInput,Do,5),e&2&&K()},inputs:{existing:[1,"existing"]},outputs:{saved:"saved",closeRequested:"closeRequested",dirtyChanged:"dirtyChanged"},decls:27,vars:29,consts:[["titleInput",""],["footer",""],["closeAriaLabel","Cerrar sesi\xF3n",3,"onShow","visibleChange","header","visible","modal","blockScroll","closable","closeOnEscape","draggable","resizable","dismissableMask","focusOnShow","pt"],["id","session-details",3,"ngSubmit","formGroup"],["id","session-dialog-description",1,"muted"],[1,"field"],["for","session-details-title"],["pInputText","","id","session-details-title","formControlName","title","maxlength","100","aria-required","true"],["severity","error","size","small"],["for","session-details-description"],["pTextarea","","id","session-details-description","formControlName","description","maxlength","500","rows","3",3,"placeholder"],["id","session-type-label"],["role","radiogroup","aria-labelledby","session-type-label","aria-required","true",1,"type-grid"],["pButton","","type","button","role","radio",1,"type-option",3,"disabled"],[1,"muted"],["pButton","","type","button","role","radio",1,"type-option",3,"blur","click","keydown","disabled"],["aria-hidden","true"],[1,"dialog-actions"],["label","Cancelar","variant","text","severity","secondary",3,"onClick"],["pButton","","type","submit","form","session-details",3,"disabled"]],template:function(e,t){if(e&1){let o=C();s(0,"p-dialog",2),f("onShow",function(){return u(o),_(t.focusTitle())})("visibleChange",function(p){return u(o),_(!p&&t.close())}),s(1,"form",3),f("ngSubmit",function(){return u(o),_(t.save())}),s(2,"p",4),m(3),a(),s(4,"div",5)(5,"label",6),m(6,"T\xEDtulo *"),a(),v(7,"input",7,0),g(9,Io,2,0,"p-message",8),a(),s(10,"div",5)(11,"label",9),m(12,"Descripci\xF3n"),a(),v(13,"textarea",10),g(14,jo,2,0,"p-message",8),a(),s(15,"div",5)(16,"span",11),m(17,"Tipo de sesi\xF3n *"),a(),s(18,"div",12),O(19,Fo,6,7,"button",13,Vo),a(),g(21,Qo,2,1,"p",14),g(22,Lo,2,0,"p-message",8),a(),s(23,"p",14),m(24),a()(),x(25,No,4,2,"ng-template",null,1,Q),a()}e&2&&(X(re(25,Oo)),d("header",t.existing()?"Editar sesi\xF3n":"Agregar sesi\xF3n")("visible",!0)("modal",!0)("blockScroll",!0)("closable",!0)("closeOnEscape",!0)("draggable",!1)("resizable",!1)("dismissableMask",!t.form.dirty)("focusOnShow",!1)("pt",ue(27,Po,re(26,Bo))),l(),d("formGroup",t.form),l(2),M(t.copy.subtitle),l(4),D("aria-invalid",t.form.controls.title.touched&&t.form.controls.title.invalid),l(2),b(t.form.controls.title.touched&&t.form.controls.title.invalid?9:-1),l(4),d("placeholder",t.copy.description),D("aria-invalid",t.form.controls.description.touched&&t.form.controls.description.invalid),l(),b(t.form.controls.description.touched&&t.form.controls.description.invalid?14:-1),l(4),D("aria-invalid",t.form.controls.type.touched&&t.form.controls.type.invalid)("aria-disabled",t.locked),l(),B(t.types),l(2),b(t.locked?21:-1),l(),b(t.form.controls.type.touched&&t.form.controls.type.invalid?22:-1),l(2),M(t.copy.hint))},dependencies:[N,Je,L,ve,he,xe,Jt,zt,ge,ee,Rt,He,$t,Ht,We],styles:["form[_ngcontent-%COMP%]{display:grid;gap:1.25rem}p[_ngcontent-%COMP%]{margin:0}.muted[_ngcontent-%COMP%], small[_ngcontent-%COMP%]{color:var(--p-text-muted-color)}.field[_ngcontent-%COMP%]{display:grid;gap:.5rem;min-width:0}.field[_ngcontent-%COMP%] > label[_ngcontent-%COMP%], .field[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{font-weight:600}.type-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.85rem}.type-option.p-button[_ngcontent-%COMP%]{display:grid;grid-template-rows:auto 1fr auto;justify-items:start;align-items:start;gap:.65rem;min-height:8.75rem;padding:1rem;text-align:start;overflow-wrap:anywhere;color:var(--p-text-color);background:var(--p-surface-0);border:1px solid var(--p-content-border-color)}.type-option[aria-checked=true][_ngcontent-%COMP%], .type-option[_ngcontent-%COMP%]:enabled:hover{color:var(--p-primary-700);background:var(--p-primary-50);border-color:var(--p-primary-700)}.type-option[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--p-primary-700);outline-offset:2px}.type-option[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1.25rem}.dialog-actions[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;width:100%;gap:1rem}@media(max-width:36rem){.type-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.type-option.p-button[_ngcontent-%COMP%]{min-height:auto}}"],changeDetection:0})};var Ao=()=>({width:"min(30rem, calc(100vw - 2rem))"}),Ro=n=>[n],zo=(n,i)=>i.id;function $o(n,i){n&1&&(s(0,"h2",2),m(1),a()),n&2&&(l(),M(i.title))}function Ho(n,i){if(n&1){let e=C();s(0,"app-jne-session-canvas",7),f("changed",function(o){u(e);let r=c(2);return _(r.draft.set(o))})("saved",function(){u(e);let o=c(2);return _(o.saveCanvas())})("discarded",function(){u(e);let o=c(2);return _(o.discardCanvas())}),a()}if(n&2){let e=i.$implicit,t=c(2);d("session",e)("dirty",t.draft()!==null)}}function Uo(n,i){n&1&&O(0,Ho,1,2,"app-jne-session-canvas",6,zo),n&2&&B(ue(0,Ro,i))}function Jo(n,i){if(n&1){let e=C();s(0,"app-jne-session-dialog",8),f("saved",function(o){u(e);let r=c();return _(r.saveSession(o))})("closeRequested",function(o){u(e);let r=c();return _(r.closeSession(o))})("dirtyChanged",function(o){u(e);let r=c();return _(r.dialogDirty(o))}),a()}if(n&2){let e=c();d("existing",e.editingSession())}}function Wo(n,i){if(n&1){let e=C();s(0,"p-button",9),f("onClick",function(){u(e);let o=c();return _(o.dialog.set(null))}),a(),s(1,"p-button",10),f("onClick",function(){u(e);let o=c();return _(o.saveCertificate())}),a()}if(n&2){let e=c();l(),d("label",e.certificateEnabled()?"Deshabilitar certificado":"Habilitar certificado")}}var fn=class n{fitViewport=k(!1);sessions=k.required();certificateEnabled=k.required();sessionsChange=y();certificateChanged=y();confirmation=S(Te);document=S(xt);injector=S(Be);opener=null;pendingConfirmation;cards=P(()=>this.sessions().map(an));selectedId=Dt({source:this.sessions,computation:(i,e)=>{if(e?.value===null)return null;let t=e?.value;return t&&i.some(o=>o.id===t)?t:i[0]?.id??null}});selectedSession=P(()=>this.sessions().find(i=>i.id===this.selectedId()));dialog=A(null);editingSession=A(void 0);draft=A(null);canvasSession=P(()=>this.draft()??this.selectedSession());metadataDirty=!1;openSession(i){return ie(this,null,function*(){let e=this.sessions().find(o=>o.id===i);if(i&&!e||(!i||i===this.selectedId())&&this.draft()&&!(yield this.confirmDiscard()))return;(!i||i===this.selectedId())&&this.draft.set(null);let t=this.document.activeElement;this.opener=t instanceof HTMLElement?t:null,this.editingSession.set(e),this.metadataDirty=!1,this.dialog.set("session")})}saveSession(i){let e=this.editingSession();if(e){if(e.type!==i.type&&Ze(e))return;let t=e.type===i.type?h(q({},e),{title:i.title,description:i.description}):gt(e.id,e.order,i,e.required);this.emitSessions(this.sessions().map(o=>o.id===e.id?t:o))}else{let t="SES-"+crypto.randomUUID();this.emitSessions([...this.sessions(),gt(t,this.sessions().length+1,i)]),this.selectedId.set(t)}this.closeSessionDialog()}closeSession(i){return ie(this,null,function*(){(!i||(yield this.confirmDiscard()))&&this.closeSessionDialog()})}closeSessionDialog(){this.metadataDirty=!1,this.dialog.set(null);let i=this.opener;this.opener=null,Y(()=>i?.focus({preventScroll:!0}),{injector:this.injector})}selectSession(i){return ie(this,null,function*(){i===this.selectedId()||!(yield this.canLeave())||(this.draft.set(null),this.selectedId.set(i))})}discardCanvas(){return ie(this,null,function*(){this.draft()&&(yield this.confirmDiscard())&&this.draft.set(null)})}saveCanvas(){let i=this.draft();!i||(i.type==="multimedia"?!i.blocks.every(Ee):!tt(i))||(this.emitSessions(this.sessions().map(e=>e.id===i.id?h(q({},i),{order:e.order}):e)),this.draft.set(null))}hasUnsavedChanges(){return this.draft()!==null||this.metadataDirty}canLeave(){return this.hasUnsavedChanges()?this.confirmDiscard():!0}confirmDiscard(){return this.pendingConfirmation?this.pendingConfirmation:(this.pendingConfirmation=new Promise(i=>{this.confirmation.confirm({header:"Descartar cambios",message:"Hay cambios sin guardar. \xBFDeseas descartarlos?",icon:"pi pi-exclamation-triangle",acceptButtonProps:{label:"Descartar",severity:"danger"},rejectButtonProps:{label:"Seguir editando",severity:"secondary",outlined:!0},accept:()=>i(!0),reject:()=>i(!1)})}).finally(()=>{this.pendingConfirmation=void 0}),this.pendingConfirmation)}dialogDirty(i){this.metadataDirty=i}emitSessions(i){this.sessionsChange.emit(i.map((e,t)=>e.order===t+1?e:h(q({},e),{order:t+1})))}reorderSession({id:i,direction:e}){let t=[...this.sessions()],o=t.findIndex(p=>p.id===i),r=o+(e==="up"?-1:1);o<0||r<0||r>=t.length||([t[o],t[r]]=[t[r],t[o]],this.emitSessions(t))}confirmDelete(i){let e=this.sessions().find(t=>t.id===i);e&&this.confirmation.confirm({header:"Eliminar sesi\xF3n",message:"\xBFDeseas eliminar \xAB"+e.title+"\xBB?",icon:"pi pi-exclamation-triangle",rejectButtonProps:{label:"Cancelar",severity:"secondary",outlined:!0},acceptButtonProps:{label:"Eliminar",severity:"danger"},accept:()=>this.deleteSession(i)})}deleteSession(i){let e=this.sessions(),t=e.findIndex(r=>r.id===i);if(t<0)return;let o=e.filter(r=>r.id!==i);this.selectedId()===i&&(this.draft.set(null),this.selectedId.set(o[t]?.id??o[t-1]?.id??null)),this.emitSessions(o)}saveCertificate(){this.sessions().length&&(this.certificateChanged.emit(!this.certificateEnabled()),this.dialog.set(null))}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=T({type:n,selectors:[["app-gestor-contenido-actividad"]],inputs:{fitViewport:[1,"fitViewport"],sessions:[1,"sessions"],certificateEnabled:[1,"certificateEnabled"]},outputs:{sessionsChange:"sessionsChange",certificateChanged:"certificateChanged"},features:[me([Te])],decls:10,vars:13,consts:[["footer",""],[3,"addSession","selectSession","reorderSession","editSession","deleteSession","configureCertificate","fitViewport","sessions","selectedId"],["sessionHeading",""],["defaultFocus","reject"],[3,"existing"],["header","Configurar certificado",3,"visibleChange","visible","modal","draggable"],[3,"session","dirty"],[3,"changed","saved","discarded","session","dirty"],[3,"saved","closeRequested","dirtyChanged","existing"],["label","Cerrar","variant","text",3,"onClick"],[3,"onClick","label"]],template:function(e,t){if(e&1){let o=C();s(0,"app-jne-session-workspace",1),f("addSession",function(){return u(o),_(t.openSession())})("selectSession",function(p){return u(o),_(t.selectSession(p))})("reorderSession",function(p){return u(o),_(t.reorderSession(p))})("editSession",function(p){return u(o),_(t.openSession(p))})("deleteSession",function(p){return u(o),_(t.confirmDelete(p))})("configureCertificate",function(){return u(o),_(t.dialog.set("certificate"))}),g(1,$o,2,1,"h2",2),g(2,Uo,2,2),a(),v(3,"p-confirmDialog",3),g(4,Jo,1,1,"app-jne-session-dialog",4),s(5,"p-dialog",5),f("visibleChange",function(p){return u(o),_(!p&&t.dialog.set(null))}),s(6,"p"),m(7),a(),x(8,Wo,2,1,"ng-template",null,0,Q),a()}if(e&2){let o,r;d("fitViewport",t.fitViewport())("sessions",t.cards())("selectedId",t.selectedId()),l(),b((o=t.selectedSession())?1:-1,o),l(),b((r=t.canvasSession())?2:-1,r),l(2),b(t.dialog()==="session"?4:-1),l(),X(re(12,Ao)),d("visible",t.dialog()==="certificate")("modal",!0)("draggable",!1),l(2),M(t.certificateEnabled()?"El certificado est\xE1 habilitado para esta actividad.":"El certificado est\xE1 deshabilitado para esta actividad.")}},dependencies:[N,L,mn,ve,Ke,nt,it],styles:["h2[sessionHeading][_ngcontent-%COMP%]{margin:0;font-size:1.2rem;font-weight:700;overflow-wrap:anywhere}.session-form[_ngcontent-%COMP%]{display:grid;gap:.5rem}"],changeDetection:0})};export{Ge as a,sn as b,gt as c,fn as d};
