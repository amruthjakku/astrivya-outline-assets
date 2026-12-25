import{i as e,t}from"./rolldown-runtime.9C0vUP4u.js";import{N as n}from"./vendor-es-toolkit.Cx1pY10s.js";import{r}from"./mobxreact.esm.DU7OAG4b.js";import{t as i}from"./query-string.Cb4Q1Mj4.js";import{a,l as o,r as s}from"./vendor-styled.BwgTP6aH.js";import{t as c}from"./useTranslation.BGtxQGIs.js";import{T as l,d as u,p as d,u as f}from"./vendor-react.Dqadvo43.js";import{i as p}from"./constants.DcFoqcYx.js";import{o as m,s as h,u as g}from"./stores.COc80eYJ.js";import{t as _}from"./Empty.BlhB5f1R.js";import{Y as v,lt as y}from"./vendor-date.DXB1Lh5I.js";import{t as b}from"./PaginatedList.B-XTgK6A.js";import{t as x}from"./lib.D-LW0i8N.js";import{n as S,o as C,s as w}from"./styles.cFejLbLY.js";import{t as T}from"./Text.CLlrr2w2.js";import{t as E}from"./Time.DQZ3w2c3.js";import{t as D}from"./Logger.PF3NqZTG.js";import{t as O}from"./auth.U0jsanea.js";import{t as k}from"./EventBoundary.ByJ3oIDY.js";import{c as A,u as j}from"./Button.CzFKK27X.js";import{n as M,r as N,t as P}from"./revisions.C0NsK9bw.js";import{t as F}from"./Avatar.tpqr4Si7.js";import{n as I,t as L}from"./Item.DHGMFh4R.js";import{t as R}from"./ContextMenu.3JJ-21gc.js";import{i as z,t as B}from"./Avatar.lCo3UjQm.js";import{t as V}from"./useClickIntent.DndviLIr.js";import{t as H}from"./useLocationSidebarContext.dyMRMdsC.js";import{n as U,t as W}from"./useMenuAction.CmbINmkM.js";import{t as G}from"./useStores.DXwAR4yJ.js";import{t as K}from"./OverflowMenuButton.dKwt4zl6.js";import{_ as ee,l as q,u as te}from"./routeHelpers.orvlUwhp.js";import{t as ne}from"./Facepile.TwiS2uua.js";import{t as J}from"./Text.Dss-IlXm.js";import{t as re}from"./date.CQ34MbSV.js";import{t as ie}from"./InputSelect.MC2far6H.js";import{t as ae}from"./Switch.9mAJt-rj.js";import{t as oe}from"./useUserLocale.EvbDdLhW.js";import{t as se}from"./ResizingHeightContainer.e3RlCUC1.js";import{t as ce}from"./Fade.CP0-Qlju.js";import{t as le}from"./useKeyDown.DUKL7t6J.js";import{t as ue}from"./useQuery.Du3BYflk.js";import{o as de}from"./urls.B3AHE0mB.js";import{t as fe}from"./SidebarLayout.D8C8-_GI.js";import{r as pe}from"./Tooltip.Cokrmf9l.js";import{n as me}from"./usePersistedState.DcOFjR2P.js";import{t as he}from"./Scrollable.UC9DGBVB.js";import{t as ge}from"./Flex.6xf0Rwri.js";var _e=t(((e,t)=>{t.exports=function e(t,n){if(t===n)return!0;if(t&&n&&typeof t==`object`&&typeof n==`object`){if(t.constructor!==n.constructor)return!1;var r,i,a;if(Array.isArray(t)){if(r=t.length,r!=n.length)return!1;for(i=r;i--!==0;)if(!e(t[i],n[i]))return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(a=Object.keys(t),r=a.length,r!==Object.keys(n).length)return!1;for(i=r;i--!==0;)if(!Object.prototype.hasOwnProperty.call(n,a[i]))return!1;for(i=r;i--!==0;){var o=a[i];if(!e(t[o],n[o]))return!1}return!0}return t!==t&&n!==n}})),Y=e(o()),X=x(),ve=e(_e()),ye={[O.API]:`API`,[O.OAUTH]:`API`,[O.MCP]:`MCP`};function Z(e,t){let n=e?ye[e]:void 0;return n?` ${t(`via {{ authType }}`,{authType:n})}`:``}function be(e,t){return e.collaborators&&e.collaborators.length===2?`${e.collaborators[0].name} and ${e.collaborators[1].name}`:e.collaborators&&e.collaborators.length>2?t(`{{count}} people`,{count:e.collaborators.length}):e.createdBy?.name}var Q=l(),xe=({item:e})=>{let{t}=c(),n={userName:e.actor?.name},r,i;switch(e.name){case`documents.archive`:i=(0,Q.jsx)(X.ArchiveIcon,{}),r=t(`{{userName}} archived`,n);break;case`documents.unarchive`:i=(0,Q.jsx)(X.RestoreIcon,{}),r=t(`{{userName}} restored`,n);break;case`documents.delete`:i=(0,Q.jsx)(X.TrashIcon,{}),r=t(`{{userName}} deleted`,n);break;case`documents.add_user`:i=(0,Q.jsx)(X.UserIcon,{}),r=t(`{{userName}} added {{addedUserName}}`,{...n,addedUserName:e.user?.name??t(`a user`)});break;case`documents.remove_user`:i=(0,Q.jsx)(X.CrossIcon,{}),r=t(`{{userName}} removed {{removedUserName}}`,{...n,removedUserName:e.user?.name??t(`a user`)});break;case`documents.restore`:i=(0,Q.jsx)(X.RestoreIcon,{}),r=t(`{{userName}} moved from trash`,n);break;case`documents.publish`:i=(0,Q.jsx)(X.PublishIcon,{}),r=t(`{{userName}} published`,n);break;case`documents.unpublish`:i=(0,Q.jsx)(X.UnpublishIcon,{}),r=t(`{{userName}} unpublished`,n);break;case`documents.move`:i=(0,Q.jsx)(X.MoveIcon,{}),r=t(`{{userName}} moved`,n);break;default:D.warn(`Unhandled item`,{item:e})}return r?(0,Q.jsxs)(we,{children:[(0,Q.jsx)(Ce,{size:`xsmall`,type:`secondary`,children:i}),(0,Q.jsxs)(T,{size:`xsmall`,type:`secondary`,children:[r,Z(e.authType,t),` ·`,` `,(0,Q.jsx)(E,{dateTime:e.createdAt,relative:!0,shorten:!0,addSuffix:!0})]})]}):null},Se=a`
  &::before {
    content: "";
    display: block;
    position: absolute;
    top: -8px;
    left: 22px;
    width: 1px;
    height: calc(50% - 14px + 8px);
    background: ${w(`divider`)};
    mix-blend-mode: ${e=>e.theme.isDark?`lighten`:`multiply`};
    z-index: 1;
  }

  &:first-child::before {
    display: none;
  }

  &:nth-child(2)::before {
    display: none;
  }

  &::after {
    content: "";
    display: block;
    position: absolute;
    top: calc(50% + 14px);
    left: 22px;
    width: 1px;
    height: calc(50% - 14px);
    background: ${w(`divider`)};
    mix-blend-mode: ${e=>e.theme.isDark?`lighten`:`multiply`};
    z-index: 1;
  }

  &:last-child::after {
    display: none;
  }

  h3 + &::before {
    display: none;
  }
`,Ce=s(T)`
  height: 24px;
  min-width: 24px;
`,we=s.li`
  display: flex;
  align-items: center;
  gap: 8px;
  list-style: none;
  margin: 8px 0;
  padding: 4px 10px;
  white-space: nowrap;
  position: relative;

  time {
    white-space: nowrap;
  }

  svg {
    flex-shrink: 0;
  }

  ${Se}
`,Te=r(xe);function Ee({document:e,revisionId:t}){let{t:n}=c(),r=(0,Y.useMemo)(()=>[N,j,P(t),M(t)],[t]),i=W(r);return(0,Q.jsx)(A,{value:{activeModels:[e]},children:(0,Q.jsx)(U,{action:i,align:`end`,ariaLabel:n(`Revision options`),children:(0,Q.jsx)(K,{})})})}var De=r(Ee),Oe=({item:e,document:t,...n})=>{let{t:r}=c(),{revisions:i}=G(),a=u(),o=H(),[s,l,d]=z(),f=h.latestId(t.id)===e.id,p=(0,Y.useRef)(null),m=(0,Y.useMemo)(()=>[N,j,P(e.id),M(e.id)],[e.id]),g=W(m),_=(0,Y.useCallback)(()=>{i.fetch(e.id)},[i,e.id]),{handleMouseEnter:v,handleMouseLeave:y}=V(_),b=()=>{p.current?.focus()},x,S,C;if(e.deletedAt)S=(0,Q.jsx)(X.TrashIcon,{}),x=r(`Revision deleted`);else{S=(0,Q.jsx)(X.EditIcon,{size:16});let n=be(e,r);x=f?(0,Q.jsxs)(Q.Fragment,{children:[r(`Current version`),` · `,n,Z(e.sourceMetadata?.authType,r)]}):`${r(`{{userName}} edited`,{userName:n})}${Z(e.sourceMetadata?.authType,r)}`,C={pathname:q(t,f?`latest`:e.id),search:a.search,state:{sidebarContext:o,retainScrollPosition:!0}}}return t.isDeleted&&(C=void 0),e.deletedAt?(0,Q.jsxs)(we,{children:[(0,Q.jsx)(Ae,{size:`xsmall`,type:`secondary`,children:S}),(0,Q.jsxs)(J,{size:`xsmall`,type:`secondary`,children:[x,` ·`,` `,(0,Q.jsx)(E,{dateTime:e.deletedAt,relative:!0,shorten:!0,addSuffix:!0})]})]}):(0,Q.jsx)(A,{value:{activeModels:[t,e]},children:(0,Q.jsx)(R,{action:g,ariaLabel:r(`Revision options`),onOpen:l,onClose:d,children:(0,Q.jsx)(Me,{small:!0,exact:!0,to:C,title:(0,Q.jsx)(E,{dateTime:e.createdAt,format:{en_US:`MMM do, h:mm a`,fr_FR:`'Le 'd MMMM 'à' H:mm`},relative:!1,addSuffix:!0,onClick:b}),image:e.collaborators?(0,Q.jsx)(ne,{users:e.collaborators,limit:3}):(0,Q.jsx)(F,{model:e.createdBy,size:B.Large}),subtitle:(0,Q.jsx)(ke,{children:x}),actions:(0,Q.jsx)(je,{children:(0,Q.jsx)(De,{document:t,revisionId:e.id})}),onMouseEnter:v,onMouseLeave:y,ref:p,$menuOpen:s,...n})})})},ke=s.div`
  ${S()})
`,Ae=s(J)`
  height: 24px;
  min-width: 24px;
`,je=s(k)`
  height: 24px;
`,Me=s(I)`
  border: 0;
  position: relative;
  margin: 8px 0;
  padding: 8px;
  border-radius: 8px;

  ${L} {
    opacity: 0;
  }

  &:${C},
  &:active,
  &:focus,
  &:focus-within,
  &:has([data-state="open"]) {
    background: ${w(`listItemHoverBackground`)};

    ${L} {
      opacity: 1;
    }
  }

  ${e=>e.$menuOpen&&a`
      background: ${w(`listItemHoverBackground`)};

      ${L} {
        opacity: 1;
      }
    `}

  ${Se}
`,Ne=r(Oe),Pe=Y.memo(function({empty:e,heading:t,items:n,fetch:r,options:i,document:a,...o}){let s=Y.useCallback((e,t)=>e instanceof g&&t instanceof g&&Math.abs(y(new Date(e.createdAt),new Date(t.createdAt)))<10&&e.name===t.name&&e.actorId===t.actorId&&e.userId===t.userId&&e.documentId===t.documentId&&e.collectionId===t.collectionId,[]);return(0,Q.jsx)(Fe,{items:n,empty:e,heading:t,fetch:r,options:i,isDuplicate:s,renderItem:e=>e instanceof m?(0,Q.jsx)(Ne,{item:e,document:a},e.id):(0,Q.jsx)(Te,{item:e,document:a},e.id),renderHeading:e=>(0,Q.jsx)(Ie,{children:e}),...o})}),Fe=s(b)`
  padding: 0 12px;
`,Ie=s(`h3`)`
  font-size: 15px;
  padding: 0 4px;
`,$=`previous`;function Le({showChanges:e,onShowChangesToggle:t,items:n,document:r,selectedRevisionId:i,compareTo:a,onCompareToChange:o}){let{t:s}=c(),l=oe(),u=Y.useRef(e),d=Y.useMemo(()=>{let e=n.filter(e=>e instanceof m),t=re(l),a=i===`latest`&&r?h.latestId(r.id):i,o=[{type:`item`,label:s(`Previous version`),value:$}],c=r?h.latestId(r.id):void 0,u=new Date().getFullYear(),d;for(let n of e){if(n.id===a)continue;let e=new Date(n.createdAt),r=e.getFullYear();r!==u&&r!==d&&(o.push({type:`heading`,label:String(r)}),d=r);let i=v(e,`MMM do, h:mm a`,{locale:t}),l=be(n,s);o.push({type:`item`,label:n.name??i,value:n.id===c?`latest`:n.id,description:l})}return o},[n,i,r,l,s]);return(0,Q.jsx)(Be,{children:(0,Q.jsxs)(se,{children:[(0,Q.jsx)(T,{size:`small`,as:`div`,style:{padding:4},children:(0,Q.jsx)(ae,{label:s(`Highlight changes`),checked:e,onChange:t})}),e&&(0,Q.jsx)(ce,{animate:!u.current,children:(0,Q.jsx)(ze,{options:d,value:a,onChange:o,label:s(`Compare to`),displayValue:e=>(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Re,{weight:`bold`,children:s(`Compare to`)}),` `,e?.label]}),labelHidden:!0,nude:!0,short:!0})})]})})}var Re=s(T)`
  white-space: nowrap;
`,ze=s(ie)`
  margin: -4px -9px -1px;
  width: calc(100% + 18px);
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  position: relative;
  inset-block-end: -1px;
  height: 40px;
`,Be=s.div`
  margin: 0 16px 8px;
  border: 1px solid ${e=>e.theme.inputBorder};
  border-radius: 6px;
  padding: 8px 8px 0;
  flex-shrink: 0;
`,Ve=[`documents.publish`,`documents.unpublish`,`documents.archive`,`documents.unarchive`,`documents.delete`,`documents.restore`,`documents.add_user`,`documents.remove_user`,`documents.move`];function He(){let{events:e,documents:t,revisions:r}=G(),{t:a}=c(),o=d(),s=d({path:ee}),l=f(),u=ue(),g=H(),v=t.get(o.params.documentSlug),[y,b]=Y.useState(0),[x,S]=Y.useState(0),C=pe(),[w,T]=Y.useState(()=>u.get(`compareTo`)??`previous`),[E,D]=me(`history-show-changes`,!0),O=new URLSearchParams(l.location.search),[k,A]=Y.useState(de(O.get(`changes`))||E),j=Y.useCallback(e=>{let t=new URLSearchParams(l.location.search);Object.entries(e).forEach(([e,n])=>{n===null?t.delete(e):t.set(e,n)});let n=t.toString();l.replace({pathname:l.location.pathname,search:n?`?${n}`:``,state:l.location.state})},[l]),M=Y.useCallback(e=>{A(e),D(e),e?j({changes:`true`}):(T($),j({changes:null,compareTo:null}))},[j,D]),N=s?.params.revisionId,P=Y.useRef(N);Y.useEffect(()=>{P.current!==N&&(P.current=N,T($),j({compareTo:null}))},[N,j]),Y.useEffect(()=>{E&&j({changes:`true`})},[E,j]);let F=Y.useCallback(async()=>{if(!v)return[];let t=p.defaultLimit,[i,a]=await Promise.all([r.fetchPage({documentId:v.id,offset:y,limit:t}),e.fetchPage({events:Ve,documentId:v.id,offset:x,limit:t})]),o=n([...i,...a],`createdAt`,`desc`).slice(0,t),s=o.filter(e=>e instanceof m).length;return b(y+s),S(x+(o.length-s)),o},[v,r,e,y,x]),I=Y.useMemo(()=>{if(!v)return[];let e=h.latestId(v.id);return r.getByDocumentId(v.id).filter(t=>t.id!==e).slice(0,y)},[v,r.orderedData,y]),L=I[0],R=L?r.get(L.id):void 0;Y.useEffect(()=>{R&&!R.data&&r.fetch(R.id)},[r,R]);let z=!!R&&!!v&&(R.title!==v.title||!!R.data&&!(0,ve.default)(R.data,v.data)),B=z||!R?.data||R.deletedAt?`latest`:R.id,V=Y.useCallback(e=>{let t={compareTo:e===`previous`?null:e};T(e),N||!v||v.isDeleted?j(t):(P.current=B,l.push({pathname:q(v,B),search:i.stringify({...i.parse(l.location.search),...t},{skipNull:!0}),state:{sidebarContext:g,retainScrollPosition:!0}}))},[B,v,l,N,g,j]),U=Y.useMemo(()=>v?e.getByDocumentId(v.id).slice(0,x):[],[v,e.orderedData,x]),W=Y.useMemo(()=>{let e=n([...I,...U],`createdAt`,`desc`);if(z&&v){let t=v.updatedBy?.id??``;e.unshift(new m({id:h.latestId(v.id),createdAt:v.updatedAt,createdById:t,collaboratorIds:[t]},r))}return e},[r,v,I,U,z]),K=Y.useCallback(()=>{C||(v?l.push({pathname:te(v),state:{sidebarContext:g}}):l.goBack())},[l,v,g,C]);return le(`Escape`,K),(0,Q.jsxs)(fe,{title:a(`History`),onClose:K,scrollable:!1,children:[(0,Q.jsx)(Le,{showChanges:k,onShowChangesToggle:M,items:W,document:v,selectedRevisionId:N??B,compareTo:w,onCompareToChange:V}),(0,Q.jsx)(he,{hiddenScrollbars:!0,topShadow:!0,children:v?(0,Q.jsx)(Pe,{"aria-label":a(`History`),fetch:F,items:W,document:v,empty:(0,Q.jsx)(ge,{align:`center`,justify:`center`,style:{minHeight:C?`70vh`:void 0,height:`100%`},auto:!0,children:(0,Q.jsx)(_,{children:a(`No history yet`)})})}):null})]})}var Ue=r(He);export{Ue as default};