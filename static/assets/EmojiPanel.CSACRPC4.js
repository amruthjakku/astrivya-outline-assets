import{i as e,n as t}from"./rolldown-runtime.9C0vUP4u.js";import{$ as n,et as r,nt as i,s as a}from"./vendor-es-toolkit.Cx1pY10s.js";import{t as o}from"./lib.D-LW0i8N.js";import{l as s,r as c}from"./vendor-styled.BwgTP6aH.js";import{t as l}from"./useTranslation.BGtxQGIs.js";import{n as u}from"./breakpoint.B4tC4E7T.js";import{h as d,i as f,m as p,p as m,t as h}from"./CustomEmoji.D1t5IEP4.js";import{c as g,l as _,n as v,r as y,s as b,t as x,u as S}from"./Emoji.D_5LbZOu.js";import{t as C}from"./Flex.Bv3wkDiz.js";import{t as w}from"./EmojiCreateDialog.CzDzLops.js";import{t as T}from"./Text.Dss-IlXm.js";import{r as E}from"./Tooltip.Cokrmf9l.js";import{t as D}from"./react-window.Dp8X4aYR.js";import{T as O}from"./vendor-react.Dqadvo43.js";import{o as k,s as A}from"./styles.cFejLbLY.js";import{t as j}from"./NudeButton.BHRqp1aY.js";import{i as M,r as N,t as P}from"./Popover.Bbfl2oyG.js";import{t as F}from"./InputSearch.B_YZqrPv.js";import{t as I}from"./HStack.DE7_MFnG.js";import{t as L}from"./useIconState.jnTTrnq0.js";import{t as ee}from"./useStores.DXwAR4yJ.js";import{t as te}from"./useComputed.D_SwVepw.js";import{t as ne}from"./useCurrentTeam.BM_k9PWe.js";import{t as re}from"./usePolicy.DQ9nYoUS.js";var R=o(),z=e(s()),B=O();function V({width:e,height:t,data:n,columns:r,itemWidth:i,onOverflowChange:a,ref:o}){let s=z.useRef(0),c=Math.max(0,n.length*i-t),l=z.useCallback(()=>{a?.(s.current<c-1)},[a,c]);z.useEffect(l,[l]);let u=z.useCallback(e=>{s.current=e.currentTarget.scrollTop,l()},[l]),d=z.useMemo(()=>({width:e,height:t}),[e,t]),f=z.useMemo(()=>({data:n,columns:r}),[n,r]);return(0,B.jsx)(ae,{listRef:o,style:d,rowCount:n.length,rowHeight:i,rowComponent:ie,rowProps:f,onScroll:u})}var ie=({index:e,style:t,ariaAttributes:n,data:r,columns:i})=>(0,B.jsx)(oe,{style:t,columns:i,...n,children:r[e]}),ae=c(D)`
  overflow-x: hidden !important;
`,oe=c.div`
  display: grid;
  grid-template-columns: ${({columns:e})=>`repeat(${e}, 1fr)`};
  align-content: center;
  padding: 0 12px;
`,H=c(j)`
  width: 32px;
  height: 32px;
  padding: 4px;

  &: ${k} {
    background: ${A(`listItemHoverBackground`)};
  }

  &[aria-current="true"] {
    background: ${A(`listItemHoverBackground`)};
    box-shadow: inset 0 0 0 1px ${A(`inputBorderFocused`)};
  }

  @media (max-width: ${u.tablet-1}px) {
    width: 40px;
    height: 40px;
  }
`,se=32,U=40,W=24,G=32;function K({width:e,height:t,data:n,selected:a,empty:o,onIconSelect:s,onIconActive:c,onOverflowChange:l,ref:u}){let p=E(),m=p?U:se,g=p?G:W,_=Math.max(1,Math.floor((e-24)/m)),[v,b]=z.useState(),S=e=>e.icons.some(e=>q(e)===a),C=a?(n.find(e=>v?.value===a&&e.category===v.category&&S(e))??n.find(S))?.category:void 0,w=r(n.flatMap(e=>{let t=(0,B.jsx)(ce,{type:`tertiary`,size:`xsmall`,weight:`bold`,children:y[e.category]},e.category);if(e.icons.length===0)return e.category===`Search`?[[t],[o]]:[];let n=e.icons.map(t=>{let n=()=>c?.(t),r=(t,n)=>{b({category:e.category,value:n}),s({id:t,value:n})},i=e.category===C&&q(t)===a;return t.type===d.SVG?(0,B.jsx)(H,{onClick:()=>r(t.name,t.name),"aria-current":i?`true`:void 0,onMouseEnter:n,onFocus:n,style:{"--delay":`${t.delay}ms`},children:(0,B.jsx)(le,{as:f.getComponent(t.name),color:t.color,size:g,children:t.initial})},t.name):(0,B.jsx)(H,{onClick:()=>r(t.id,t.value),"aria-current":i?`true`:void 0,onMouseEnter:n,onFocus:n,children:(0,B.jsx)(x,{width:g,height:g,size:p?g:void 0,children:t.type===d.Custom?(0,B.jsx)(h,{value:t.value,title:t.name}):t.value})},t.id)}),r=i(n,_);return[[t],...r]}));return(0,B.jsx)(V,{ref:u,width:e,height:t,data:w,columns:_,itemWidth:m,onOverflowChange:l})}var q=e=>e.type===d.SVG?e.name:e.value,ce=c(T)`
  grid-column: 1 / -1;
  padding-left: 6px;
`,le=c.svg`
  transition:
    color 150ms ease-in-out,
    fill 150ms ease-in-out;
  transition-delay: var(--delay);
`,J=28,Y=({icon:e,showFade:t})=>(0,B.jsx)(fe,{align:`center`,gap:12,$showFade:t,children:e&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(me,{justify:`center`,align:`center`,children:e.type===d.SVG?(0,B.jsx)(ge,{as:f.getComponent(e.name),color:e.color,size:J,children:e.initial}):(0,B.jsx)(x,{size:J,children:e.type===d.Custom?(0,B.jsx)(h,{value:e.value,title:e.name}):e.value})}),(0,B.jsxs)(he,{column:!0,children:[(0,B.jsx)(pe,{weight:`bold`,ellipsis:!0,children:ue(e)}),(0,B.jsxs)(T,{type:`tertiary`,size:`xsmall`,monospace:!0,ellipsis:!0,children:[`:`,de(e),`:`]})]})]})}),ue=e=>e.type===d.SVG?a(e.name):a(e.name??``),de=e=>e.type===d.SVG?e.name:e.type===d.Custom?e.name??e.value:e.id,fe=c(C)`
  position: relative;
  flex-shrink: 0;
  height: ${56}px;
  padding: 0 16px;
  background: ${A(`menuBackground`)};

  // Offsets the bottom padding of the containing popover.
  margin-bottom: -6px;

  // Fades out the last row of the grid while there's more to scroll.
  &:before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 100%;
    height: 24px;
    pointer-events: none;
    opacity: ${({$showFade:e})=>+!!e};
    transition: opacity 150ms ease-in-out;
    background: linear-gradient(to bottom, transparent, ${A(`menuBackground`)});
  }
`,pe=c(T)`
  font-size: 15px;
`,me=c(C)`
  width: ${J}px;
  height: ${J}px;
  flex-shrink: 0;
`,he=c(C)`
  min-width: 0;
`,ge=c.svg`
  flex-shrink: 0;
`,X=c(j)`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  color: ${A(`textSecondary`)};
  border: 1px solid ${A(`inputBorder`)};
  padding: 4px;

  &: ${k} {
    border: 1px solid ${A(`inputBorderFocused`)};
  }
`,_e=({skinTone:e,onChange:t})=>{let{t:n}=l(),[r,i]=(0,z.useState)(!1),a=(0,z.useMemo)(()=>b({id:`hand`}),[]),o=(0,z.useCallback)(e=>{i(!1),t(e)},[t]),s=(0,z.useMemo)(()=>Object.values(p).map(e=>{let t=a[e];return t?(0,B.jsx)(H,{onClick:()=>o(e),children:(0,B.jsx)(x,{width:24,height:24,children:t.value})},t.value):null}).filter(Boolean),[a,o]);return(0,B.jsxs)(P,{open:r,onOpenChange:i,children:[(0,B.jsx)(M,{children:(0,B.jsx)(X,{"aria-label":n(`Choose default skin tone`),children:a[e]?.value})}),(0,B.jsx)(N,{side:`bottom`,align:`end`,"aria-label":n(`Choose default skin tone`),width:208,scrollable:!1,shrink:!0,children:(0,B.jsx)(ve,{children:s})})]})},ve=c(C)`
  padding: 0 8px;
`,ye=c(I)`
  height: 48px;
  padding: 6px 12px 0px;
`,Z=c(F)`
  flex-grow: 1;
  min-width: 0;
`,be=t({default:()=>Q}),xe=410,Q=({panelWidth:e,icon:t,query:n,panelActive:r,onEmojiChange:i,onQueryChange:a,height:o=xe})=>{let{t:s}=l(),{emojis:c,dialogs:u}=ee(),f=ne(),p=re(f),m=z.useRef(null),h=z.useRef(null),g=te(()=>c.orderedData.map($),[c.orderedData]),{emojiSkinTone:_,setEmojiSkinTone:v,incrementIconCount:y,frequentIcons:b}=L(d.Emoji),{incrementIconCount:x,frequentIcons:S}=L(d.Custom),[T,E]=z.useState([]),D=z.useCallback(e=>{a(e.target.value)},[a]),O=z.useCallback(e=>{v(e)},[v]),k=z.useCallback(()=>{u.openModal({title:s(`Upload emoji`),content:(0,B.jsx)(w,{onSubmit:u.closeAllModals})})},[u,s]),A=z.useCallback(({id:e,value:t})=>{i(t),g.some(t=>t.id===e)||T.some(t=>t.id===e)?x(e):y(e)},[i,y,x,g,T]);z.useEffect(()=>{Promise.all(S.map(e=>c.fetch(e).catch(()=>void 0))).then(e=>{E(e.flatMap(e=>e?[$(e)]:[]))})},[c,S]);let[j,M]=z.useState(),[N,P]=z.useState(!1),F=z.useCallback(e=>{e.type!==d.SVG&&M(e)},[]),I=z.useDeferredValue(n);z.useEffect(()=>{M(void 0)},[I,_]);let V=I===``?we({skinTone:_,freqEmojis:b,customEmojis:g,freqCustomEmojis:T}):Ce({query:I,skinTone:_,customEmojis:g});return z.useLayoutEffect(()=>{r&&(h.current?.element?.scroll({top:0}),requestAnimationFrame(()=>m.current?.focus()))},[r]),(0,B.jsxs)(C,{column:!0,children:[(0,B.jsxs)(ye,{children:[(0,B.jsx)(Z,{ref:m,value:n,placeholder:`${s(`Search emoji`)}…`,onChange:D}),(0,B.jsx)(_e,{skinTone:_,onChange:O}),p.createEmoji&&(0,B.jsx)(X,{onClick:k,"aria-label":s(`Upload emoji`),children:(0,B.jsx)(R.PlusIcon,{})})]}),(0,B.jsx)(K,{ref:h,width:e,height:o-48-56,data:V,selected:t,onIconSelect:A,onIconActive:F,onOverflowChange:P,empty:p.createEmoji?(0,B.jsx)(H,{onClick:k,"aria-label":s(`Upload emoji`),children:(0,B.jsx)(R.PlusIcon,{})}):void 0}),(0,B.jsx)(Y,{icon:j??Se(V),showFade:N})]})},Se=e=>{let t=e.find(e=>e.icons.length)?.icons[0];return t&&t.type!==d.SVG?t:void 0},Ce=({query:e,skinTone:t,customEmojis:n})=>{let r=S({query:e,skinTone:t}),i=[...n.filter(t=>t.name?.toLowerCase().includes(e.toLowerCase())),...r.map(e=>({type:d.Emoji,id:e.id,value:e.value,name:e.name}))];return[{category:v.Search,icons:i}]},we=({skinTone:e,freqEmojis:t,customEmojis:r,freqCustomEmojis:i})=>{let a=_({skinTone:e}),o=()=>{let n=[...g({ids:t,skinTone:e}).map(e=>({type:d.Emoji,id:e.id,value:e.value,name:e.name})),...i];return{category:v.Frequent,icons:n}},s=e=>({category:e,icons:(a[e]??[]).map(e=>({type:d.Emoji,id:e.id,value:e.value,name:e.name}))}),c=n(o(),s(m.People),s(m.Nature),s(m.Foods),s(m.Activity),s(m.Places),s(m.Objects),s(m.Symbols),s(m.Flags));return r.length&&c.push({category:`Custom`,icons:r}),c},$=e=>({type:d.Custom,id:e.id,value:e.id,name:e.name});export{Q as default,Y as n,K as r,be as t};