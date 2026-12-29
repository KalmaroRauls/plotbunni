import{p as W}from"./index-CCSaYCxi.js";import{t as v}from"./popover-DZRgkVf8.js";var U={exports:{}},j="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED",I=j,G=I;function P(){}function F(){}F.resetWarningCache=P;var V=function(){function e(a,u,m,y,d,p){if(p!==G){var f=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw f.name="Invariant Violation",f}}e.isRequired=e;function i(){return e}var o={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:i,element:e,elementType:e,instanceOf:i,node:e,objectOf:i,oneOf:i,oneOfType:i,shape:i,exact:i,checkPropTypes:F,resetWarningCache:P};return o.PropTypes=o,o};U.exports=V();var M=U.exports;const H=W(M),B=100,J=async({strategy:e,baseData:i,targetData:o,aiProfile:a,systemPromptText:u,userQueryText:m})=>{const{actOrder:y,acts:d,chapters:p,scenes:f,concepts:h,novelDetails:n,currentGeneratedContents:t}=i,{targetChapterId:x,targetSceneId:S,currentSceneText:c}=o,l={...f||{}};if(t&&t.forEach((r,s)=>{l[s]?l[s]={...l[s],content:r}:l[s]={id:s,content:r,name:`Scene ${s}`}}),!a||!a.contextLength||!a.maxOutputTokens)return{contextString:"",estimatedTokens:0,level:0,error:"AI profile not fully configured (missing contextLength or maxOutputTokens)."};const E=v(u)+v(m),T=a.contextLength-a.maxOutputTokens-E-B;if(T<=0)return{contextString:"",estimatedTokens:0,level:0,error:`Not enough token space for novel context. Available: ${T}`};try{let r="";e==="novelOutline"?r=Y(y,d,p,l,h,x,S,n):e==="sceneText"&&(r=q(y,d,p,l,h,n,x,S,c));let s=v(r);if(s<=T)return{contextString:r,estimatedTokens:s,level:1};for(console.log(`L1 context too large (${s} > ${T}). Truncating...`);s>T&&r.length>0;){const g=Math.max(100,Math.floor(r.length*.1));r=r.substring(g),s=v(r)}if(s<=T)return console.log(`L1 context after truncation: ${s} tokens.`),{contextString:r,estimatedTokens:s,level:1}}catch(r){return console.error("Error in Level 1 context generation:",r),{contextString:"",estimatedTokens:0,level:-1,error:`Error during context generation: ${r.message}`}}return{contextString:"Context too large, even after truncation.",estimatedTokens:v("Context too large, even after truncation."),level:-1,error:"Context generation failed to fit within token limits after truncation."}};function w(e){if(!e)return"";const i=[{key:"synopsis",label:"Synopsis"},{key:"genre",label:"Genre"},{key:"pointOfView",label:"Point of View"},{key:"timePeriod",label:"Time Period"},{key:"targetAudience",label:"Target Audience"},{key:"themes",label:"Themes"},{key:"tone",label:"Tone"}];let o="";return i.forEach(a=>{const u=e[a.key];u&&String(u).trim()!==""&&(o===""&&(o=`NOVEL DETAILS:
`),o+=`${a.label}: ${String(u).trim().replace(/\n/g,`
  `)}
`)}),o!==""&&(o+=`
---

`),o}function Y(e,i,o,a,u,m,y,d){let p=w(d);p+=`FULL NOVEL OUTLINE AND CONCEPTS:
`;const f=D(u,!1,a,m,y,i,o);return f.trim()!==""?p+=f+`

`:p.startsWith("NOVEL DETAILS:")&&(p+=`
`),p+=_(e,i,o,a,m,y,!0,!1,!1,!1,!1),p.trim()}function q(e,i,o,a,u,m,y,d,p){let f=`CONTEXT FOR SCENE WRITING:
`;f+=w(m),f+=`RELEVANT OUTLINE AND PRECEDING SCENES:
`,f+=_(e,i,o,a,y,d,!0,!0,!1,!1,!1);const h=D(u,!1,a,y,d,i,o);h.trim()!==""&&(f+=`

---

`,f+=h,f+=`
---
`);const n=o[y],t=a[d];return t&&t.synopsis?f+=`

CURRENT SCENE TO WRITE (${t.name||"Unnamed Scene"}):
Synopsis: ${t.synopsis}
`:!d&&n&&(f+=`

CURRENT SCENE TO WRITE (New scene in chapter: ${n.name||"Unnamed Chapter"}):
`),f.trim()}function D(e,i=!1,o=null,a=null,u=null,m=null,y=null){let d=new Set;if(o&&a&&y&&m){const h=y[a];h&&h.sceneOrder&&h.sceneOrder.forEach(n=>{const t=o[n];let x=!0;if(u){const S=h.sceneOrder.indexOf(u),c=h.sceneOrder.indexOf(n);S!==-1&&c>S&&(x=!1)}if(x&&t){let S=new Set;if(t.autoUpdateContext===!0&&e&&e.length>0){const c=new Set;e.forEach(l=>{const E=[];l.name&&l.name.trim()!==""&&E.push(l.name.trim()),l.aliases&&l.aliases.length>0&&l.aliases.forEach(r=>{r&&r.trim()!==""&&E.push(r.trim())});let T=!1;for(const r of E){const s=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),g=new RegExp(`\\b${s}\\b`,"i");if(t.synopsis&&g.test(t.synopsis)||t.content&&g.test(t.content)){T=!0;break}}T&&c.add(l.id)}),t.context=Array.from(new Set([...t.context||[],...c]))}t.context&&t.context.length>0&&t.context.forEach(c=>S.add(c)),S.forEach(c=>d.add(c))}})}else e&&e.forEach(h=>d.add(h.id));let p="",f=0;if(e&&e.length>0&&d.size>0){const h=e.filter(n=>d.has(n.id)).sort((n,t)=>{const x=typeof n.priority=="number"&&!isNaN(n.priority)?n.priority:1/0,S=typeof t.priority=="number"&&!isNaN(t.priority)?t.priority:1/0;return x-S});h.length>0&&(p=`CONCEPTS:
`,h.forEach(n=>{if(f++,p+=`  Name: ${n.name||"Unnamed Concept"}
`,n.aliases&&n.aliases.length>0&&(p+=`    Aliases: ${n.aliases.join(", ")}
`),n.description){const t=i?n.description.substring(0,100)+(n.description.length>100?"...":""):n.description;p+=`    Description: ${t.replace(/\n/g,`
      `)}
`}p+=`
`}))}return f===0?"":p}function _(e,i,o,a,u,m,y=!0,d=!1,p=!1,f=!1,h=!1){var x,S;let n="";if(d&&m&&u&&o&&i&&a&&e){let c="";const l=[],E={},T={};e.forEach(N=>{const O=i[N];O&&O.chapterOrder&&O.chapterOrder.forEach(b=>{const C=o[b];C&&C.sceneOrder&&C.sceneOrder.forEach(k=>{l.push(k),E[k]=b,T[k]=N})})});const r=l.indexOf(m);if(r===-1&&console.warn(`Target scene ${m} not found in ordered list of scenes.`),r>0){c=`PRECEDING SCENES (FULL TEXT AND SYNOPSIS):
`;let N=0;for(let O=0;O<r;O++){const b=l[O],C=a[b];if(C){const k=E[b],A=T[b],L=k?o[k]:null,R=A?i[A]:null;R&&(c+=`Act: ${R.name||"Unnamed Act"}
`),L&&(c+=`  Chapter: ${L.name||"Unnamed Chapter"}
`),c+=`    Scene: ${C.name||"Unnamed Scene"}
`,C.synopsis?c+=`      Synopsis: ${C.synopsis.replace(/\n/g,`
        `)}
`:c+=`      Synopsis: (No synopsis for this scene)
`,(x=C.content)!=null&&x.trim()?c+=`      --- Start Scene Text ---
${C.content.replace(/\n/g,`
        `)}
      --- End Scene Text ---
`:c+=`      (No content for this scene)
`,c+=`
`,N++}}N>0&&(n+=c+`---

`)}const s=o[u],g=Object.values(i).find(N=>{var O;return(O=N.chapterOrder)==null?void 0:O.includes(u)});n+=`TARGET SCENE LOCATION:
`,g&&(n+=`Act: ${g.name||"Unnamed Act"}
`),s&&(n+=`  Chapter: ${s.name||"Unnamed Chapter"}
`);const $=a[m];return $?n+=`    Scene: ${$.name||"Unnamed Scene"} (This is the scene to write - its synopsis is part of the main query)
`:n+=`    Scene: (Target scene details not found - this is the scene to write)
`,n.trim()}let t=!1;for(const c of e){if(t)break;const l=i[c];if(l){if(n+=`Act: ${l.name||"Unnamed Act"}
`,l.chapterOrder)for(const E of l.chapterOrder){if(t&&E!==u)continue;const T=o[E];if(T){if(n+=`  Chapter: ${T.name||"Unnamed Chapter"}
`,T.sceneOrder)for(const r of T.sceneOrder){const s=a[r];if(s&&(n+=`    Scene: ${s.name||"Unnamed Scene"}
`,y&&s.synopsis&&(n+=`      Synopsis: ${s.synopsis.replace(/\n/g,`
        `)}
`),m&&r===m)){t=!0;break}}if(t&&E===u&&m)break}}if(t&&((S=i[c])!=null&&S.chapterOrder.includes(u))&&m)break}}return n.trim()}export{H as P,J as g};
