import{u as d,c as p,j as e}from"./index-CCSaYCxi.js";import{L as i}from"./label-C9sW3u0T.js";import{c as l,B as o}from"./popover-DZRgkVf8.js";import{S as h,a as x,b as f,c as _,d as u}from"./select-DqyCdGig.js";/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=l("AArrowDown",[["path",{d:"M3.5 13h6",key:"p1my2r"}],["path",{d:"m2 16 4.5-9 4.5 9",key:"ndf0b3"}],["path",{d:"M18 7v9",key:"pknjwm"}],["path",{d:"m14 12 4 4 4-4",key:"buelq4"}]]);/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=l("AArrowUp",[["path",{d:"M3.5 13h6",key:"p1my2r"}],["path",{d:"m2 16 4.5-9 4.5 9",key:"ndf0b3"}],["path",{d:"M18 16V7",key:"ty0viw"}],["path",{d:"m14 11 4-4 4 4",key:"1pu57t"}]]),k=()=>{const{t}=d(),{fontFamily:r,fontSize:s,setFontFamily:c,setFontSize:n,AVAILABLE_FONTS:m}=p();return e.jsxs("div",{className:"space-y-4 p-4",children:[e.jsxs("div",{children:[e.jsx(i,{htmlFor:"fontFamilySelectPopover",className:"text-sm font-medium",children:t("font_settings_label_family")}),e.jsxs(h,{value:r,onValueChange:c,children:[e.jsx(x,{id:"fontFamilySelectPopover",className:"mt-1",children:e.jsx(f,{placeholder:t("font_settings_placeholder_select_font")})}),e.jsx(_,{children:m.map(a=>e.jsx(u,{value:a.id,children:a.name},a.id))})]})]}),e.jsxs("div",{children:[e.jsx(i,{htmlFor:"fontSizeControlsPopover",className:"text-sm font-medium",children:t("font_settings_label_base_size_px")}),e.jsxs("div",{id:"fontSizeControlsPopover",className:"flex items-center gap-2 mt-1",children:[e.jsx(o,{variant:"outline",size:"icon",onClick:()=>n(Math.max(8,s-1)),disabled:s<=8,title:t("font_settings_tooltip_decrease_size"),children:e.jsx(j,{className:"h-5 w-5"})}),e.jsxs("span",{className:"text-sm w-10 text-center tabular-nums",children:[s,"px"]}),e.jsx(o,{variant:"outline",size:"icon",onClick:()=>n(Math.min(72,s+1)),disabled:s>=72,title:t("font_settings_tooltip_increase_size"),children:e.jsx(y,{className:"h-5 w-5"})})]})]})]})};export{k as default};
