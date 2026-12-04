import{a as jt}from"./chunk-LF6KB7RT.js";import{a as ce,b as Lt}from"./chunk-74QXLSCQ.js";import{a as zt}from"./chunk-UOC32RZA.js";import{b as It}from"./chunk-4TWAPH3I.js";import{a as Be}from"./chunk-Y5MVLTYG.js";import{a as Bt}from"./chunk-EBG26WON.js";import{b as Vt}from"./chunk-Z4CUVY3C.js";import{a as Qt,b as Nt,c as de,e as Ve}from"./chunk-QCAJFNM5.js";import{e as Ft,i as De}from"./chunk-CKG3VD7I.js";import{a as yt,b as kt,c as oe,d as re,f as J,g as wt,i as le,j as St,k as Mt,l as Et,r as Pe,t as Tt,u as se,v as Pt,x as ae}from"./chunk-OOSSFYMH.js";import{b as Ot,i as qe,j as Dt,t as Oe,u as F,v as V}from"./chunk-JFS6VP43.js";import{g as Ct}from"./chunk-VXV6R2NH.js";import{K as Ee,ja as Ue,oa as vt,qa as ht,ra as Te,ua as xt}from"./chunk-AQC3J55R.js";import{l as _t,o as gt,p as ft,r as qt,w as bt}from"./chunk-UV2WXM36.js";import{$ as _,$b as p,Dc as pt,Ec as M,Fb as dt,Gb as v,Gc as mt,Ha as _e,Ia as rt,Ic as x,Jc as y,Kb as g,Kc as ie,Lc as fe,Ma as l,Mb as d,Nb as he,O as Xe,Ob as ge,P as Ze,Pb as xe,Q as et,Ra as G,Rb as ye,S as tt,Sb as ke,Ta as j,U as S,Ub as I,Uc as ut,Vb as z,Wb as we,Xb as ct,Yb as X,Zb as Z,_ as u,_b as A,ab as E,ac as w,ba as Ce,bb as lt,bc as R,ca as nt,cc as ee,da as ve,eb as st,fb as at,gb as N,ha as B,ic as te,jc as ne,kc as k,lc as Se,ma as it,mc as H,nc as Me,oa as ot,qb as T,rb as b,sb as C,tb as $e,ub as P,vb as O,wb as c,xb as s,yb as a,zb as h,zc as Y}from"./chunk-DOP7W2VP.js";import{a as f,b as q,n as U}from"./chunk-I6X5DAAM.js";var At=`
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
`;var Kt=["header"],Xt=[[["p-header"]]],Zt=["p-header"];function en(o,n){o&1&&dt(0)}function tn(o,n){if(o&1&&(s(0,"div",2),ge(1),N(2,en,1,0,"ng-container",3),a()),o&2){let e=d();A(e.cx("toolbar")),c("pBind",e.ptm("toolbar")),l(2),c("ngTemplateOutlet",e.headerTemplate||e._headerTemplate)}}function nn(o,n){if(o&1&&(s(0,"div",2)(1,"span",4)(2,"select",5)(3,"option",6),p(4,"Heading"),a(),s(5,"option",7),p(6,"Subheading"),a(),s(7,"option",8),p(8,"Normal"),a()(),s(9,"select",9)(10,"option",8),p(11,"Sans Serif"),a(),s(12,"option",10),p(13,"Serif"),a(),s(14,"option",11),p(15,"Monospace"),a()()(),s(16,"span",4),h(17,"button",12)(18,"button",13)(19,"button",14),a(),s(20,"span",4),h(21,"select",15)(22,"select",16),a(),s(23,"span",4),h(24,"button",17)(25,"button",18),s(26,"select",19),h(27,"option",8),s(28,"option",20),p(29,"center"),a(),s(30,"option",21),p(31,"right"),a(),s(32,"option",22),p(33,"justify"),a()()(),s(34,"span",4),h(35,"button",23)(36,"button",24)(37,"button",25),a(),s(38,"span",4),h(39,"button",26),a()()),o&2){let e=d();A(e.cx("toolbar")),c("pBind",e.ptm("toolbar")),l(),c("pBind",e.ptm("formats")),l(),c("pBind",e.ptm("header")),l(),c("pBind",e.ptm("option")),l(2),c("pBind",e.ptm("option")),l(2),c("pBind",e.ptm("option")),l(2),c("pBind",e.ptm("select")),l(),c("pBind",e.ptm("option")),l(2),c("pBind",e.ptm("option")),l(2),c("pBind",e.ptm("option")),l(2),c("pBind",e.ptm("formats")),l(),c("pBind",e.ptm("bold")),l(),c("pBind",e.ptm("italic")),l(),c("pBind",e.ptm("underline")),l(),c("pBind",e.ptm("formats")),l(),c("pBind",e.ptm("color")),l(),c("pBind",e.ptm("background")),l(),c("pBind",e.ptm("formats")),l(),c("pBind",e.ptm("list")),l(),c("pBind",e.ptm("list")),l(),c("pBind",e.ptm("select")),l(),c("pBind",e.ptm("option")),l(),c("pBind",e.ptm("option")),l(2),c("pBind",e.ptm("option")),l(2),c("pBind",e.ptm("option")),l(2),c("pBind",e.ptm("formats")),l(),c("pBind",e.ptm("link")),l(),c("pBind",e.ptm("image")),l(),c("pBind",e.ptm("codeBlock")),l(),c("pBind",e.ptm("formats")),l(),c("pBind",e.ptm("clean"))}}var on={root:({instance:o})=>["p-editor",{"p-invalid":o.invalid()}],toolbar:"p-editor-toolbar",content:"p-editor-content"},Rt=(()=>{class o extends xt{name="editor";style=At;classes=on;static \u0275fac=(()=>{let e;return function(i){return(e||(e=it(o)))(i||o)}})();static \u0275prov=Ze({token:o,factory:o.\u0275fac})}return o})();var $t=new tt("EDITOR_INSTANCE"),rn={provide:yt,useExisting:Xe(()=>Fe),multi:!0},Fe=(()=>{class o extends Vt{$pcEditor=S($t,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(qe,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}style;styleClass;placeholder;formats;modules;bounds;scrollingContainer;debug;get readonly(){return this._readonly}set readonly(e){this._readonly=e,this.quill&&(this._readonly?this.quill.disable():this.quill.enable())}onEditorInit=new G;onTextChange=new G;onSelectionChange=new G;onEditorChange=new G;onFocus=new G;onBlur=new G;toolbar;value;delayedCommand=null;_readonly=!1;quill;dynamicQuill;headerTemplate;templates;_headerTemplate;get isAttachedQuillEditorToDOM(){return this.quillElements?.editorElement?.isConnected}quillElements;focusListener=null;blurListener=null;_componentStyle=S(Rt);constructor(){super(),j(()=>{this.initQuillElements(),this.initQuillEditor()})}onAfterContentInit(){this.templates.forEach(e=>{e.getType()==="header"&&(this.headerTemplate=e.template)})}writeControlValue(e){if(this.value=e,this.quill)if(e){let t=()=>{this.quill.setContents(this.quill.clipboard.convert(this.dynamicQuill.version.startsWith("2")?{html:this.value}:this.value))};this.isAttachedQuillEditorToDOM?t():this.delayedCommand=t}else{let t=()=>{this.quill.setText("")};this.isAttachedQuillEditorToDOM?t():this.delayedCommand=t}}getQuill(){return this.quill}initQuillEditor(){bt(this.platformId)||(this.dynamicQuill?this.createQuillEditor():import("./chunk-YZISGB4C.js").then(e=>{this.dynamicQuill=e.default,this.createQuillEditor()}).catch(e=>console.error(e.message)))}createQuillEditor(){this.initQuillElements();let{toolbarElement:e,editorElement:t}=this.quillElements,i={toolbar:e},r=this.modules?f(f({},i),this.modules):i;this.quill=new this.dynamicQuill(t,{modules:r,placeholder:this.placeholder,readOnly:this.readonly,theme:"snow",formats:this.formats,bounds:this.bounds,debug:this.debug,scrollingContainer:this.scrollingContainer});let m=this.dynamicQuill.version.startsWith("2");this.value&&this.quill.setContents(this.quill.clipboard.convert(m?{html:this.value}:this.value)),this.quill.on("text-change",(L,$,W)=>{if(W==="user"){let Q=m?this.quill.getSemanticHTML():Ee(t,".ql-editor")?.innerHTML,Yt=this.quill.getText().trim();Q==="<p><br></p>"&&(Q=null),this.onTextChange.emit({htmlValue:Q,textValue:Yt,delta:L,source:W}),this.onModelChange(Q),this.onModelTouched()}}),this.quill.on("selection-change",(L,$,W)=>{this.onSelectionChange.emit({range:L,oldRange:$,source:W})}),this.quill.on("editor-change",(L,...$)=>{this.onEditorChange.emit({eventName:L,args:$})});let D=this.quill.root;this.focusListener=()=>{this.onFocus.emit({source:"user"})},this.blurListener=()=>{this.onBlur.emit({source:"user"})},D.addEventListener("focus",this.focusListener),D.addEventListener("blur",this.blurListener),this.onEditorInit.emit({editor:this.quill})}onDestroy(){if(this.quill&&this.quill.root){let e=this.quill.root;this.focusListener&&(e.removeEventListener("focus",this.focusListener),this.focusListener=null),this.blurListener&&(e.removeEventListener("blur",this.blurListener),this.blurListener=null)}}initQuillElements(){this.quillElements||(this.quillElements={editorElement:Ee(this.el.nativeElement,"div.p-editor-content"),toolbarElement:Ee(this.el.nativeElement,"div.p-editor-toolbar")})}static \u0275fac=function(t){return new(t||o)};static \u0275cmp=E({type:o,selectors:[["p-editor"]],contentQueries:function(t,i,r){if(t&1&&(xe(r,vt,5),xe(r,Kt,4),xe(r,ht,4)),t&2){let m;ye(m=ke())&&(i.toolbar=m.first),ye(m=ke())&&(i.headerTemplate=m.first),ye(m=ke())&&(i.templates=m)}},hostVars:2,hostBindings:function(t,i){t&2&&A(i.cn(i.cx("root"),i.styleClass))},inputs:{style:"style",styleClass:"styleClass",placeholder:"placeholder",formats:"formats",modules:"modules",bounds:"bounds",scrollingContainer:"scrollingContainer",debug:"debug",readonly:"readonly"},outputs:{onEditorInit:"onInit",onTextChange:"onTextChange",onSelectionChange:"onSelectionChange",onEditorChange:"onEditorChange",onFocus:"onFocus",onBlur:"onBlur"},features:[Se([rn,Rt,{provide:$t,useExisting:o},{provide:Ot,useExisting:o}]),at([qe]),st],ngContentSelectors:Zt,decls:3,vars:6,consts:[[3,"class","pBind",4,"ngIf"],[3,"ngStyle","pBind"],[3,"pBind"],[4,"ngTemplateOutlet"],[1,"ql-formats",3,"pBind"],[1,"ql-header",3,"pBind"],["value","1",3,"pBind"],["value","2",3,"pBind"],["selected","",3,"pBind"],[1,"ql-font",3,"pBind"],["value","serif",3,"pBind"],["value","monospace",3,"pBind"],["aria-label","Bold","type","button",1,"ql-bold",3,"pBind"],["aria-label","Italic","type","button",1,"ql-italic",3,"pBind"],["aria-label","Underline","type","button",1,"ql-underline",3,"pBind"],[1,"ql-color",3,"pBind"],[1,"ql-background",3,"pBind"],["value","ordered","aria-label","Ordered List","type","button",1,"ql-list",3,"pBind"],["value","bullet","aria-label","Unordered List","type","button",1,"ql-list",3,"pBind"],[1,"ql-align",3,"pBind"],["value","center",3,"pBind"],["value","right",3,"pBind"],["value","justify",3,"pBind"],["aria-label","Insert Link","type","button",1,"ql-link",3,"pBind"],["aria-label","Insert Image","type","button",1,"ql-image",3,"pBind"],["aria-label","Insert Code Block","type","button",1,"ql-code-block",3,"pBind"],["aria-label","Remove Styles","type","button",1,"ql-clean",3,"pBind"]],template:function(t,i){t&1&&(he(Xt),N(0,tn,3,4,"div",0)(1,nn,40,33,"div",0),h(2,"div",1)),t&2&&(c("ngIf",i.toolbar||i.headerTemplate||i._headerTemplate),l(),c("ngIf",!i.toolbar&&!i.headerTemplate&&!i._headerTemplate),l(),A(i.cx("content")),c("ngStyle",i.style)("pBind",i.ptm("content")))},dependencies:[qt,_t,ft,gt,Te,Dt,qe],encapsulation:2,changeDetection:0})}return o})(),Ut=(()=>{class o{static \u0275fac=function(t){return new(t||o)};static \u0275mod=lt({type:o});static \u0275inj=et({imports:[Fe,Te,Te]})}return o})();var He=[{id:"satisfaction",label:"Cuestionario de satisfacci\xF3n",detail:"Sin puntaje \xB7 Opini\xF3n del participante",icon:"pi pi-comments"},{id:"questions",label:"Preguntas",detail:"Con puntaje \xB7 Nota m\xEDnima",icon:"pi pi-question-circle"},{id:"multimedia",label:"Multimedia",detail:"Video, texto, im\xE1genes y PDF",icon:"pi pi-play"}];function Je(o,n,e,t=!1){let i={id:o,order:n,title:e.title,description:e.description,required:t,status:"draft"};switch(e.type){case"multimedia":return q(f({},i),{type:e.type,blocks:[]});case"questions":return q(f({},i),{type:e.type,questions:[],passingScore:0});case"satisfaction":return q(f({},i),{type:e.type,questions:[]})}}function Ie(o){return o.type==="multimedia"?o.blocks.length>0:o.questions.length>0||o.type==="questions"&&o.passingScore>0}function Ht(o){return{id:o.id,title:o.title,contentType:He.find(n=>n.id===o.type)?.label,status:{draft:"Borrador",published:"Publicado",editing:"En edici\xF3n"}[o.status]}}function sn(o,n){o&1&&(s(0,"span",7),p(1),a()),o&2&&(l(),w(n))}var Qe=class o{session=y.required();position=y.required();selected=y(!1);first=y(!1);last=y(!1);selectSession=x();reorderSession=x();editSession=x();deleteSession=x();static \u0275fac=function(e){return new(e||o)};static \u0275cmp=E({type:o,selectors:[["app-jne-session-card"]],hostVars:2,hostBindings:function(e,t){e&2&&X("is-selected",t.selected())},inputs:{session:[1,"session"],position:[1,"position"],selected:[1,"selected"],first:[1,"first"],last:[1,"last"]},outputs:{selectSession:"selectSession",reorderSession:"reorderSession",editSession:"editSession",deleteSession:"deleteSession"},decls:16,vars:16,consts:[["role","group","aria-label","Orden de la sesi\xF3n",1,"order-actions"],["pButton","","type","button","size","small","pTooltip","Mover arriba","tooltipEvent","focus",3,"click","text","disabled"],["aria-hidden","true",1,"pi","pi-arrow-up"],["pButton","","type","button","size","small","pTooltip","Mover abajo","tooltipEvent","focus",3,"click","text","disabled"],["aria-hidden","true",1,"pi","pi-arrow-down"],["pButton","","type","button",1,"session-select",3,"click","text"],[1,"session-title"],[1,"session-meta"],["role","group","aria-label","Acciones de la sesi\xF3n",1,"edit-actions"],["pButton","","type","button","severity","secondary","size","small","pTooltip","Editar sesi\xF3n","tooltipEvent","focus",3,"click","text"],["aria-hidden","true",1,"pi","pi-pencil"],["pButton","","type","button","severity","secondary","size","small","pTooltip","Eliminar sesi\xF3n","tooltipEvent","focus",3,"click","text"],["aria-hidden","true",1,"pi","pi-trash"]],template:function(e,t){if(e&1&&(s(0,"div",0)(1,"button",1),g("click",function(r){return r.stopPropagation(),t.reorderSession.emit({id:t.session().id,direction:"up"})}),h(2,"i",2),a(),s(3,"button",3),g("click",function(r){return r.stopPropagation(),t.reorderSession.emit({id:t.session().id,direction:"down"})}),h(4,"i",4),a()(),s(5,"button",5),g("click",function(){return t.selectSession.emit(t.session().id)}),s(6,"span",6),p(7),a(),b(8,sn,2,1,"span",7),s(9,"span",7),p(10),a()(),s(11,"div",8)(12,"button",9),g("click",function(r){return r.stopPropagation(),t.editSession.emit(t.session().id)}),h(13,"i",10),a(),s(14,"button",11),g("click",function(r){return r.stopPropagation(),t.deleteSession.emit(t.session().id)}),h(15,"i",12),a()()),e&2){let i;l(),c("text",!0)("disabled",t.first()),T("aria-label","Subir "+t.session().title),l(2),c("text",!0)("disabled",t.last()),T("aria-label","Bajar "+t.session().title),l(2),c("text",!0),T("aria-current",t.selected()?"true":null),l(2),ee("",t.position().toString().padStart(2,"0")," \xB7 ",t.session().title),l(),C((i=t.session().contentType)?8:-1,i),l(2),w(t.selected()?"En edici\xF3n":t.session().status??"Borrador"),l(2),c("text",!0),T("aria-label","Editar "+t.session().title),l(2),c("text",!0),T("aria-label","Eliminar "+t.session().title)}},dependencies:[V,Oe,Ft],styles:['[_nghost-%COMP%]{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:.4rem;min-height:6.25rem;padding:.45rem;border:1px solid var(--p-content-border-color);border-radius:var(--p-card-border-radius);background:var(--p-surface-0)}.is-selected[_nghost-%COMP%], [_nghost-%COMP%]:hover{border-color:var(--p-primary-700);background:var(--p-primary-50)}.order-actions[_ngcontent-%COMP%]{display:grid;align-content:center;border-radius:var(--p-content-border-radius);background:var(--p-surface-100)}.is-selected[_nghost-%COMP%]   .order-actions[_ngcontent-%COMP%], [_nghost-%COMP%]:hover   .order-actions[_ngcontent-%COMP%]{background:var(--p-primary-100)}.session-select.p-button[_ngcontent-%COMP%]{position:static;display:grid;align-content:start;justify-content:stretch;gap:.3rem;min-width:0;padding:.35rem .15rem;text-align:start;color:var(--p-text-color);overflow-wrap:anywhere}.session-select.p-button.p-button-text[_ngcontent-%COMP%]:hover{background:transparent}.session-select[_ngcontent-%COMP%]:after{position:absolute;inset:0;border-radius:var(--p-card-border-radius);content:""}.session-title[_ngcontent-%COMP%]{font-weight:700}.is-selected[_nghost-%COMP%]   .session-title[_ngcontent-%COMP%], [_nghost-%COMP%]:hover   .session-title[_ngcontent-%COMP%]{color:var(--p-primary-700)}.session-meta[_ngcontent-%COMP%]{color:var(--p-text-muted-color);font-size:.8125rem}.edit-actions[_ngcontent-%COMP%]{display:flex;align-items:flex-start}.order-actions[_ngcontent-%COMP%]   .p-button[_ngcontent-%COMP%], .edit-actions[_ngcontent-%COMP%]   .p-button[_ngcontent-%COMP%]{position:relative;z-index:1;width:1.75rem;min-height:1.75rem;padding:0;color:var(--p-text-muted-color)}.is-selected[_nghost-%COMP%]   .order-actions[_ngcontent-%COMP%]   .p-button[_ngcontent-%COMP%], [_nghost-%COMP%]:hover   .order-actions[_ngcontent-%COMP%]   .p-button[_ngcontent-%COMP%]{color:var(--p-primary-700)}.session-select[_ngcontent-%COMP%]:focus-visible{outline:none}.session-select[_ngcontent-%COMP%]:focus-visible:after, .order-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible, .edit-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--p-primary-700);outline-offset:-2px}'],changeDetection:0})};var an=["sessionList"],dn=[[["","sessionHeading",""]],"*"],cn=["[sessionHeading]","*"],pn=(o,n)=>n.id;function mn(o,n){o&1&&(s(0,"h2"),p(1,"Secciones y contenidos"),a())}function un(o,n){if(o&1){let e=v();s(0,"li")(1,"app-jne-session-card",9),g("selectSession",function(i){u(e);let r=d(2);return _(r.selectSession.emit(i))})("reorderSession",function(i){u(e);let r=d(2);return _(r.reorderSession.emit(i))})("editSession",function(i){u(e);let r=d(2);return _(r.editSession.emit(i))})("deleteSession",function(i){u(e);let r=d(2);return _(r.deleteSession.emit(i))}),a()()}if(o&2){let e=n.$implicit,t=n.$index,i=n.$index,r=n.$count,m=d(2);l(),c("session",e)("position",t+1)("selected",m.selectedId()===e.id)("first",i===0)("last",i===r-1)}}function _n(o,n){if(o&1&&(s(0,"ul",6,2),P(2,un,2,5,"li",null,pn),a()),o&2){let e=d();l(2),O(e.sessions())}}function gn(o,n){if(o&1){let e=v();s(0,"section",10)(1,"h3"),h(2,"i",11),p(3," Certificado opcional"),a(),s(4,"p"),p(5,"Config\xFAralo al finalizar la actividad."),a(),s(6,"p-button",12),g("onClick",function(){u(e);let i=d();return _(i.configureCertificate.emit())}),a()()}if(o&2){let e=d();l(6),c("disabled",!e.sessions().length)}}var Ne=class o{fitViewport=y(!1);sessions=y([]);selectedId=y(null);addSession=x();selectSession=x();reorderSession=x();editSession=x();deleteSession=x();configureCertificate=x();host=S(ot);destroyRef=S(ve);list=ie("sessionList");viewportOffset=B(0);constructor(){j(()=>{if(!this.fitViewport())return;let n=this.host.nativeElement,e=n.ownerDocument.defaultView;if(!e)return;let t=()=>{n.getClientRects().length&&this.viewportOffset.set(Math.round(n.getBoundingClientRect().top+e.scrollY))},i=new ResizeObserver(t);i.observe(n);let r=n.closest("main");r&&i.observe(r),e.addEventListener("resize",t),t(),this.destroyRef.onDestroy(()=>{i.disconnect(),e.removeEventListener("resize",t)})}),ut(()=>{let n=this.selectedId(),e=pt(this.sessions).findIndex(D=>D.id===n),t=this.list()?.nativeElement,i=t?.children.item(e);if(!t||!i||t.scrollHeight<=t.clientHeight)return;let r=t.getBoundingClientRect(),m=i.getBoundingClientRect();m.top<r.top?t.scrollTop+=m.top-r.top:m.bottom>r.bottom&&(t.scrollTop+=m.bottom-r.bottom)})}static \u0275fac=function(e){return new(e||o)};static \u0275cmp=E({type:o,selectors:[["app-jne-session-workspace"]],viewQuery:function(e,t){e&1&&I(t.list,an,5),e&2&&z()},hostVars:4,hostBindings:function(e,t){e&2&&(ct("--session-viewport-offset",t.viewportOffset(),"px"),X("fit-viewport",t.fitViewport()))},inputs:{fitViewport:[1,"fitViewport"],sessions:[1,"sessions"],selectedId:[1,"selectedId"]},outputs:{addSession:"addSession",selectSession:"selectSession",reorderSession:"reorderSession",editSession:"editSession",deleteSession:"deleteSession",configureCertificate:"configureCertificate"},ngContentSelectors:cn,decls:13,vars:2,consts:[["title",""],["footer",""],["sessionList",""],[1,"session-sidebar"],[1,"session-controls"],["label","Agregar sesi\xF3n","icon","pi pi-plus","variant","outlined",3,"onClick","fluid"],["aria-label","Sesiones","tabindex","0",1,"session-list"],["aria-label","Contenido de la sesi\xF3n",1,"session-canvas"],[1,"session-canvas-body"],[3,"selectSession","reorderSession","editSession","deleteSession","session","position","selected","first","last"],[1,"certificate"],["aria-hidden","true",1,"pi","pi-verified"],["label","Configurar certificado","icon","pi pi-cog","variant","text",3,"onClick","disabled"]],template:function(e,t){if(e&1){let i=v();he(dn),s(0,"p-card",3),N(1,mn,2,0,"ng-template",null,0,Y),s(3,"div",4)(4,"p-button",5),g("onClick",function(){return u(i),_(t.addSession.emit())}),a(),b(5,_n,4,0,"ul",6),a(),N(6,gn,7,1,"ng-template",null,1,Y),a(),s(8,"section",7)(9,"header"),ge(10),a(),s(11,"div",8),ge(12,1),a()()}e&2&&(l(4),c("fluid",!0),l(),C(t.sessions().length?5:-1))},dependencies:[V,F,zt,Qe],styles:["[_nghost-%COMP%]{display:grid;grid-template-columns:minmax(15rem,1fr) minmax(0,2.65fr);gap:clamp(1rem,2vw,1.5rem);grid-template-rows:minmax(0,1fr);block-size:clamp(21rem,65dvh,46rem)}.fit-viewport[_nghost-%COMP%]{block-size:max(21rem,calc(100dvh - var(--session-viewport-offset, 0px) - 1rem))}.session-sidebar[_ngcontent-%COMP%], .session-canvas[_ngcontent-%COMP%]{border:1px solid var(--p-surface-200);border-radius:var(--p-card-border-radius);background:var(--p-surface-0);overflow:hidden}.session-sidebar[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-block-size:0;--p-card-shadow: none;--p-card-body-gap: .75rem}.session-sidebar[_ngcontent-%COMP%]     .p-card{flex:1;min-block-size:0;background:transparent}.session-sidebar[_ngcontent-%COMP%]     .p-card-body{flex:1;min-block-size:0}.session-sidebar[_ngcontent-%COMP%]     .p-card-content{display:flex;flex:1;min-block-size:0}.session-sidebar[_ngcontent-%COMP%]     :is(.p-card-caption,.p-card-footer){flex:none}.session-controls[_ngcontent-%COMP%]{display:flex;flex:1;flex-direction:column;gap:.65rem;min-block-size:0;min-inline-size:0}.session-controls[_ngcontent-%COMP%] > p-button[_ngcontent-%COMP%]{flex:none}.session-sidebar[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .certificate[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:1.1rem;font-weight:700}.session-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem;min-block-size:0;margin:0;padding:0;list-style:none;overflow-y:auto;overscroll-behavior-block:contain;scrollbar-gutter:stable}.session-list[_ngcontent-%COMP%] > li[_ngcontent-%COMP%]{flex:none;min-inline-size:0}.session-list[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--p-primary-700);outline-offset:-2px}.certificate[_ngcontent-%COMP%]{border-top:1px solid var(--p-surface-200);padding-top:1rem}.certificate[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   .pi[_ngcontent-%COMP%]{color:var(--p-primary-700);margin-inline-end:.35rem}.certificate[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:var(--p-text-muted-color);margin:.65rem 0}.session-canvas[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-block-size:0}.session-canvas-body[_ngcontent-%COMP%]{min-block-size:0;overflow-y:auto;flex:1}.session-canvas[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]{flex:none;min-height:4.75rem;padding:1rem;border-bottom:1px solid var(--p-surface-200)}@media(max-width:52rem){[_nghost-%COMP%], .fit-viewport[_nghost-%COMP%]{block-size:auto;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,clamp(21rem,60dvh,32rem)) minmax(0,1fr)}.session-canvas[_ngcontent-%COMP%]{min-block-size:16rem}}"],changeDetection:0})};var fn=()=>({height:"9rem"});function qn(o,n){if(o&1){let e=v();s(0,"p-editor",8),g("ngModelChange",function(i){u(e);let r=d(),m=k(0);return _(r.changed.emit({id:m.id,kind:"text",html:i??""}))}),a()}if(o&2){d();let e=k(0);Z(H(3,fn)),c("ngModel",e.html)}}function bn(o,n){o&1&&h(0,"iframe",10),o&2&&c("src",n,rt)}function Cn(o,n){o&1&&(s(0,"p-message",11),p(1,"Ingresa un enlace HTTPS v\xE1lido de YouTube o Vimeo."),a())}function vn(o,n){if(o&1){let e=v();s(0,"label"),p(1,"URL de YouTube o Vimeo "),s(2,"input",9),g("ngModelChange",function(i){u(e);let r=d(),m=k(0);return _(r.changed.emit({id:m.id,kind:"video",url:i}))}),a()(),b(3,bn,1,1,"iframe",10)(4,Cn,2,0,"p-message",11)}if(o&2){let e,t=d(),i=k(0);l(2),c("ngModel",i.url),l(),C((e=t.safeVideo())?3:i.url?4:-1,e)}}function hn(o,n){if(o&1&&h(0,"img",13),o&2){d(2);let e=k(0);c("src",e.file,_e)("alt",e.alt)}}function xn(o,n){if(o&1){let e=v();s(0,"label"),p(1,"Texto alternativo "),s(2,"input",12),g("ngModelChange",function(i){u(e);let r=d(),m=k(0);return _(r.changed.emit({id:m.id,kind:"image",file:m.file,alt:i}))}),a()(),b(3,hn,1,2,"img",13)}if(o&2){d();let e=k(0);l(2),c("ngModel",e.alt),l(),C(e.file?3:-1)}}function yn(o,n){if(o&1&&(s(0,"a",14),p(1),a()),o&2){d(2);let e=k(0);c("href",e.file,_e)("download",(e.title.trim()||"documento")+".pdf"),l(),R("Descargar ",e.title||"PDF")}}function kn(o,n){o&1&&(s(0,"a",15),p(1,"Abrir PDF"),a()),o&2&&c("href",n,_e)}function wn(o,n){o&1&&(s(0,"p-message",11),p(1,"Ingresa una URL HTTPS v\xE1lida."),a())}function Sn(o,n){if(o&1){let e=v();s(0,"label"),p(1,"T\xEDtulo del documento "),s(2,"input",12),g("ngModelChange",function(i){u(e);let r=d(),m=k(0);return _(r.changed.emit({id:m.id,kind:"pdf",title:i,url:m.url,file:m.file}))}),a()(),s(3,"label"),p(4,"URL del PDF "),s(5,"input",9),g("ngModelChange",function(i){u(e);let r=d(),m=k(0);return _(r.changed.emit({id:m.id,kind:"pdf",title:m.title,url:i,file:""}))}),a()(),b(6,yn,2,3,"a",14)(7,kn,2,1,"a",15)(8,wn,2,0,"p-message",11)}if(o&2){let e,t=d(),i=k(0);l(2),c("ngModel",i.title),l(3),c("ngModel",i.url),l(),C(i.file?6:(e=t.link())?7:i.url?8:-1,e)}}function Mn(o,n){if(o&1&&(s(0,"a",15),p(1),a()),o&2){d(2);let e=k(0);c("href",n,_e),l(),w(e.title||"Abrir enlace")}}function En(o,n){o&1&&(s(0,"p-message",11),p(1,"Ingresa una URL HTTPS v\xE1lida."),a())}function Tn(o,n){if(o&1){let e=v();s(0,"label"),p(1,"T\xEDtulo del enlace "),s(2,"input",12),g("ngModelChange",function(i){u(e);let r=d(),m=k(0);return _(r.changed.emit({id:m.id,kind:"link",title:i,url:m.url}))}),a()(),s(3,"label"),p(4,"URL del enlace "),s(5,"input",9),g("ngModelChange",function(i){u(e);let r=d(),m=k(0);return _(r.changed.emit({id:m.id,kind:"link",title:m.title,url:i}))}),a()(),b(6,Mn,2,2,"a",15)(7,En,2,0,"p-message",11)}if(o&2){let e,t=d(),i=k(0);l(2),c("ngModel",i.title),l(3),c("ngModel",i.url),l(),C((e=t.link())?6:i.url?7:-1,e)}}function Pn(o,n){if(o&1&&(s(0,"p-message",11),p(1),a()),o&2){let e=d(2);l(),w(e.error())}}function On(o,n){if(o&1){let e=v();s(0,"p-fileUpload",16,0),g("onSelect",function(i){u(e);let r=we(1);return d().upload(i),_(r.clear())}),a(),s(2,"small"),p(3,"M\xE1ximo 10 MB."),a(),b(4,Pn,2,1,"p-message",11)}if(o&2){let e=d(),t=k(0);c("customUpload",!0)("disabled",e.uploading())("accept",t.kind==="image"?"image/png,image/jpeg,image/webp":"application/pdf"),l(4),C(e.error()?4:-1)}}var Ge=[{kind:"text",label:"Texto",icon:"pi pi-align-left"},{kind:"video",label:"Video",icon:"pi pi-video"},{kind:"image",label:"Imagen",icon:"pi pi-image"},{kind:"pdf",label:"Documento PDF",icon:"pi pi-file-pdf"},{kind:"link",label:"Enlace",icon:"pi pi-link"}];function ze(o){try{let n=new URL(o.trim());return n.protocol==="https:"&&!n.username&&!n.password?n:null}catch{return null}}function Wt(o){let n=ze(o);if(!n||n.port)return null;let e=n.pathname.split("/").filter(Boolean);if(["youtube.com","www.youtube.com","m.youtube.com","youtu.be"].includes(n.hostname)){let t=n.hostname==="youtu.be"?e[0]:e[0]==="watch"?n.searchParams.get("v"):["embed","shorts"].includes(e[0])?e[1]:null;return t&&/^[\w-]{11}$/.test(t)?"https://www.youtube-nocookie.com/embed/"+t:null}if(["vimeo.com","www.vimeo.com","player.vimeo.com"].includes(n.hostname)){let t=n.hostname==="player.vimeo.com"&&e[0]==="video"?e[1]:e[0];return t&&/^\d+$/.test(t)?"https://player.vimeo.com/video/"+t:null}return null}function be(o){switch(o.kind){case"text":return!!o.html.replace(/<[^>]*>|&nbsp;|&#160;/gi,"").trim();case"video":return!!Wt(o.url);case"image":return!!o.file;case"pdf":return!!o.title.trim()&&(!!o.file||!!ze(o.url));case"link":return!!o.title.trim()&&!!ze(o.url)}}var Jt=10*1024*1024,Dn=[{mime:"image/png",matches:o=>[137,80,78,71,13,10,26,10].every((n,e)=>o[e]===n)},{mime:"image/jpeg",matches:o=>o[0]===255&&o[1]===216&&o[2]===255},{mime:"image/webp",matches:o=>new TextDecoder().decode(o.slice(0,4))==="RIFF"&&new TextDecoder().decode(o.slice(8,12))==="WEBP"}],ue=class o{block=y.required();first=y(!1);last=y(!1);changed=x();duplicated=x();removed=x();moved=x();uploadLimit=Jt;error=B("");uploading=B(!1);uploadRequest=0;destroyRef=S(ve);sanitizer=S(Ct);type=M(()=>Ge.find(n=>n.kind===this.block().kind));video=M(()=>{let n=this.block();return n.kind==="video"?Wt(n.url):null});safeVideo=M(()=>{let n=this.video();return n?this.sanitizer.bypassSecurityTrustResourceUrl(n):null});link=M(()=>{let n=this.block();return n.kind==="link"||n.kind==="pdf"?ze(n.url)?.href:void 0});upload(n){return U(this,null,function*(){let e=this.block(),t=n.files[0];if(!t||e.kind!=="image"&&e.kind!=="pdf")return;let i=++this.uploadRequest;this.error.set(""),this.uploading.set(!0);try{if(!t.size||t.size>Jt)throw new Error("Selecciona un archivo de hasta 10 MB.");let r=new Uint8Array(yield t.slice(0,12).arrayBuffer()),m=e.kind==="image"?Dn.find($=>$.matches(r))?.mime:new TextDecoder().decode(r.slice(0,5))==="%PDF-"?"application/pdf":void 0;if(!m)throw new Error(e.kind==="image"?"Selecciona una imagen PNG, JPEG o WebP v\xE1lida.":"Selecciona un PDF v\xE1lido.");let D=yield new Promise(($,W)=>{let Q=new FileReader;Q.onerror=()=>W(new Error("No se pudo leer el archivo.")),Q.onload=()=>typeof Q.result=="string"?$(Q.result):W(new Error("No se pudo leer el archivo.")),Q.readAsDataURL(t.slice(0,t.size,m))});if(this.destroyRef.destroyed||i!==this.uploadRequest)return;let L=this.block();(L.kind==="pdf"||L.kind==="image")&&this.changed.emit(q(f({},L),{file:D}))}catch(r){!this.destroyRef.destroyed&&i===this.uploadRequest&&this.error.set(r instanceof Error?r.message:"No se pudo cargar el archivo.")}finally{!this.destroyRef.destroyed&&i===this.uploadRequest&&this.uploading.set(!1)}})}static \u0275fac=function(e){return new(e||o)};static \u0275cmp=E({type:o,selectors:[["app-jne-media-block"]],inputs:{block:[1,"block"],first:[1,"first"],last:[1,"last"]},outputs:{changed:"changed",duplicated:"duplicated",removed:"removed",moved:"moved"},decls:17,vars:8,consts:[["picker",""],["aria-hidden","true"],[1,"actions"],["icon","pi pi-arrow-up","ariaLabel","Subir bloque","variant","text","size","small",3,"onClick","disabled"],["icon","pi pi-arrow-down","ariaLabel","Bajar bloque","variant","text","size","small",3,"onClick","disabled"],["icon","pi pi-copy","ariaLabel","Duplicar bloque","variant","text","size","small",3,"onClick"],["icon","pi pi-trash","ariaLabel","Eliminar bloque","variant","text","severity","danger","size","small",3,"onClick"],[3,"ngModel","style"],[3,"ngModelChange","ngModel"],["pInputText","","type","url",3,"ngModelChange","ngModel"],["title","Vista previa del video","loading","lazy","referrerpolicy","strict-origin-when-cross-origin","allowfullscreen","",3,"src"],["severity","error","size","small"],["pInputText","",3,"ngModelChange","ngModel"],[3,"src","alt"],[3,"href","download"],["target","_blank","rel","noopener noreferrer",3,"href"],["mode","basic","chooseLabel","Seleccionar archivo",3,"onSelect","customUpload","disabled","accept"]],template:function(e,t){if(e&1){let i=v();te(0),s(1,"article")(2,"header")(3,"h3"),h(4,"i",1),p(5),a(),s(6,"div",2)(7,"p-button",3),g("onClick",function(){return u(i),_(t.moved.emit(-1))}),a(),s(8,"p-button",4),g("onClick",function(){return u(i),_(t.moved.emit(1))}),a(),s(9,"p-button",5),g("onClick",function(){return u(i),_(t.duplicated.emit())}),a(),s(10,"p-button",6),g("onClick",function(){return u(i),_(t.removed.emit())}),a()()(),b(11,qn,1,4,"p-editor",7)(12,vn,5,2)(13,xn,4,2)(14,Sn,9,3)(15,Tn,8,3),b(16,On,5,4),a()}if(e&2){let i,r,m,D=ne(t.block());l(4),A((i=t.type())==null?null:i.icon),l(),R(" ",(r=t.type())==null?null:r.label),l(2),c("disabled",t.first()),l(),c("disabled",t.last()),l(3),C((m=D.kind)==="text"?11:m==="video"?12:m==="image"?13:m==="pdf"?14:m==="link"?15:-1),l(5),C(D.kind==="image"||D.kind==="pdf"?16:-1)}},dependencies:[V,F,Ut,Fe,Lt,se,oe,J,le,ae,ce],styles:["article[_ngcontent-%COMP%]{display:grid;gap:.75rem;padding:1rem;border:1px solid var(--p-content-border-color);border-radius:var(--p-card-border-radius)}header[_ngcontent-%COMP%], .actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center}header[_ngcontent-%COMP%]{justify-content:space-between;gap:.5rem}h3[_ngcontent-%COMP%]{margin:0;font-size:1rem}h3[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], a[_ngcontent-%COMP%]{color:var(--p-primary-700)}label[_ngcontent-%COMP%]{display:grid;gap:.35rem}input[_ngcontent-%COMP%]{width:100%}iframe[_ngcontent-%COMP%], img[_ngcontent-%COMP%]{display:block;max-width:100%;border:0;border-radius:var(--p-content-border-radius)}iframe[_ngcontent-%COMP%]{width:100%;aspect-ratio:16/9}small[_ngcontent-%COMP%]{color:var(--p-text-muted-color)}"],changeDetection:0})};var Vn=["prompt"],Bn=["optionInput"],Ke=(o,n)=>n.id;function Fn(o,n){if(o&1&&p(0),o&2){let e=d();R(" \xB7 Puntaje total: ",e.total()," ")}}function In(o,n){o&1&&p(0," \xB7 Sin puntaje acad\xE9mico ")}function Qn(o,n){o&1&&(s(0,"small",13),p(1,"El m\xEDnimo no puede superar el puntaje total."),a())}function Nn(o,n){if(o&1){let e=v();s(0,"div",6)(1,"label",11),p(2,"M\xEDnimo aprobatorio"),a(),s(3,"p-inputnumber",12),g("ngModelChange",function(i){u(e);let r=d();return _(r.setPassingScore(i))}),a(),b(4,Qn,2,0,"small",13),a()}if(o&2){let e=d(),t=k(0);l(3),c("min",0)("maxFractionDigits",2)("ngModel",t.passingScore),l(),C(t.passingScore>e.total()?4:-1)}}function zn(o,n){o&1&&(s(0,"span",14),p(1,"*"),a())}function Ln(o,n){if(o&1&&(s(0,"label"),h(1,"input",20),p(2),a()),o&2){let e=n.$implicit,t=d(3).$implicit;l(),c("name","preview-"+t.id)("value",e),l(),R(" ",e)}}function jn(o,n){if(o&1&&(s(0,"fieldset")(1,"legend",17),p(2,"Valoraci\xF3n de 1 a 5"),a(),s(3,"div",18),P(4,Ln,3,3,"label",null,$e),a()(),s(6,"div",19)(7,"span"),p(8),a(),s(9,"span"),p(10),a()()),o&2){let e=d(2).$implicit,t=d();l(4),O(t.scale),l(4),w(e.scaleStart??"Muy insatisfecho"),l(2),w(e.scaleEnd??"Muy satisfecho")}}function An(o,n){if(o&1&&h(0,"textarea",15),o&2){let e=d(2).$implicit;T("aria-label",e.prompt||"Respuesta abierta")}}function Rn(o,n){if(o&1&&(s(0,"label",21),h(1,"input",22),p(2),a()),o&2){let e=d().$implicit,t=d(3).$implicit;l(),c("type",t.mode==="single"?"radio":"checkbox")("name","preview-"+t.id),l(),R(" ",e.label)}}function $n(o,n){if(o&1&&b(0,Rn,3,3,"label",21),o&2){let e=n.$implicit;C(e.label.trim()?0:-1)}}function Un(o,n){if(o&1&&(s(0,"fieldset",16)(1,"legend",17),p(2,"Opciones de respuesta"),a(),P(3,$n,1,1,null,null,Ke),a()),o&2){let e=d(2).$implicit;l(3),O(e.options)}}function Hn(o,n){if(o&1&&(s(0,"h4"),p(1),b(2,zn,2,0,"span",14),a(),b(3,jn,11,2)(4,An,1,1,"textarea",15)(5,Un,5,0,"fieldset",16)),o&2){let e=d(),t=e.$implicit,i=e.$index;l(),ee("",i+1,". ",t.prompt||"Pregunta sin enunciado"," "),l(),C(t.required?2:-1),l(),C(t.mode==="rating"?3:t.mode==="open"?4:5)}}function Jn(o,n){if(o&1){let e=v();s(0,"div",28)(1,"label"),p(2,"Etiqueta de 1 "),s(3,"input",30),g("ngModelChange",function(i){u(e);let r=d(2).$implicit,m=d();return _(m.setScaleLabel(r.id,"scaleStart",i))}),a()(),s(4,"label"),p(5,"Etiqueta de 5 "),s(6,"input",30),g("ngModelChange",function(i){u(e);let r=d(2).$implicit,m=d();return _(m.setScaleLabel(r.id,"scaleEnd",i))}),a()()()}if(o&2){let e=d(2).$implicit;l(3),c("ngModel",e.scaleStart??"Muy insatisfecho"),l(3),c("ngModel",e.scaleEnd??"Muy satisfecho")}}function Wn(o,n){o&1&&(s(0,"p",4),p(1,"El participante escribir\xE1 su respuesta."),a())}function Gn(o,n){if(o&1){let e=v();s(0,"div",33)(1,"input",34,1),g("change",function(){let i=u(e).$implicit,r=we(2),m=d(3).$implicit,D=d();return _(D.setCorrect(m.id,i.id,r.checked))}),a(),s(3,"input",35,2),g("ngModelChange",function(i){let r=u(e).$implicit,m=d(3).$implicit,D=d();return _(D.updateOption(m.id,r.id,i))}),a(),s(5,"div",23)(6,"p-button",24),g("onClick",function(){let i=u(e).$index,r=d(3).$implicit,m=d();return _(m.moveOption(r.id,i,-1))}),a(),s(7,"p-button",25),g("onClick",function(){let i=u(e).$index,r=d(3).$implicit,m=d();return _(m.moveOption(r.id,i,1))}),a(),s(8,"p-button",36),g("onClick",function(){let i=u(e).$implicit,r=d(3).$implicit,m=d();return _(m.removeOption(r.id,i.id))}),a()()()}if(o&2){let e=n.$implicit,t=n.$index,i=n.$count,r=d(3).$implicit;X("correct",r.correctOptionIds.includes(e.id)),l(),c("type",r.mode==="single"?"radio":"checkbox")("name","correct-"+r.id)("checked",r.correctOptionIds.includes(e.id)),T("aria-label","Marcar opci\xF3n "+(t+1)+" como correcta"),l(2),c("ngModel",e.label),T("data-item-id",e.id)("aria-label","Opci\xF3n "+(t+1)),l(3),c("ariaLabel","Subir opci\xF3n "+(t+1))("disabled",t===0),l(),c("ariaLabel","Bajar opci\xF3n "+(t+1))("disabled",t===i-1),l(),c("ariaLabel","Quitar opci\xF3n "+(t+1))("disabled",r.options.length<=2)}}function Yn(o,n){if(o&1){let e=v();s(0,"fieldset",16)(1,"legend"),p(2),a(),P(3,Gn,9,15,"div",31,Ke),a(),s(5,"p-button",32),g("onClick",function(){u(e);let i=d(2).$implicit,r=d();return _(r.addOption(i.id))}),a()}if(o&2){let e=d(2).$implicit;l(2),w(e.mode==="single"?"Marca una respuesta correcta.":"Marca las respuestas correctas."),l(),O(e.options)}}function Kn(o,n){if(o&1){let e=v();s(0,"div",21)(1,"label",37),p(2,"Puntaje"),a(),s(3,"p-inputnumber",38),g("ngModelChange",function(i){u(e);let r=d(2).$implicit,m=d();return _(m.setPoints(r.id,i))}),a()()}if(o&2){let e=d(2).$implicit;l(),c("for","points-"+e.id),l(2),c("inputId","points-"+e.id)("min",0)("maxFractionDigits",2)("ngModel",e.points)}}function Xn(o,n){o&1&&(s(0,"small",4),p(1,"Sin puntaje"),a())}function Zn(o,n){if(o&1){let e=v();s(0,"div",3)(1,"h4"),p(2),a(),s(3,"div",23)(4,"p-button",24),g("onClick",function(){u(e);let i=d().$index,r=d();return _(r.moveQuestion(i,-1))}),a(),s(5,"p-button",25),g("onClick",function(){u(e);let i=d().$index,r=d();return _(r.moveQuestion(i,1))}),a(),s(6,"p-button",26),g("onClick",function(){u(e);let i=d().$implicit,r=d();return _(r.removeQuestion(i.id))}),a()()(),s(7,"input",27,0),g("ngModelChange",function(i){u(e);let r=d().$implicit,m=d();return _(m.setPrompt(r.id,i))}),a(),b(9,Jn,7,2,"div",28)(10,Wn,2,0,"p",4)(11,Yn,6,1),s(12,"div",19),b(13,Kn,4,5,"div",21)(14,Xn,2,0,"small",4),s(15,"label",21)(16,"input",29),g("ngModelChange",function(i){u(e);let r=d().$implicit,m=d();return _(m.setRequired(r.id,i))}),a(),p(17," Obligatoria"),a()()}if(o&2){let e=d(),t=e.$implicit,i=e.$index,r=e.$count,m=d();l(2),ee("Pregunta ",i+1," \xB7 ",m.labels[t.mode].label),l(2),c("ariaLabel","Subir pregunta "+(i+1))("disabled",i===0),l(),c("ariaLabel","Bajar pregunta "+(i+1))("disabled",i===r-1),l(),c("ariaLabel","Quitar pregunta "+(i+1)),l(),c("ngModel",t.prompt),T("data-item-id",t.id)("aria-label","Enunciado de la pregunta "+(i+1)),l(2),C(t.mode==="rating"?9:t.mode==="open"?10:11),l(4),C(t.mode==="single"||t.mode==="multiple"?13:14),l(3),c("ngModel",t.required??!1)}}function ei(o,n){if(o&1&&(s(0,"li",8),b(1,Hn,6,4)(2,Zn,18,13),a()),o&2){let e=d();l(),C(e.preview()?1:2)}}function ti(o,n){o&1&&(s(0,"li",9),p(1,"A\xFAn no hay preguntas en esta sesi\xF3n."),a())}function ni(o,n){if(o&1){let e=v();s(0,"p-button",40),g("onClick",function(){let i=u(e).$implicit,r=d(2);return _(r.addQuestion(i))}),a()}if(o&2){let e=n.$implicit,t=d(2);c("icon",t.labels[e].icon)("label",t.labels[e].label)}}function ii(o,n){if(o&1&&(s(0,"div",10)(1,"strong"),p(2,"Agregar pregunta"),a(),P(3,ni,1,2,"p-button",39,$e),a()),o&2){let e=d();l(3),O(e.modes())}}var oi={rating:{label:"Escala",icon:"pi pi-star"},open:{label:"Abierta",icon:"pi pi-align-left"},single:{label:"Opci\xF3n \xFAnica",icon:"pi pi-check-circle"},multiple:{label:"Opci\xF3n m\xFAltiple",icon:"pi pi-list-check"}};function je(o){if(o.type==="questions"){let n=o.questions.reduce((e,t)=>e+t.points,0);if(!Number.isFinite(o.passingScore)||o.passingScore<0||o.passingScore>n)return!1}return o.questions.every(n=>n.prompt.trim()?"options"in n?Number.isFinite(n.points)&&n.points>=0&&n.options.length>=2&&n.options.every(e=>e.label.trim())&&n.correctOptionIds.length>0&&(n.mode!=="single"||n.correctOptionIds.length===1)&&n.correctOptionIds.every(e=>n.options.some(t=>t.id===e)):!0:!1)}function Ye(o,n,e){let t=n+e;if(n<0||n>=o.length||t<0||t>=o.length)return o;let i=[...o];return[i[n],i[t]]=[i[t],i[n]],i}var Le=class o{session=y.required();changed=x();preview=B(!1);labels=oi;scale=[1,2,3,4,5];modes=M(()=>this.session().type==="satisfaction"?["rating","open"]:["single","multiple"]);total=M(()=>{let n=this.session();return n.type==="questions"?n.questions.reduce((e,t)=>e+t.points,0):0});injector=S(Ce);prompts=fe("prompt");optionInputs=fe("optionInput");addQuestion(n){let e=this.session(),t={id:crypto.randomUUID(),prompt:"",required:!0};if(e.type==="questions"&&(n==="single"||n==="multiple")){let i=[this.newOption(),this.newOption()];this.changed.emit(q(f({},e),{questions:[...e.questions,q(f({},t),{mode:n,points:0,options:i,correctOptionIds:[]})]}))}else e.type==="satisfaction"&&(n==="open"||n==="rating")&&this.changed.emit(q(f({},e),{questions:[...e.questions,q(f({},t),{mode:n})]}));this.focusField(this.prompts,t.id)}setPassingScore(n){let e=this.session();e.type==="questions"&&this.changed.emit(q(f({},e),{passingScore:n??0}))}setPrompt(n,e){this.updateQuestion(n,t=>q(f({},t),{prompt:e}))}setRequired(n,e){this.updateQuestion(n,t=>q(f({},t),{required:e}))}setScaleLabel(n,e,t){this.updateQuestion(n,i=>i.mode==="rating"?q(f({},i),{[e]:t}):i)}setPoints(n,e){this.updateScored(n,t=>q(f({},t),{points:e??0}))}moveQuestion(n,e){let t=this.session();t.type==="questions"?this.changed.emit(q(f({},t),{questions:Ye(t.questions,n,e)})):this.changed.emit(q(f({},t),{questions:Ye(t.questions,n,e)}));let i=t.questions[n]?.id;i&&this.focusField(this.prompts,i)}removeQuestion(n){let e=this.session();e.type==="questions"?this.changed.emit(q(f({},e),{questions:e.questions.filter(t=>t.id!==n)})):this.changed.emit(q(f({},e),{questions:e.questions.filter(t=>t.id!==n)}))}addOption(n){let e=this.newOption();this.updateScored(n,t=>q(f({},t),{options:[...t.options,e]})),this.focusField(this.optionInputs,e.id)}updateOption(n,e,t){this.updateScored(n,i=>q(f({},i),{options:i.options.map(r=>r.id===e?q(f({},r),{label:t}):r)}))}moveOption(n,e,t){this.updateScored(n,i=>q(f({},i),{options:Ye(i.options,e,t)}))}removeOption(n,e){this.updateScored(n,t=>q(f({},t),{options:t.options.filter(i=>i.id!==e),correctOptionIds:t.correctOptionIds.filter(i=>i!==e)}))}setCorrect(n,e,t){this.updateScored(n,i=>q(f({},i),{correctOptionIds:t?i.mode==="single"?[e]:[...new Set([...i.correctOptionIds,e])]:i.correctOptionIds.filter(r=>r!==e)}))}updateQuestion(n,e){let t=this.session();t.type==="questions"?this.changed.emit(q(f({},t),{questions:t.questions.map(i=>i.id===n?e(i):i)})):this.changed.emit(q(f({},t),{questions:t.questions.map(i=>i.id===n?e(i):i)}))}updateScored(n,e){let t=this.session();t.type==="questions"&&this.changed.emit(q(f({},t),{questions:t.questions.map(i=>i.id===n?e(i):i)}))}newOption(){return{id:crypto.randomUUID(),label:""}}focusField(n,e){j(()=>n().find(t=>t.nativeElement.dataset.itemId===e)?.nativeElement.focus(),{injector:this.injector})}static \u0275fac=function(e){return new(e||o)};static \u0275cmp=E({type:o,selectors:[["app-jne-session-questions"]],viewQuery:function(e,t){e&1&&(I(t.prompts,Vn,5),I(t.optionInputs,Bn,5)),e&2&&z(2)},inputs:{session:[1,"session"]},outputs:{changed:"changed"},decls:16,vars:11,consts:[["prompt",""],["correctInput",""],["optionInput",""],[1,"question-header"],[1,"muted"],["variant","outlined","size","small",3,"onClick","label","icon"],[1,"settings","passing-score"],["aria-label","Preguntas de la sesi\xF3n",1,"questions"],[1,"question"],[1,"empty","muted"],["role","group","aria-label","Agregar pregunta",1,"toolbar"],["for","session-passing-score"],["inputId","session-passing-score",3,"ngModelChange","min","maxFractionDigits","ngModel"],["role","alert"],["aria-label","Obligatoria"],["pTextarea","","rows","3","placeholder","Escribe tu respuesta"],[1,"options"],[1,"sr-only"],[1,"scale"],[1,"settings"],["type","radio",3,"name","value"],[1,"check"],[3,"type","name"],[1,"actions"],["icon","pi pi-arrow-up","variant","text","size","small",3,"onClick","ariaLabel","disabled"],["icon","pi pi-arrow-down","variant","text","size","small",3,"onClick","ariaLabel","disabled"],["icon","pi pi-trash","severity","danger","variant","text","size","small",3,"onClick","ariaLabel"],["pInputText","","placeholder","Escribe el enunciado","maxlength","300",3,"ngModelChange","ngModel"],[1,"scale-labels"],["type","checkbox",3,"ngModelChange","ngModel"],["pInputText","","maxlength","80",3,"ngModelChange","ngModel"],[1,"option",3,"correct"],["label","Agregar opci\xF3n","icon","pi pi-plus","variant","text","size","small",3,"onClick"],[1,"option"],[3,"change","type","name","checked"],["pInputText","","placeholder","Escribe una opci\xF3n","maxlength","150",3,"ngModelChange","ngModel"],["icon","pi pi-trash","variant","text","severity","danger","size","small",3,"onClick","ariaLabel","disabled"],[3,"for"],[3,"ngModelChange","inputId","min","maxFractionDigits","ngModel"],["variant","outlined","size","small",3,"icon","label"],["variant","outlined","size","small",3,"onClick","icon","label"]],template:function(e,t){if(e&1){let i=v();te(0),s(1,"header",3)(2,"div")(3,"h3"),p(4),a(),s(5,"p",4),p(6),b(7,Fn,1,1),b(8,In,1,0),a()(),s(9,"p-button",5),g("onClick",function(){return u(i),_(t.preview.set(!t.preview()))}),a()(),b(10,Nn,5,4,"div",6),s(11,"ol",7),P(12,ei,3,1,"li",8,Ke,!1,ti,2,0,"li",9),a(),b(15,ii,5,0,"div",10)}if(e&2){let i=ne(t.session());l(4),w(t.preview()?"Vista del participante":"Preguntas de la sesi\xF3n"),l(2),ee("",i.questions.length," ",i.questions.length===1?"pregunta":"preguntas"," "),l(),C(!t.preview()&&i.type==="questions"?7:-1),l(),C(!t.preview()&&i.type==="satisfaction"?8:-1),l(),c("label",t.preview()?"Volver a edici\xF3n":"Vista del participante")("icon",t.preview()?"pi pi-pencil":"pi pi-eye"),l(),C(!t.preview()&&i.type==="questions"?10:-1),l(2),O(i.questions),l(3),C(t.preview()?-1:15)}},dependencies:[V,F,se,oe,kt,J,Pe,le,It,ae,Be],styles:["[_nghost-%COMP%]{display:grid;gap:.85rem;min-width:0}h3[_ngcontent-%COMP%], h4[_ngcontent-%COMP%], p[_ngcontent-%COMP%]{margin:0;overflow-wrap:anywhere}h3[_ngcontent-%COMP%]{font-size:1.1rem}h4[_ngcontent-%COMP%]{font-size:.95rem}.muted[_ngcontent-%COMP%], legend[_ngcontent-%COMP%]{color:var(--p-text-muted-color)}.question-header[_ngcontent-%COMP%], .actions[_ngcontent-%COMP%], .settings[_ngcontent-%COMP%], .toolbar[_ngcontent-%COMP%], .check[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.question-header[_ngcontent-%COMP%], .settings[_ngcontent-%COMP%]{justify-content:space-between}.passing-score[_ngcontent-%COMP%]{justify-content:flex-start}.passing-score[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--p-primary-700)}.questions[_ngcontent-%COMP%]{display:grid;gap:.75rem;list-style:none;padding:0;margin:0}.question[_ngcontent-%COMP%]{display:grid;gap:.75rem;min-width:0;padding:.85rem;border:1px solid var(--p-content-border-color);border-radius:var(--p-card-border-radius)}.empty[_ngcontent-%COMP%]{padding:.65rem 0}fieldset[_ngcontent-%COMP%]{border:0;padding:0;margin:0;min-width:0}legend[_ngcontent-%COMP%]{padding:0;margin-bottom:.4rem}.options[_ngcontent-%COMP%]{display:grid;gap:.4rem}.option[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:.45rem}.option.correct[_ngcontent-%COMP%]   input[pInputText][_ngcontent-%COMP%]{border-color:var(--p-green-600)}.option[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]{gap:0}input[type=radio][_ngcontent-%COMP%], input[type=checkbox][_ngcontent-%COMP%]{accent-color:var(--p-primary-700)}.scale-labels[_ngcontent-%COMP%], .scale[_ngcontent-%COMP%]{display:grid;gap:.55rem}.scale-labels[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.scale-labels[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:grid;gap:.3rem}.scale[_ngcontent-%COMP%]{grid-template-columns:repeat(5,minmax(0,1fr));max-width:28rem}.scale[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:grid;justify-items:center;gap:.15rem;padding:.35rem;border:1px solid var(--p-content-border-color);border-radius:var(--p-content-border-radius)}input[pInputText][_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]{min-width:0;width:100%}p-inputnumber[_ngcontent-%COMP%]{max-width:8rem}.toolbar[_ngcontent-%COMP%]{padding:.65rem;background:var(--p-surface-50);border:1px solid var(--p-content-border-color);border-radius:var(--p-content-border-radius)}.toolbar[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-inline-end:.25rem}.sr-only[_ngcontent-%COMP%]{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}@media(max-width:34rem){.option[_ngcontent-%COMP%]{grid-template-columns:auto minmax(0,1fr)}.option[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]{grid-column:2;justify-content:flex-end}}"],changeDetection:0})};var ri=(o,n)=>n.id,li=(o,n)=>n.kind;function si(o,n){if(o&1&&(s(0,"p",0),p(1),a()),o&2){d();let e=k(0);l(),w(e.description)}}function ai(o,n){if(o&1){let e=v();s(0,"app-jne-media-block",11),g("changed",function(i){u(e);let r=d(2);return _(r.setBlock(i))})("duplicated",function(){let i=u(e).$index,r=d(2);return _(r.duplicateBlock(i))})("removed",function(){let i=u(e).$implicit,r=d(2);return _(r.removeBlock(i.id))})("moved",function(i){let r=u(e).$index,m=d(2);return _(m.moveBlock(r,i))}),a()}if(o&2){let e=n.$implicit,t=n.$index,i=n.$count;c("block",e)("first",t===0)("last",t===i-1)}}function di(o,n){o&1&&(s(0,"p",0),p(1,"Agrega un bloque para empezar a preparar el contenido."),a())}function ci(o,n){if(o&1){let e=v();s(0,"p-button",12),g("onClick",function(){let i=u(e).$implicit,r=d(2);return _(r.addBlock(i.kind))}),a()}if(o&2){let e=n.$implicit;c("label",e.label)("icon",e.icon)}}function pi(o,n){o&1&&(s(0,"p-message",10),p(1,"Completa los datos de cada bloque antes de guardar."),a())}function mi(o,n){if(o&1&&(s(0,"div",6),P(1,ai,1,3,"app-jne-media-block",7,ri,!1,di,2,0,"p",0),a(),s(4,"div",8)(5,"strong"),p(6,"Agregar bloque"),a(),P(7,ci,1,2,"p-button",9,li),a(),b(9,pi,2,0,"p-message",10)),o&2){let e=d(),t=k(0);l(),O(t.blocks),l(6),O(e.mediaTypes),l(2),C(e.invalid()?9:-1)}}function ui(o,n){o&1&&(s(0,"p-message",10),p(1," Completa los enunciados y, cuando corresponda, las opciones y las respuestas correctas. "),a())}function _i(o,n){if(o&1){let e=v();s(0,"app-jne-session-questions",13),g("changed",function(i){u(e);let r=d();return _(r.changed.emit(i))}),a(),b(1,ui,2,0,"p-message",10)}if(o&2){let e=d(),t=k(0);c("session",t),l(),C(e.invalid()?1:-1)}}var Ae=class o{session=y.required();dirty=y(!1);changed=x();saved=x();discarded=x();mediaTypes=Ge;mediaBlocks=fe(ue);uploading=M(()=>this.mediaBlocks().some(n=>n.uploading()));validBlock=be;invalid=M(()=>{let n=this.session();return n.type==="multimedia"?!n.blocks.every(be):!je(n)});setRequired(n){this.changed.emit(q(f({},this.session()),{required:n}))}addBlock(n){let e=this.session();if(e.type!=="multimedia")return;let t=crypto.randomUUID(),i=()=>{switch(n){case"text":return{id:t,kind:n,html:""};case"video":return{id:t,kind:n,url:""};case"image":return{id:t,kind:n,file:"",alt:""};case"pdf":return{id:t,kind:n,title:"",url:"",file:""};case"link":return{id:t,kind:n,title:"",url:""}}};this.changed.emit(q(f({},e),{blocks:[...e.blocks,i()]}))}setBlock(n){this.updateBlocks(e=>e.map(t=>t.id===n.id?n:t))}duplicateBlock(n){this.updateBlocks(e=>[...e.slice(0,n+1),q(f({},e[n]),{id:crypto.randomUUID()}),...e.slice(n+1)])}removeBlock(n){this.updateBlocks(e=>e.filter(t=>t.id!==n))}moveBlock(n,e){this.updateBlocks(t=>{let i=n+e;if(i<0||i>=t.length)return t;let r=[...t];return[r[n],r[i]]=[r[i],r[n]],r})}updateBlocks(n){let e=this.session();e.type==="multimedia"&&this.changed.emit(q(f({},e),{blocks:n(e.blocks)}))}static \u0275fac=function(e){return new(e||o)};static \u0275cmp=E({type:o,selectors:[["app-jne-session-canvas"]],viewQuery:function(e,t){e&1&&I(t.mediaBlocks,ue,5),e&2&&z()},inputs:{session:[1,"session"],dirty:[1,"dirty"]},outputs:{changed:"changed",saved:"saved",discarded:"discarded"},decls:11,vars:7,consts:[[1,"muted"],[1,"required"],["inputId","session-required",3,"ngModelChange","binary","ngModel"],["for","session-required"],["label","Descartar cambios","variant","outlined",3,"onClick","disabled"],["label","Guardar sesi\xF3n",3,"onClick","disabled"],[1,"blocks"],[3,"block","first","last"],["role","group","aria-label","Agregar bloque",1,"block-toolbar"],["variant","text","size","small",3,"label","icon"],["severity","warn","size","small"],[3,"changed","duplicated","removed","moved","block","first","last"],["variant","text","size","small",3,"onClick","label","icon"],[3,"changed","session"]],template:function(e,t){if(e&1){let i=v();te(0),b(1,si,2,1,"p",0),b(2,mi,10,2)(3,_i,2,2),s(4,"div",1)(5,"p-checkbox",2),g("ngModelChange",function(m){return u(i),_(t.setRequired(m))}),a(),s(6,"label",3),p(7,"Esta sesi\xF3n es obligatoria"),a()(),s(8,"footer")(9,"p-button",4),g("onClick",function(){return u(i),_(t.discarded.emit())}),a(),s(10,"p-button",5),g("onClick",function(){return u(i),_(t.saved.emit())}),a()()}if(e&2){let i=ne(t.session());l(),C(i.description?1:-1),l(),C(i.type==="multimedia"?2:3),l(3),c("binary",!0)("ngModel",i.required),l(4),c("disabled",!t.dirty()),l(),c("disabled",!t.dirty()||t.invalid()||t.uploading())}},dependencies:[V,F,Bt,se,J,le,ue,ce,Le],styles:["[_nghost-%COMP%]{display:grid;gap:.9rem;padding:1rem;min-width:0}.blocks[_ngcontent-%COMP%]{display:grid;gap:.85rem}.muted[_ngcontent-%COMP%]{color:var(--p-text-muted-color);margin:0;overflow-wrap:anywhere}.block-toolbar[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:.25rem;padding:.5rem;background:var(--p-surface-50);border-radius:var(--p-content-border-radius)}.block-toolbar[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{padding-inline:.4rem}.required[_ngcontent-%COMP%], footer[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:.65rem}footer[_ngcontent-%COMP%]{justify-content:space-between}"],changeDetection:0})};var gi=["titleInput"],fi=()=>({width:"min(51rem, calc(100vw - 1.5rem))",maxHeight:"92dvh"}),qi=()=>({"aria-describedby":"session-dialog-description"}),bi=o=>({root:o}),Ci=(o,n)=>n.id;function vi(o,n){o&1&&(s(0,"p-message",8),p(1,"Ingresa un t\xEDtulo de hasta 100 caracteres."),a())}function hi(o,n){o&1&&(s(0,"p-message",8),p(1,"La descripci\xF3n admite hasta 500 caracteres."),a())}function xi(o,n){if(o&1){let e=v();s(0,"button",15),g("blur",function(){u(e);let i=d();return _(i.form.controls.type.markAsTouched())})("click",function(){let i=u(e).$implicit,r=d();return _(r.choose(i.id))})("keydown",function(i){let r=u(e).$index,m=d();return _(m.navigate(i,r))}),h(1,"i",16),s(2,"strong"),p(3),a(),s(4,"small"),p(5),a()()}if(o&2){let e=n.$implicit,t=n.$index,i=d();c("disabled",i.locked),T("aria-checked",i.form.controls.type.value===e.id)("tabindex",i.form.controls.type.value===e.id||!i.form.controls.type.value&&t===0?0:-1),l(),A(e.icon),l(2),w(e.label),l(2),w(e.detail)}}function yi(o,n){if(o&1&&(s(0,"p",14),p(1),a()),o&2){let e=d();l(),w(e.copy.locked)}}function ki(o,n){o&1&&(s(0,"p-message",8),p(1,"Selecciona un tipo de sesi\xF3n."),a())}function wi(o,n){if(o&1){let e=v();s(0,"div",17)(1,"p-button",18),g("onClick",function(){u(e);let i=d();return _(i.close())}),a(),s(2,"button",19),p(3),a()()}if(o&2){let e=d();l(2),c("disabled",e.form.invalid||e.submitting()),l(),R(" ",e.existing()?"Guardar cambios":"Crear sesi\xF3n"," ")}}var Re=class o{existing=y();saved=x();closeRequested=x();dirtyChanged=x();types=He;submitting=B(!1);titleInput=ie("titleInput");fb=S(Tt).nonNullable;form=this.fb.group({title:["",[re.required,re.maxLength(100),re.pattern(/\S/)]],description:["",re.maxLength(500)],type:this.fb.control("",re.required)});copy={subtitle:"Define la informaci\xF3n y el tipo de contenido de esta sesi\xF3n.",description:"Describe qu\xE9 encontrar\xE1 el participante en esta sesi\xF3n.",hint:"Puedes combinar secciones multimedia y preguntas dentro del curso.",locked:"El tipo est\xE1 bloqueado porque la sesi\xF3n ya tiene contenido."};constructor(){this.form.events.pipe(jt()).subscribe(()=>this.dirtyChanged.emit(this.form.dirty))}get locked(){let n=this.existing();return!!n&&Ie(n)}ngOnInit(){let n=this.existing();n&&this.form.setValue({title:n.title,description:n.description??"",type:n.type})}focusTitle(){this.titleInput()?.nativeElement.focus()}choose(n){this.locked||(this.form.controls.type.setValue(n),this.form.controls.type.markAsDirty())}navigate(n,e){if(this.locked)return;let t={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[n.key];if(!t)return;n.preventDefault();let i=(e+t+this.types.length)%this.types.length;this.choose(this.types[i].id),n.currentTarget.parentElement?.querySelectorAll("button")?.item(i).focus()}close(){this.closeRequested.emit(this.form.dirty)}save(){this.form.markAllAsTouched();let{title:n,description:e,type:t}=this.form.getRawValue();this.submitting()||!t||!n.trim()||this.form.invalid||(this.submitting.set(!0),this.saved.emit({title:n.trim(),description:e.trim(),type:t}))}static \u0275fac=function(e){return new(e||o)};static \u0275cmp=E({type:o,selectors:[["app-jne-session-dialog"]],viewQuery:function(e,t){e&1&&I(t.titleInput,gi,5),e&2&&z()},inputs:{existing:[1,"existing"]},outputs:{saved:"saved",closeRequested:"closeRequested",dirtyChanged:"dirtyChanged"},decls:27,vars:29,consts:[["titleInput",""],["footer",""],["closeAriaLabel","Cerrar sesi\xF3n",3,"onShow","visibleChange","header","visible","modal","blockScroll","closable","closeOnEscape","draggable","resizable","dismissableMask","focusOnShow","pt"],["id","session-details",3,"ngSubmit","formGroup"],["id","session-dialog-description",1,"muted"],[1,"field"],["for","session-details-title"],["pInputText","","id","session-details-title","formControlName","title","maxlength","100","aria-required","true"],["severity","error","size","small"],["for","session-details-description"],["pTextarea","","id","session-details-description","formControlName","description","maxlength","500","rows","3",3,"placeholder"],["id","session-type-label"],["role","radiogroup","aria-labelledby","session-type-label","aria-required","true",1,"type-grid"],["pButton","","type","button","role","radio",1,"type-option",3,"disabled"],[1,"muted"],["pButton","","type","button","role","radio",1,"type-option",3,"blur","click","keydown","disabled"],["aria-hidden","true"],[1,"dialog-actions"],["label","Cancelar","variant","text","severity","secondary",3,"onClick"],["pButton","","type","submit","form","session-details",3,"disabled"]],template:function(e,t){if(e&1){let i=v();s(0,"p-dialog",2),g("onShow",function(){return u(i),_(t.focusTitle())})("visibleChange",function(m){return u(i),_(!m&&t.close())}),s(1,"form",3),g("ngSubmit",function(){return u(i),_(t.save())}),s(2,"p",4),p(3),a(),s(4,"div",5)(5,"label",6),p(6,"T\xEDtulo *"),a(),h(7,"input",7,0),b(9,vi,2,0,"p-message",8),a(),s(10,"div",5)(11,"label",9),p(12,"Descripci\xF3n"),a(),h(13,"textarea",10),b(14,hi,2,0,"p-message",8),a(),s(15,"div",5)(16,"span",11),p(17,"Tipo de sesi\xF3n *"),a(),s(18,"div",12),P(19,xi,6,7,"button",13,Ci),a(),b(21,yi,2,1,"p",14),b(22,ki,2,0,"p-message",8),a(),s(23,"p",14),p(24),a()(),N(25,wi,4,2,"ng-template",null,1,Y),a()}e&2&&(Z(H(25,fi)),c("header",t.existing()?"Editar sesi\xF3n":"Agregar sesi\xF3n")("visible",!0)("modal",!0)("blockScroll",!0)("closable",!0)("closeOnEscape",!0)("draggable",!1)("resizable",!1)("dismissableMask",!t.form.dirty)("focusOnShow",!1)("pt",Me(27,bi,H(26,qi))),l(),c("formGroup",t.form),l(2),w(t.copy.subtitle),l(4),T("aria-invalid",t.form.controls.title.touched&&t.form.controls.title.invalid),l(2),C(t.form.controls.title.touched&&t.form.controls.title.invalid?9:-1),l(4),c("placeholder",t.copy.description),T("aria-invalid",t.form.controls.description.touched&&t.form.controls.description.invalid),l(),C(t.form.controls.description.touched&&t.form.controls.description.invalid?14:-1),l(4),T("aria-invalid",t.form.controls.type.touched&&t.form.controls.type.invalid)("aria-disabled",t.locked),l(),O(t.types),l(2),C(t.locked?21:-1),l(),C(t.form.controls.type.touched&&t.form.controls.type.invalid?22:-1),l(2),w(t.copy.hint))},dependencies:[V,Oe,F,De,ae,ce,Pt,St,oe,J,wt,Pe,Mt,Et,Be],styles:["form[_ngcontent-%COMP%]{display:grid;gap:1.25rem}p[_ngcontent-%COMP%]{margin:0}.muted[_ngcontent-%COMP%], small[_ngcontent-%COMP%]{color:var(--p-text-muted-color)}.field[_ngcontent-%COMP%]{display:grid;gap:.5rem;min-width:0}.field[_ngcontent-%COMP%] > label[_ngcontent-%COMP%], .field[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{font-weight:600}.type-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.85rem}.type-option.p-button[_ngcontent-%COMP%]{display:grid;grid-template-rows:auto 1fr auto;justify-items:start;align-items:start;gap:.65rem;min-height:8.75rem;padding:1rem;text-align:start;overflow-wrap:anywhere;color:var(--p-text-color);background:var(--p-surface-0);border:1px solid var(--p-content-border-color)}.type-option[aria-checked=true][_ngcontent-%COMP%], .type-option[_ngcontent-%COMP%]:enabled:hover{color:var(--p-primary-700);background:var(--p-primary-50);border-color:var(--p-primary-700)}.type-option[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--p-primary-700);outline-offset:2px}.type-option[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1.25rem}.dialog-actions[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;width:100%;gap:1rem}@media(max-width:36rem){.type-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.type-option.p-button[_ngcontent-%COMP%]{min-height:auto}}"],changeDetection:0})};var Si=o=>[o],Mi=()=>({width:"min(84rem, calc(100vw - 1rem))",maxHeight:"94dvh"}),Ei=()=>({padding:"0 1rem 1rem"}),Ti=(o,n)=>n.id;function Pi(o,n){o&1&&(s(0,"h2",2),p(1),a()),o&2&&(l(),w(n.title))}function Oi(o,n){if(o&1){let e=v();s(0,"app-jne-session-canvas",7),g("changed",function(i){u(e);let r=d(2);return _(r.draft.set(i))})("saved",function(){u(e);let i=d(2);return _(i.saveCanvas())})("discarded",function(){u(e);let i=d(2);return _(i.discardCanvas())}),a()}if(o&2){let e=n.$implicit,t=d(2);c("session",e)("dirty",t.draft()!==null)}}function Di(o,n){o&1&&P(0,Oi,1,2,"app-jne-session-canvas",6,Ti),o&2&&O(Me(0,Si,n))}function Vi(o,n){if(o&1){let e=v();s(0,"app-jne-session-dialog",8),g("saved",function(i){u(e);let r=d();return _(r.saveSession(i))})("closeRequested",function(i){u(e);let r=d();return _(r.closeSession(i))})("dirtyChanged",function(i){u(e);let r=d();return _(r.dialogDirty(i))}),a()}if(o&2){let e=d();c("existing",e.editingSession())}}function Bi(o,n){if(o&1){let e=v();s(0,"div",11)(1,"span",12),p(2),a(),s(3,"p-button",13),g("onClick",function(){u(e);let i=d(2);return _(i.toggleCertificate())}),a(),s(4,"p-button",14),g("onClick",function(){u(e);let i=d(2);return _(i.closeCertificate())}),a()()}if(o&2){let e=d(2);l(2),w(e.certificateEnabled()?"Certificado habilitado":"Certificado deshabilitado"),l(),c("label",e.certificateEnabled()?"Deshabilitar certificado":"Habilitar certificado")}}function Fi(o,n){if(o&1){let e=v();s(0,"p-dialog",9),g("visibleChange",function(i){u(e);let r=d();return _(!i&&r.closeCertificate())}),h(1,"app-pdf-template-designer",10),N(2,Bi,5,2,"ng-template",null,0,Y),a()}if(o&2){let e=d();Z(H(12,Mi)),c("visible",!0)("modal",!0)("blockScroll",!0)("draggable",!1)("resizable",!1)("contentStyle",H(13,Ei)),l(),c("fields",e.certificateFields)("sample",e.certificateSample())("storageKey",e.certificateKey())("restoreOnOpen",!0)}}var Gt=class o{fitViewport=y(!1);sessions=y.required();certificateEnabled=y.required();certificateActivity=y();sessionsChange=x();certificateChanged=x();certificateDesigner=ie(Ve);certificateFields=Nt;certificateKey=M(()=>{let n=this.certificateActivity();return n?"gestor-certificado:"+n.id:"ui-kit-editor-certificado"});certificateSample=M(()=>{let n=this.certificateActivity();return q(f({},de),{NombreCurso:n?.title??de.NombreCurso,DescripcionCurso:n?.description??de.DescripcionCurso,FechaInicio:n?.startDate||de.FechaInicio,FechaFin:n?.endDate||de.FechaFin})});confirmation=S(Ue);document=S(nt);injector=S(Ce);opener=null;pendingConfirmation;cards=M(()=>this.sessions().map(Ht));selectedId=mt({source:this.sessions,computation:(n,e)=>{if(e?.value===null)return null;let t=e?.value;return t&&n.some(i=>i.id===t)?t:n[0]?.id??null}});selectedSession=M(()=>this.sessions().find(n=>n.id===this.selectedId()));dialog=B(null);editingSession=B(void 0);draft=B(null);canvasSession=M(()=>this.draft()??this.selectedSession());metadataDirty=!1;openSession(n){return U(this,null,function*(){let e=this.sessions().find(i=>i.id===n);if(n&&!e||(!n||n===this.selectedId())&&this.draft()&&!(yield this.confirmDiscard()))return;(!n||n===this.selectedId())&&this.draft.set(null);let t=this.document.activeElement;this.opener=t instanceof HTMLElement?t:null,this.editingSession.set(e),this.metadataDirty=!1,this.dialog.set("session")})}saveSession(n){let e=this.editingSession();if(e){if(e.type!==n.type&&Ie(e))return;let t=e.type===n.type?q(f({},e),{title:n.title,description:n.description}):Je(e.id,e.order,n,e.required);this.emitSessions(this.sessions().map(i=>i.id===e.id?t:i))}else{let t="SES-"+crypto.randomUUID();this.emitSessions([...this.sessions(),Je(t,this.sessions().length+1,n)]),this.selectedId.set(t)}this.closeSessionDialog()}closeSession(n){return U(this,null,function*(){(!n||(yield this.confirmDiscard()))&&this.closeSessionDialog()})}closeSessionDialog(){this.metadataDirty=!1,this.dialog.set(null);let n=this.opener;this.opener=null,j(()=>n?.focus({preventScroll:!0}),{injector:this.injector})}selectSession(n){return U(this,null,function*(){n===this.selectedId()||!(yield this.canLeave())||(this.draft.set(null),this.selectedId.set(n))})}discardCanvas(){return U(this,null,function*(){this.draft()&&(yield this.confirmDiscard())&&this.draft.set(null)})}saveCanvas(){let n=this.draft();!n||(n.type==="multimedia"?!n.blocks.every(be):!je(n))||(this.emitSessions(this.sessions().map(e=>e.id===n.id?q(f({},n),{order:e.order}):e)),this.draft.set(null))}hasUnsavedChanges(){return this.draft()!==null||this.metadataDirty||this.certificateDesigner()?.hasUnsavedChanges()===!0}canLeave(){return this.hasUnsavedChanges()?this.confirmDiscard():!0}confirmDiscard(){return this.pendingConfirmation?this.pendingConfirmation:(this.pendingConfirmation=new Promise(n=>{this.confirmation.confirm({header:"Descartar cambios",message:"Hay cambios sin guardar. \xBFDeseas descartarlos?",icon:"pi pi-exclamation-triangle",acceptButtonProps:{label:"Descartar",severity:"danger"},rejectButtonProps:{label:"Seguir editando",severity:"secondary",outlined:!0},accept:()=>n(!0),reject:()=>n(!1)})}).finally(()=>{this.pendingConfirmation=void 0}),this.pendingConfirmation)}dialogDirty(n){this.metadataDirty=n}emitSessions(n){this.sessionsChange.emit(n.map((e,t)=>e.order===t+1?e:q(f({},e),{order:t+1})))}reorderSession({id:n,direction:e}){let t=[...this.sessions()],i=t.findIndex(m=>m.id===n),r=i+(e==="up"?-1:1);i<0||r<0||r>=t.length||([t[i],t[r]]=[t[r],t[i]],this.emitSessions(t))}confirmDelete(n){let e=this.sessions().find(t=>t.id===n);e&&this.confirmation.confirm({header:"Eliminar sesi\xF3n",message:"\xBFDeseas eliminar \xAB"+e.title+"\xBB?",icon:"pi pi-exclamation-triangle",rejectButtonProps:{label:"Cancelar",severity:"secondary",outlined:!0},acceptButtonProps:{label:"Eliminar",severity:"danger"},accept:()=>this.deleteSession(n)})}deleteSession(n){let e=this.sessions(),t=e.findIndex(r=>r.id===n);if(t<0)return;let i=e.filter(r=>r.id!==n);this.selectedId()===n&&(this.draft.set(null),this.selectedId.set(i[t]?.id??i[t-1]?.id??null)),this.emitSessions(i)}openCertificate(){if(!this.sessions().length)return;let n=this.document.activeElement;this.opener=n instanceof HTMLElement?n:null,this.dialog.set("certificate")}closeCertificate(){return U(this,null,function*(){if(this.certificateDesigner()?.hasUnsavedChanges()&&!(yield this.confirmDiscard()))return;this.dialog.set(null);let n=this.opener;this.opener=null,j(()=>n?.focus({preventScroll:!0}),{injector:this.injector})})}toggleCertificate(){this.sessions().length&&this.certificateChanged.emit(!this.certificateEnabled())}static \u0275fac=function(e){return new(e||o)};static \u0275cmp=E({type:o,selectors:[["app-gestor-contenido-actividad"]],viewQuery:function(e,t){e&1&&I(t.certificateDesigner,Ve,5),e&2&&z()},inputs:{fitViewport:[1,"fitViewport"],sessions:[1,"sessions"],certificateEnabled:[1,"certificateEnabled"],certificateActivity:[1,"certificateActivity"]},outputs:{sessionsChange:"sessionsChange",certificateChanged:"certificateChanged"},features:[Se([Ue])],decls:6,vars:7,consts:[["footer",""],[3,"addSession","selectSession","reorderSession","editSession","deleteSession","configureCertificate","fitViewport","sessions","selectedId"],["sessionHeading",""],["defaultFocus","reject"],[3,"existing"],["header","Configurar certificado",3,"visible","modal","blockScroll","draggable","resizable","style","contentStyle"],[3,"session","dirty"],[3,"changed","saved","discarded","session","dirty"],[3,"saved","closeRequested","dirtyChanged","existing"],["header","Configurar certificado",3,"visibleChange","visible","modal","blockScroll","draggable","resizable","contentStyle"],[3,"fields","sample","storageKey","restoreOnOpen"],[1,"certificate-footer"],["role","status"],["variant","outlined",3,"onClick","label"],["label","Cerrar","variant","text",3,"onClick"]],template:function(e,t){if(e&1&&(s(0,"app-jne-session-workspace",1),g("addSession",function(){return t.openSession()})("selectSession",function(r){return t.selectSession(r)})("reorderSession",function(r){return t.reorderSession(r)})("editSession",function(r){return t.openSession(r)})("deleteSession",function(r){return t.confirmDelete(r)})("configureCertificate",function(){return t.openCertificate()}),b(1,Pi,2,1,"h2",2),b(2,Di,2,2),a(),h(3,"p-confirmDialog",3),b(4,Vi,1,1,"app-jne-session-dialog",4),b(5,Fi,4,14,"p-dialog",5)),e&2){let i,r;c("fitViewport",t.fitViewport())("sessions",t.cards())("selectedId",t.selectedId()),l(),C((i=t.selectedSession())?1:-1,i),l(),C((r=t.canvasSession())?2:-1,r),l(2),C(t.dialog()==="session"?4:-1),l(),C(t.dialog()==="certificate"?5:-1)}},dependencies:[V,F,Qt,De,Ne,Ae,Re,Ve],styles:["h2[sessionHeading][_ngcontent-%COMP%]{margin:0;font-size:1.2rem;font-weight:700;overflow-wrap:anywhere}.session-form[_ngcontent-%COMP%]{display:grid;gap:.5rem}.certificate-footer[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem;width:100%}.certificate-footer[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin-inline-end:auto;color:var(--p-text-muted-color)}"],changeDetection:0})};export{Fe as a,Ut as b,Je as c,Gt as d};
