import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{D as t}from"./vendor-date.DXB1Lh5I.js";import{r as n}from"./mobxreact.esm.DU7OAG4b.js";import{a as r,l as i,o as a,r as o}from"./vendor-styled.BwgTP6aH.js";import{t as s}from"./useTranslation.BGtxQGIs.js";import{T as c,t as l}from"./vendor-react.Dqadvo43.js";import{n as u,s as d}from"./styles.cFejLbLY.js";import{n as f}from"./useRecentDocumentActions.D3lUAaGc.js";import{t as p}from"./Trans.xJtaKMMA.js";import{t as m}from"./UserHoverCard.CSDdvz5s.js";import{t as h}from"./useCurrentUser.P9oYdQB3.js";import{t as g}from"./useStores.DXwAR4yJ.js";import{t as _}from"./lib.D-LW0i8N.js";import{t as v}from"./usePrevious.BHWL83Tr.js";import{t as y}from"./animations.DPKHaCx7.js";import{t as b}from"./Flex.Bv3wkDiz.js";import{n as x}from"./Text.CLlrr2w2.js";import{t as S}from"./breakpoint.B4tC4E7T.js";import{t as C}from"./NudeButton.BHRqp1aY.js";import{t as w}from"./Time.DQZ3w2c3.js";import{t as T}from"./useClickIntent.DndviLIr.js";var E=e(i());function D(e){let{users:t}=g();return(0,E.useEffect)(()=>{e.filter(e=>!t.get(e)).forEach(e=>void t.fetch(e).catch(()=>void 0))},[e,t]),e.map(e=>t.get(e)).filter(e=>!!e)}var O=c();function k({ownerIds:e}){let{t}=s(),n=h({rejectOnEmpty:!1}),r=D(e);if(r.length===0)return null;let i=!!n&&r.some(e=>e.id===n.id),a=r.filter(e=>e.id!==n?.id);return i?a.length===0?(0,O.jsx)(`span`,{children:t(`Owned by you`)}):a.length>1?(0,O.jsx)(`span`,{children:t(`Owned by you and {{ count }} others`,{count:a.length})}):(0,O.jsx)(`span`,{children:(0,O.jsx)(p,{defaults:`Owned by you and <owner>{{ name }}</owner>`,values:{name:a[0].name},components:{owner:(0,O.jsx)(A,{user:a[0]})}})}):a.length===1?(0,O.jsx)(`span`,{children:(0,O.jsx)(p,{defaults:`Owned by <owner>{{ name }}</owner>`,values:{name:a[0].name},components:{owner:(0,O.jsx)(A,{user:a[0]})}})}):a.length===2?(0,O.jsx)(`span`,{children:(0,O.jsx)(p,{defaults:`Owned by <owner>{{ name }}</owner> and <other>{{ otherName }}</other>`,values:{name:a[0].name,otherName:a[1].name},components:{owner:(0,O.jsx)(A,{user:a[0]}),other:(0,O.jsx)(A,{user:a[1]})}})}):(0,O.jsx)(`span`,{children:(0,O.jsx)(p,{count:a.length-1,defaults:`Owned by <owner>{{ name }}</owner> and {{ count }} others`,values:{name:a[0].name,count:a.length-1},components:{owner:(0,O.jsx)(A,{user:a[0]})}})})}function A({user:e,children:t}){return(0,O.jsx)(m,{user:e,children:(0,O.jsx)(`span`,{children:t})})}var j=n(k),M=_(),N=e=>!Number.isFinite(+e)||e<0?0:e>100?100:+e,P=({color:e,percentage:t,offset:n})=>{let r=n*.7,i=2*Math.PI*r,a=0;return t!==void 0&&(a=(100-(t>85&&t<100?85:t))*i/100),(0,O.jsx)(`circle`,{r,cx:n,cy:n,fill:`none`,stroke:e,strokeWidth:2.5,strokeDasharray:i,strokeLinecap:`round`,style:{strokeDashoffset:`${a}px`,opacity:t===0?0:1,transition:`stroke-dashoffset 0.6s ease, opacity 0.6s ease`}})},F=({percentage:e,size:t=16,label:n})=>{let r=a();e=N(e);let i=Math.floor(t/2);return(0,O.jsx)(I,{width:t,height:t,role:`progressbar`,"aria-label":n,"aria-valuenow":Math.round(e),"aria-valuemin":0,"aria-valuemax":100,children:(0,O.jsxs)(`g`,{transform:`rotate(-90 ${i} ${i})`,children:[(0,O.jsx)(P,{color:r.progressBarBackground,offset:i}),(0,O.jsx)(P,{color:r.accent,percentage:e,offset:i})]})})},I=o.svg`
  flex-shrink: 0;
`;function L(e,t,n){return n===0?e(`{{ total }} task`,{total:t,count:t}):n===t?e(`{{ completed }} task done`,{completed:n,count:n}):e(`{{ completed }} of {{ total }} tasks`,{total:t,completed:n})}function R({document:e}){let{tasks:t,tasksPercentage:n}=e,{t:r}=s(),i=a(),{completed:o,total:c}=t,l=o===c,u=v(l),d=L(r,c,o);return(0,O.jsxs)(b,{align:`center`,style:{padding:`0 1px`},gap:2,shrink:!1,children:[o===c?(0,O.jsx)(z,{color:i.accent,size:20,$animated:l&&u===!1}):(0,O.jsx)(F,{percentage:n,label:d}),d]})}var z=o(M.DoneIcon)`
  margin: -1px;
  animation: ${e=>e.$animated?y:`none`} 600ms;
  transform-origin: center center;
`,B=n(R),V=o.span`
  padding: 0 0.4em;

  &::after {
    content: "•";
  }
`,H=o(C)`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  width: auto;
  height: auto;
  border-radius: 0;
  color: inherit;
  font: inherit;
  text-align: inherit;

  &:hover {
    text-decoration: underline;
  }
`,U=r`
  justify-content: ${e=>e.$rtl?`flex-end`:`flex-start`};
  color: ${d(`textTertiary`)};
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  min-width: 0;
`,W=r`
  margin: -12px 0 2em 0;
  ${x(`small`)}
  position: relative;
  user-select: none;
  z-index: 1;

  ${S(`mobile`,`tablet`)`
    flex-direction: column;
    align-items: flex-start;
    line-height: 1.6;

    ${V} {
      display: none;
    }
  `}

  a {
    color: inherit;
    cursor: var(--pointer);

    &:hover {
      text-decoration: underline;
    }
  }

  @media print {
    display: none;
  }
`,G=o(b)`
  ${U}
  ${W}
`,K=({showPublished:e,showCollection:n,showLastViewed:r,showParentDocuments:i,ownerIds:a,document:o,revision:c,children:u,replace:d,to:p,onClick:m,onClickIntent:_,...v})=>{let{t:y}=s(),{ref:b,handleMouseEnter:x,handleMouseLeave:S}=T(_,{predict:!!_}),{collections:C}=g(),E=h(),{modifiedSinceViewed:D,updatedAt:k,updatedBy:A,createdAt:M,publishedAt:N,archivedAt:P,deletedAt:F,isDraft:I,lastViewedAt:L,isTasks:R}=o;if(!A)return null;let z=o.collectionId?C.get(o.collectionId):void 0,U=E.id===A.id,W=A.name,G;G=c?(0,O.jsxs)(`span`,{children:[c.createdBy?.id===E.id?y(`You updated`):y(`{{ userName }} updated`,{userName:c.createdBy?.name??y(`Unknown`)}),` `,(0,O.jsx)(w,{dateTime:c.createdAt,addSuffix:!0})]}):F?(0,O.jsxs)(`span`,{children:[o.deletedBy?.id===E.id?y(`You deleted`):y(`{{ userName }} deleted`,{userName:o.deletedBy?.name??y(`Unknown`)}),` `,(0,O.jsx)(w,{dateTime:F,addSuffix:!0})]}):P?(0,O.jsxs)(`span`,{children:[U?y(`You archived`):y(`{{ userName }} archived`,{userName:W}),` `,(0,O.jsx)(w,{dateTime:P,addSuffix:!0})]}):o.sourceMetadata&&o.sourceMetadata?.importedAt&&o.sourceMetadata.importedAt>=k?(0,O.jsxs)(`span`,{children:[o.sourceMetadata.createdByName?y(`{{ userName }} updated`,{userName:o.sourceMetadata.createdByName}):y(`Imported`),` `,(0,O.jsx)(w,{dateTime:M,addSuffix:!0})]}):M===k?(0,O.jsxs)(`span`,{children:[U?y(`You created`):y(`{{ userName }} created`,{userName:W}),` `,(0,O.jsx)(w,{dateTime:k,addSuffix:!0})]}):N&&(N===k||e)?(0,O.jsxs)(`span`,{children:[U?y(`You published`):y(`{{ userName }} published`,{userName:W}),` `,(0,O.jsx)(w,{dateTime:N,addSuffix:!0})]}):(0,O.jsxs)(Z,{highlight:D&&!U,children:[U?y(`You updated`):y(`{{ userName }} updated`,{userName:W}),` `,(0,O.jsx)(w,{dateTime:k,addSuffix:!0})]});let K=z?z.getChildrenForDocument(o.id).length:0,Q=R,$=()=>I||!r?null:L?new Date(L)<t(new Date,1)?null:(0,O.jsxs)(X,{children:[(0,O.jsx)(V,{}),y(`Viewed`),` `,(0,O.jsx)(w,{dateTime:L,addSuffix:!0,shorten:!0})]}):U?null:(0,O.jsxs)(X,{children:[(0,O.jsx)(V,{}),(0,O.jsx)(Z,{highlight:!0,children:y(`Never viewed`)})]});return(0,O.jsxs)(J,{align:`center`,$rtl:o.dir===`rtl`,...v,dir:`ltr`,children:[m?(0,O.jsx)(H,{ref:b,onClick:m,onMouseEnter:x,onMouseLeave:S,children:G}):p?(0,O.jsx)(l,{ref:b,to:p,replace:d,onMouseEnter:x,onMouseLeave:S,children:G}):G,n&&z&&(0,O.jsxs)(`span`,{children:[`\xA0`,y(`in`),`\xA0`,(0,O.jsx)(q,{children:(0,O.jsx)(f,{document:o,maxDepth:1,onlyText:!0})})]}),a&&a.length>0&&!c&&(0,O.jsxs)(Y,{children:[(0,O.jsx)(V,{}),(0,O.jsx)(j,{ownerIds:a})]}),i&&K>0&&(0,O.jsxs)(`span`,{children:[(0,O.jsx)(V,{}),K,` `,y(`nested document`,{count:K})]}),$(),Q&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(V,{}),(0,O.jsx)(B,{document:o})]}),u]})},q=o.strong`
  font-weight: 550;
`,J=o(b)`
  ${U}
`,Y=o.span`
  ${u()}
`,X=o.span`
  ${u()}
`,Z=o.span`
  font-weight: ${e=>e.highlight?`600`:`400`};
`,Q=n(K);export{W as a,V as i,G as n,j as o,H as r,Q as t};