import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{T as t}from"./vendor-react.Dqadvo43.js";import{l as n,o as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{r as a}from"./mobxreact.esm.DU7OAG4b.js";import{$ as o,B as s,K as c,L as l,O as u,V as ee,X as d}from"./vendor-es-toolkit.Cx1pY10s.js";import{r as f,t as p}from"./collections.DMyCOZwf.js";import"./constants.DcFoqcYx.js";import{t as te}from"./Icon.CXPqG3Ps.js";import{t as m}from"./breakpoint.B4tC4E7T.js";import{n as ne}from"./keyboard.jKaqvvxi.js";import{i as h,n as g,t as _}from"./tree.iMIE__97.js";import{t as v}from"./useTranslation.BGtxQGIs.js";import{t as re}from"./useStores.DXwAR4yJ.js";import{n as y,o as ie,r as b,s as x}from"./styles.cFejLbLY.js";import{t as S}from"./lib.D-LW0i8N.js";import{r as ae}from"./Tooltip.Cokrmf9l.js";import{t as C}from"./Text.Dss-IlXm.js";import{t as w}from"./Flex.Bv3wkDiz.js";import{t as T}from"./InputSearch.B_YZqrPv.js";import{t as E}from"./useComputed.D_SwVepw.js";import{t as oe}from"./useCurrentUser.P9oYdQB3.js";import{t as D}from"./react-window.Dp8X4aYR.js";import{t as O}from"./NudeButton.BHRqp1aY.js";import{n as se,t as ce}from"./CollectionIcon.C1QlurGK.js";var k=class e{static getDescendantProperty(t,n,r=[]){let i,a,o,s,c,l;if(n){if(o=n.indexOf(`.`),o===-1?i=n:(i=n.slice(0,o),a=n.slice(o+1)),s=t[i],s!=null){if(!a&&(typeof s==`string`||typeof s==`number`))r.push(s);else if(Object.prototype.toString.call(s)===`[object Array]`)for(c=0,l=s.length;c<l;c++)e.getDescendantProperty(s[c],a,r);else a&&e.getDescendantProperty(s,a,r)}}else r.push(t);return r}},le=class e{constructor(e=[],t=[],n={}){Array.isArray(t)||(n=t,t=[]),this.haystack=e,this.keys=t,this.options=Object.assign({caseSensitive:!1,sort:!1},n)}search(t=``){if(t===``)return this.haystack;let n=[];for(let r=0;r<this.haystack.length;r++){let i=this.haystack[r];if(this.keys.length===0){let r=e.isMatch(i,t,this.options.caseSensitive);r&&n.push({item:i,score:r})}else for(let r=0;r<this.keys.length;r++){let a=k.getDescendantProperty(i,this.keys[r]),o=!1;for(let r=0;r<a.length;r++){let s=e.isMatch(a[r],t,this.options.caseSensitive);if(s){o=!0,n.push({item:i,score:s});break}}if(o)break}}return this.options.sort&&n.sort((e,t)=>e.score-t.score),n.map(e=>e.item)}static isMatch(t,n,r){t=String(t),n=String(n),r||(t=t.toLocaleLowerCase(),n=n.toLocaleLowerCase());let i=e.nearestIndexesFor(t,n);return i?t===n?1:i.length>1?2+(i[i.length-1]-i[0]):2+i[0]:!1}static nearestIndexesFor(t,n){let r=n.split(``),i=[];return e.indexesOfFirstLetter(t,n).forEach((e,n)=>{let a=e+1;i[n]=[e];for(let e=1;e<r.length;e++){let o=r[e];if(a=t.indexOf(o,a),a===-1){i[n]=!1;break}i[n].push(a),a++}}),i=i.filter(e=>e!==!1),i.length?i.sort((e,t)=>e.length===1?e[0]-t[0]:(e=e[e.length-1]-e[0],t=t[t.length-1]-t[0],e-t))[0]:!1}static indexesOfFirstLetter(e,t){let n=t[0];return e.split(``).map((e,t)=>e===n&&t).filter(e=>e!==!1)}},A=S(),j=e(n()),M=t();function N({onClick:e,expanded:t,...n}){let{t:r}=v();return(0,M.jsx)(P,{size:20,onClick:e,"aria-label":r(t?`Collapse`:`Expand`),"aria-expanded":t,...n,children:(0,M.jsx)(F,{$expanded:t,size:20})})}var P=i(O)`
  position: absolute;
  inset-inline-start: -24px;
  flex-shrink: 0;
  color: ${x(`textSecondary`)};
  margin: 2px;
  ${b(4)}

  &:${ie} {
    color: ${x(`text`)};
    background: ${x(`sidebarControlHoverBackground`)};
  }
`,F=i(A.CollapsedIcon)`
  transition:
    opacity 100ms ease,
    transform 100ms ease,
    fill 50ms !important;

  [aria-expanded="false"] & {
    transform: rotate(-90deg);
  }

  [dir="rtl"] [aria-expanded="false"] & {
    transform: rotate(90deg);
  }
`,I=i(N)``;function L({selected:e,active:t,style:n,expanded:r,icon:i,title:a,depth:o,hasChildren:s,onDisclosureClick:c,onPointerMove:l,onClick:u,onDoubleClick:ee,ref:d}){let{t:f}=v(),p=(o+2)*24;return(0,M.jsxs)(H,{ref:d,selected:e,active:t,onClick:u,onDoubleClick:ee,style:n,onPointerMove:l,role:`option`,"aria-selected":e,children:[(0,M.jsx)(V,{width:p,children:s&&(0,M.jsx)(B,{expanded:r,onClick:c,tabIndex:-1})}),i,(0,M.jsx)(z,{children:a||f(`Untitled`)}),e&&(0,M.jsx)(R,{"aria-hidden":!0})]})}var R=i(A.CheckmarkIcon)`
  margin-left: auto;
`,z=i(C)`
  ${y()}
  margin: 0 4px 0 4px;
  color: inherit;
`,B=i(I)`
  position: relative;
  left: auto;
  margin: 2px 0;

  &&[aria-expanded="true"]:not(:hover) {
    background: none;
  }
`,V=i(w)`
  flex-direction: row-reverse;
  flex-shrink: 0;
  width: ${e=>e.width}px;
`,H=i.span`
  display: flex;
  user-select: none;
  overflow: hidden;
  font-size: 16px;
  width: ${e=>e.style.width};
  color: ${x(`text`)};
  cursor: var(--pointer);
  padding: 12px;
  border-radius: 6px;
  background: ${e=>!e.selected&&e.active&&e.theme.listItemHoverBackground};

  svg {
    flex-shrink: 0;
  }

  &:focus {
    outline: none;
  }

  ${e=>e.selected&&`
      background: ${e.theme.accent};
      color: ${e.theme.white};

      svg {
        color: ${e.theme.white};
        fill: ${e.theme.white};
      }
    `}

  ${m(`tablet`)`
    padding: 4px;
    font-size: 15px;
  `}
`,ue=a(L);function U({selected:e,active:t,style:n,icon:r,title:i,path:a,onPointerMove:o,onClick:s,onDoubleClick:c}){let{t:l}=v();return(0,M.jsxs)(H,{selected:e,active:t,onClick:s,onDoubleClick:c,style:n,onPointerMove:o,role:`option`,"aria-selected":e,children:[r,(0,M.jsxs)(w,{children:[(0,M.jsx)(W,{children:i||l(`Untitled`)}),(0,M.jsx)(G,{$selected:e,size:`xsmall`,children:a})]}),e&&(0,M.jsx)(R,{"aria-hidden":!0})]})}var W=i(C)`
  flex-shrink: 0;
  white-space: nowrap;
  margin: 0 4px 0 4px;
  color: inherit;
`,G=i(C)`
  ${y()}
  padding-top: 2px;
  margin: 0 4px 0 8px;
  color: ${e=>e.$selected?e.theme.white50:e.theme.textTertiary};
`,de=a(U),K=6,q=24,J=e=>g(e).filter(e=>e.children.length>0).map(e=>e.id),fe=(e,{data:t})=>t[e].id;function pe({onSubmit:e,onSelect:t,items:n,defaultValue:i,showDocuments:f,renderIcon:p}){let m=ae(),{collections:y,documents:ie}=re(),{t:b}=v(),x=r(),S=oe(),[w,T]=j.useState(),E=j.useDeferredValue(w),[D,O]=j.useState(()=>i&&s(n.map(h)).find(e=>e.id===i)||null),[k,N]=j.useState(0),[P,F]=j.useState(()=>{if(i){let e=s(n.map(h)).find(e=>e.id===i);if(e)return _(e).map(e=>e.id)}return[]}),[I,L]=j.useState([]),[R,z]=j.useState([]),B=j.useRef(null),V=j.useRef(null),H=j.useMemo(()=>new le(s(n.map(h)),[`title`],{caseSensitive:!1}),[n]);j.useEffect(()=>{w&&(O(null),F([]),L([])),N(0)},[w]),j.useEffect(()=>{z(e=>ee(c(Array(n.length),0),(t,n)=>e[n]||j.createRef()))},[n.length]);function U(){function e(t){return P.includes(t.id)?[t,...g(t,1).flatMap(e)]:[t]}return E?H.search(E):n.flatMap(e)}let W=U();j.useEffect(()=>{t(D)},[D,t]),j.useEffect(()=>{if(i&&D&&V){let e=W.findIndex(e=>e.id===D.id);e>0&&setTimeout(()=>V.current?.scrollToRow({index:e,align:`center`}),50)}},[i]);let G=W.reduce((e,t)=>t.depth?Math.min(e,t.depth):e,1/0),pe=(G===1/0?0:G)+ +!f,Y=j.useCallback(e=>{V.current?.scrollToRow({index:e,align:`smart`})},[]),ye=e=>{T(e.target.value)},X=e=>l(P,W[e].id),Z=e=>{let t=g(W[e]).map(e=>e.id),n=_(W[e]).map(e=>e.id);F(d(P,[...t,W[e].id])),L(d(I,[...n,...t,W[e].id]))},be=(e,t=!1)=>{t?(F(u(P,[W[e].id,...J(W[e])])),L(u(I,[W[e].id]))):F(o(P,W[e].id))};j.useEffect(()=>{if(!I.length)return;let e=s(n.map(h)).filter(e=>I.includes(e.id)).flatMap(J);F(t=>{let n=d(e,t);return n.length?o(t,n):t})},[n,I]),j.useEffect(()=>{y.orderedData.filter(e=>P.includes(e.id)||w).forEach(e=>{e.fetchDocuments()})},[y,P,w]);let Q=e=>D?D.id===W[e].id:!1,xe=e=>W[e].children.length>0||f!==!1&&W[e].type===`collection`,$=(e,t=!1)=>{xe(e)&&(X(e)?Z(e):be(e,t))},Se=e=>{Q(e)?O(null):O(W[e])},Ce=t=>{let n=W[t];O(n),e(n)},we=a(({index:e,data:t,style:n})=>{let r=t[e],i=r.type===`collection`,a,o,s,c,l;if(i){let t=y.get(r.collectionId);a=t?(0,M.jsx)(ce,{collection:t,expanded:X(e)}):r.collectionId===`personal`?(0,M.jsx)(se,{owner:S}):void 0,o=r.title}else{let e=ie.get(r.id);s=e?.icon??r.icon??r.emoji,c=e?.color??r.color,o=e?.title??r.title,a=s?(0,M.jsx)(te,{value:s,initial:r.title,color:c}):e?.isStarred?(0,M.jsx)(A.StarredIcon,{color:x.yellow}):(0,M.jsx)(A.DocumentIcon,{color:x.textSecondary}),l=_(r).map(e=>e.title).join(` / `)}return a=p?.(r)??a,E?(0,M.jsx)(de,{selected:Q(e),active:k===e,style:{...n,top:K,left:q,width:`calc(100% - 48px)`},onPointerMove:()=>N(e),onClick:()=>O(W[e]),onDoubleClick:()=>Ce(e),icon:a,title:o,path:l}):(0,M.jsx)(ue,{style:{...n,top:K,left:q,width:`calc(100% - 48px)`},onPointerMove:()=>N(e),onClick:()=>O(W[e]),onDoubleClick:()=>Ce(e),onDisclosureClick:t=>{t.stopPropagation(),$(e,t.altKey)},selected:Q(e),active:k===e,expanded:X(e),icon:a,title:o,depth:(r.depth??0)-pe,hasChildren:xe(e),ref:R[e]})}),Te=()=>{B.current?.focus()},Ee=()=>Math.min(k+1,W.length-1),De=()=>Math.max(k-1,0);return(0,M.jsxs)(me,{tabIndex:-1,onKeyDown:t=>{switch(t.key){case`ArrowDown`:t.preventDefault(),t.stopPropagation(),N(Ee()),Y(Ee());break;case`ArrowUp`:t.preventDefault(),t.stopPropagation(),k===0?Te():(N(De()),Y(De()));break;case`ArrowLeft`:!E&&X(k)&&$(k);break;case`ArrowRight`:E||($(k),setTimeout(()=>Y(k),0));break;case`Enter`:ne(t)?e(D):Se(k)}},children:[(0,M.jsx)(ge,{ref:B,onChange:ye,placeholder:f?`${b(`Search collections & documents`)}…`:`${b(`Search collections`)}…`,autoFocus:!0}),(0,M.jsx)(ve,{children:W.length?(0,M.jsx)(_e,{role:`listbox`,listRef:V,rowCount:W.length,rowHeight:m?48:32,rowComponent:we,rowProps:{data:W},rowKey:fe}):(0,M.jsx)(he,{children:(0,M.jsxs)(C,{as:`p`,type:`secondary`,children:[b(`No results found`),`.`]})})})]})}var me=i.div``,he=i(w)`
  height: 100%;
  align-items: center;
  justify-content: center;
`,ge=i(T).attrs({round:!0})`
  margin-bottom: 4px;
  padding-left: 24px;
  padding-right: 24px;
`,_e=i(D)`
  padding-bottom: ${12}px;
`,ve=i.div`
  height: 65vh;

  ${m(`tablet`)`
    height: 40vh;
  `}
`,Y=a(pe);function ye(){let{collections:e}=re();return E(()=>e.orderedData.map(X),[e])}function X(e){let t={id:e.id,title:e.displayName,url:e.path,type:f.Collection,collectionId:e.id,depth:1,parent:null,children:[]};return t.children=Z(e.documents??[],e.sort,t),t}function Z(e,t,n){return e.length?p(e,t,!1).map(e=>{let r={...e,type:e.type??f.Document,collectionId:n.collectionId,depth:(n.depth??0)+1,parent:n,children:[]};return r.children=Z(e.children??[],t,r),r}):[]}export{Y as n,I as r,ye as t};