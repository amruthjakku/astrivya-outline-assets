import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{t}from"./lib.D-LW0i8N.js";import{l as n,r}from"./vendor-styled.BwgTP6aH.js";import{t as i}from"./useTranslation.BGtxQGIs.js";import{r as a,t as o}from"./Icon.CXPqG3Ps.js";import{o as s,s as c}from"./styles.cFejLbLY.js";import{v as l}from"./color.DBnGW5WJ.js";import{h as u,i as d}from"./CustomEmoji.D1t5IEP4.js";import{t as f}from"./Flex.Bv3wkDiz.js";import{t as p}from"./NudeButton.BHRqp1aY.js";import{i as m,r as h,t as g}from"./Popover.Bbfl2oyG.js";import{n as _,r as v}from"./Tabs.3FMiWwaP.js";import{r as y}from"./Tooltip.Cokrmf9l.js";import{t as b}from"./useWindowSize.DeRAU7V9.js";import{a as x,n as S,t as C}from"./Drawer.DQnWUtXK.js";import w,{n as T,r as E}from"./EmojiPanel.CSACRPC4.js";import{t as D}from"./InputSearch.B_YZqrPv.js";import{n as O}from"./Emoji.D_5LbZOu.js";import{c as k}from"./constants.DcFoqcYx.js";import{i as A,n as j,r as M,t as N}from"./dist.0Qm0TZl-.js";import{n as P,t as F}from"./SwatchButton.D-zni3nc.js";import{T as I}from"./vendor-react.Dqadvo43.js";import{t as L}from"./useIconState.jnTTrnq0.js";import{t as R}from"./PopoverButton.DqXni92r.js";import{t as z}from"./useStores.DXwAR4yJ.js";var B=t(),V=e(n()),H=I(),U=20,W=({activeColor:e,onSelect:t})=>{let[n,r]=V.useState(e),i=k.includes(n),a=i?void 0:n;V.useEffect(()=>{r(e)},[e]);let o=e=>{r(e),t(e)};return(0,H.jsxs)(K,{children:[(0,H.jsx)(G,{activeColor:n,onClick:o}),(0,H.jsx)(F,{color:a,pickerColor:n,active:!i,size:U,onChange:o,pickerInModal:!0})]})},G=({activeColor:e,onClick:t})=>(0,H.jsx)(H.Fragment,{children:k.map(n=>(0,H.jsx)(P,{color:n,active:n===e,size:U,onClick:()=>t(n)},n))}),K=r.div`
  display: grid;
  grid-template-columns: repeat(${k.length+1}, 1fr);
  align-items: center;
  justify-items: center;
  height: 48px;
  padding: 8px 12px;
`,q=Object.keys(d.mapping).length,J=258,Y=({panelWidth:e,initial:t,icon:n,color:r,query:a,panelActive:o,onIconChange:s,onColorChange:c,onQueryChange:l})=>{let{t:p}=i(),m=V.useRef(null),h=V.useRef(null),{incrementIconCount:g,frequentIcons:_}=L(u.SVG),v=_.length,y=V.useDeferredValue(a),b=V.useMemo(()=>d.findIcons(y),[y]),x=y!==``,S=x?O.Search:O.All,C=250/(q+v),w=V.useCallback(e=>{l(e.target.value)},[l]),D=V.useCallback(({id:e,value:t})=>{s(t),g(e)},[s,g]),[k,A]=V.useState(),[j,M]=V.useState(!1),N=V.useCallback(e=>{e.type===u.SVG&&A(e.name)},[]);V.useEffect(()=>{A(void 0)},[y]);let P=k??(x?b[0]:_[0]??b[0]),F={category:S,icons:b.map((e,n)=>({type:u.SVG,name:e,color:r,initial:t,delay:Math.round((n+v)*C),onClick:D}))},I=x?[F]:[{category:O.Frequent,icons:_.map((e,n)=>({type:u.SVG,name:e,color:r,initial:t,delay:Math.round((n+v)*C),onClick:D}))},F];return V.useLayoutEffect(()=>{o&&(h.current?.element?.scroll({top:0}),requestAnimationFrame(()=>m.current?.focus()))},[o]),(0,H.jsxs)(f,{column:!0,children:[(0,H.jsx)(X,{align:`center`,children:(0,H.jsx)(Z,{ref:m,value:a,placeholder:`${p(`Search icons`)}…`,onChange:w})}),(0,H.jsx)(W,{width:e,activeColor:r,onSelect:c}),(0,H.jsx)(E,{ref:h,width:e,height:J,data:I,selected:n,onIconSelect:D,onIconActive:N,onOverflowChange:M}),(0,H.jsx)(T,{showFade:j,icon:P?{type:u.SVG,name:P,color:r,initial:t,delay:0}:void 0})]})},X=r(f)`
  height: 48px;
  padding: 6px 12px 0px;
`,Z=r(D)`
  flex-grow: 1;
`,Q={Icon:`icon`,Emoji:`emoji`},ee=408,te=({icon:e,color:t,size:n=24,initial:r,className:s,popoverPosition:c,allowDelete:d,onChange:f,onOpen:p,onClose:_,borderOnHover:v,children:w})=>{let{t:T}=i(),{emojis:E}=z(),{width:D}=b(),O=y(),[k,A]=V.useState(!1),[j,M]=V.useState(``),[N,P]=V.useState(t),F=a(e),I=V.useMemo(()=>F===u.Emoji||F===u.Custom?Q.Emoji:Q.Icon,[F]),[L,B]=V.useState(I),U=O?D-12:ee,W=V.useCallback(e=>{B(e)},[]),G=V.useCallback(()=>{B(I)},[I]),K=V.useCallback(e=>{A(e),e?p?.():(_?.(),M(``),G())},[p,_,G]),q=V.useCallback(e=>{f(e,a(e)===u.SVG?N:null)},[f,N]),J=V.useCallback(t=>{P(t),a(e)===u.SVG&&f(e,t)},[e,f]),Y=V.useCallback(()=>{A(!1),f(null,null)},[A,f]),X=(0,H.jsx)(R,{"aria-label":T(`Show menu`),className:s,size:n,$borderOnHover:v,children:w||(F&&e?(0,H.jsx)(o,{value:e,color:t,size:n,initial:r}):(0,H.jsx)(re,{color:l.placeholder,size:n}))}),Z=(0,H.jsx)(ne,{open:k,activeTab:L,icon:e,iconColor:N,iconInitial:r??``,query:j,panelWidth:U,allowDelete:!!(d&&e),onTabChange:W,onQueryChange:M,onIconChange:q,onIconColorChange:J,onIconRemove:Y});return V.useEffect(()=>{B(I)},[I]),V.useEffect(()=>{k&&E.fetchAll.ifNeeded()},[k,E]),O?(0,H.jsxs)(C,{open:k,onOpenChange:A,children:[(0,H.jsx)(x,{asChild:!0,children:X}),(0,H.jsx)(S,{"aria-label":T(`Icon Picker`),children:Z})]}):(0,H.jsxs)(g,{open:k,onOpenChange:K,modal:!0,children:[(0,H.jsx)(m,{children:X}),(0,H.jsx)(h,{"aria-label":T(`Icon Picker`),width:U,side:c===`right`?`right`:`bottom`,align:c===`bottom-start`?`start`:`center`,scrollable:!1,shrink:!0,children:Z})]})},ne=({open:e,activeTab:t,icon:n,iconColor:r,iconInitial:a,query:o,panelWidth:s,allowDelete:c,onTabChange:l,onQueryChange:u,onIconChange:d,onIconColorChange:f,onIconRemove:p})=>{let{t:m}=i();return(0,H.jsxs)(N,{value:t,onValueChange:l,children:[(0,H.jsxs)(ae,{justify:`space-between`,align:`center`,children:[(0,H.jsx)(_,{children:(0,H.jsxs)(oe,{children:[(0,H.jsx)(A,{value:Q.Icon,asChild:!0,children:(0,H.jsx)(v,{"aria-label":m(`Icons`),active:t===Q.Icon,children:m(`Icons`)})}),(0,H.jsx)(A,{value:Q.Emoji,asChild:!0,children:(0,H.jsx)(v,{"aria-label":m(`Emojis`),active:t===Q.Emoji,children:m(`Emojis`)})})]})}),c&&(0,H.jsx)(ie,{onClick:p,children:m(`Remove`)})]}),(0,H.jsx)($,{value:Q.Icon,children:(0,H.jsx)(Y,{panelWidth:s,initial:a,icon:n,color:r,query:o,panelActive:e&&t===Q.Icon,onIconChange:d,onColorChange:f,onQueryChange:u})}),(0,H.jsx)($,{value:Q.Emoji,children:(0,H.jsx)(w,{panelWidth:s,icon:n,query:o,panelActive:e&&t===Q.Emoji,onEmojiChange:d,onQueryChange:u})})]})},re=r(B.SmileyIcon)`
  flex-shrink: 0;

  @media print {
    display: none;
  }
`,ie=r(p)`
  width: auto;
  font-weight: 500;
  font-size: 14px;
  color: ${c(`textTertiary`)};
  padding: 8px 12px;
  transition: color 100ms ease-in-out;
  &: ${s} {
    color: ${c(`textSecondary`)};
  }
`,ae=r(f)`
  padding-left: 12px;
  border-bottom: 1px solid ${c(`inputBorder`)};
`,oe=r(M)`
  display: flex;
  gap: 24px;
`,$=r(j)`
  height: 410px;
  overflow-y: auto;
`,se=V.memo(te);export{se as default};