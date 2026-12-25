import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{T as t,t as n}from"./vendor-react.Dqadvo43.js";import{l as r,o as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{s as o}from"./vendor-framer-motion.ELwZ54ba.js";import{r as s}from"./mobxreact.esm.DU7OAG4b.js";import{$ as c,C as l,M as u}from"./vendor-es-toolkit.Cx1pY10s.js";import{Y as d}from"./vendor-date.DXB1Lh5I.js";import{t as f}from"./date.CQ34MbSV.js";import{u as ee}from"./color.DBnGW5WJ.js";import{t as p,w as m}from"./Button.CzFKK27X.js";import{t as h}from"./useTranslation.BGtxQGIs.js";import{t as te}from"./Group.WkWsvE3i.js";import{t as g}from"./useStores.DXwAR4yJ.js";import{o as _,s as v}from"./styles.cFejLbLY.js";import{t as y}from"./lib.D-LW0i8N.js";import{r as b,t as x}from"./Tooltip.Cokrmf9l.js";import{t as S}from"./Flex.6xf0Rwri.js";import{t as C}from"./Text.Dss-IlXm.js";import{t as w}from"./Flex.Bv3wkDiz.js";import{t as T}from"./dist.CfawVbht.js";import{o as E}from"./animations.DPKHaCx7.js";import{n as D}from"./Fade.CP0-Qlju.js";import{r as O,t as k}from"./Input.7WNR2gBa.js";import{t as ne}from"./DelayedMount.Cz24i2ka.js";import{t as re}from"./Empty.BlhB5f1R.js";import{t as A}from"./useCurrentUser.P9oYdQB3.js";import{t as j}from"./Scrollable.UC9DGBVB.js";import{t as M}from"./NudeButton.BHRqp1aY.js";import{i as ie,r as ae,t as oe}from"./Popover.Bbfl2oyG.js";import{t as se}from"./usePolicy.DQ9nYoUS.js";import{t as ce}from"./useWindowSize.DeRAU7V9.js";import{t as le}from"./useUserLocale.EvbDdLhW.js";import{n as ue}from"./events.Br63k2Vy.js";import{t as N}from"./IsEmail.CmlgPuyR.js";import{t as P}from"./Avatar.lCo3UjQm.js";import{n as de,t as F}from"./Avatar.tpqr4Si7.js";import{r as I,t as L}from"./PaginatedList.B-XTgK6A.js";import{t as R}from"./PlaceholderText.t48CG-wa.js";import{t as z}from"./Placeholder.23IcSCWB.js";import{n as B,t as V}from"./ListItem.D60f6_z4.js";import{t as H}from"./CopyToClipboard.BGgT3FK4.js";import{t as fe}from"./InputMemberPermissionSelect.C_a9JVPe.js";import{t as pe}from"./Switch.9mAJt-rj.js";import{t as U}from"./ButtonLink.Da-3nxQ8.js";import{t as me}from"./useUnmount.4TBIuqn-.js";var W=y(),G=e(r()),K=t(),q=s(({group:e,children:t})=>{let{t:n}=h(),{groupUsers:r}=g(),[i,a]=G.useState(!1),o=G.useMemo(()=>r.inGroup(e.id),[r.orderedData,e.id]),s=G.useMemo(()=>({id:e.id}),[e.id]),c=G.useCallback(e=>(0,K.jsx)(B,{image:(0,K.jsx)(F,{model:e.user,size:P.Medium}),title:e.user.name,subtitle:e.user.email},e.id),[]);return(0,K.jsxs)(oe,{open:i,onOpenChange:a,children:[(0,K.jsx)(ie,{children:t}),(0,K.jsx)(ae,{align:`start`,side:`right`,sideOffset:8,width:320,scrollable:!0,shrink:!0,children:(0,K.jsxs)(he,{children:[(0,K.jsxs)(S,{style:{marginBottom:8},column:!0,children:[(0,K.jsx)(C,{size:`medium`,weight:`bold`,children:e.name}),(0,K.jsx)(C,{size:`small`,type:`tertiary`,children:n(`{{ count }} members`,{count:e.memberCount})})]}),i&&(0,K.jsx)(L,{items:o,fetch:r.fetchPage,options:s,renderItem:c})]})})]})}),he=a.div`
  display: flex;
  flex-direction: column;
  margin: 12px 24px;
`,ge=a.div`
  ${M}:${_},
  ${M}[aria-expanded="true"] {
    background: ${v(`buttonNeutralHoverBackground`)};
  }
`,_e=a.div`
  border-top: 1px dashed ${v(`divider`)};
  margin: 8px 0;
`,J=a(W.InfoIcon).attrs({size:18})`
  vertical-align: bottom;
  margin-right: 2px;
  flex-shrink: 0;
`,Y=a(S).attrs({align:`flex-start`,gap:4})`
  padding-bottom: 4px;

  &:not(:last-child) {
    margin-bottom: 4px;
  }
`,ve=a(k)`
  padding: 12px 0 1px;
  min-width: 100px;
  flex: 1;

  ${O}:not(:first-child) {
    padding: 4px 8px 4px 0;
    flex: 1;
  }
`,ye=a(n)`
  color: ${v(`textSecondary`)};
  text-decoration: underline;
`,be=a.span`
  padding: 0 2px 0 8px;
  flex: 0 1 auto;
  cursor: text;
  color: ${v(`placeholder`)};
  user-select: none;
`,xe=a(S)`
  position: sticky;
  z-index: 1;
  top: 0;
  background: ${v(`menuBackground`)};
  color: ${v(`textTertiary`)};
  border-bottom: 1px solid ${v(`inputBorder`)};
  padding: 0 24px 12px;
  margin-top: 0;
  margin-left: -24px;
  margin-right: -24px;
  margin-bottom: 12px;
  cursor: text;

  &:before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: -20px;
    height: 20px;
    background: ${v(`menuBackground`)};
  }
`,Se={initial:{opacity:0,width:0,marginRight:0},animate:{opacity:1,width:`auto`,marginRight:8,transition:{type:`spring`,duration:.2,bounce:0}},exit:{opacity:0,width:0,marginRight:0}};function Ce({url:e,onCopy:t}){let{t:n}=h(),r=(0,G.useRef)(void 0),i=(0,G.useCallback)(()=>(t(),r.current=setTimeout(()=>{m.message(n(`Link copied to clipboard`))},100),()=>{r.current&&clearTimeout(r.current)}),[t,n]);return(0,K.jsx)(x,{content:n(`Copy link`),children:(0,K.jsx)(H,{text:e,onCopy:i,children:(0,K.jsx)(M,{type:`button`,children:(0,K.jsx)(W.LinkIcon,{size:20})})})})}var we=s(function({pendingIds:e,permission:t,permissions:n,action:r,onChange:i,notify:a,onNotifyChange:o,notifyDisabled:s}){let{t:c}=h(),{groups:l}=g(),u=(0,G.useId)(),d=e.reduce((e,t)=>e+Math.max(l.get(t)?.memberCount??1,1),0);return(0,K.jsxs)(Te,{align:`center`,gap:8,children:[(0,K.jsx)(x,{content:s?c(`Owners are always notified`):void 0,children:(0,K.jsxs)(Ee,{htmlFor:u,$disabled:s,children:[(0,K.jsx)(pe,{id:u,checked:s||a,onChange:o,disabled:s,width:26,height:14}),c(`Notify people`)]})}),(0,K.jsxs)(S,{gap:8,style:{marginLeft:`auto`},children:[(0,K.jsx)(fe,{permissions:n,onChange:i,value:t}),(0,K.jsx)(p,{action:r,children:d>1?c(`Add {{ count }}`,{count:d}):c(`Add`)})]})]})}),Te=a(S)`
  position: sticky;
  z-index: 1;
  bottom: -12px;
  height: ${57}px;
  margin: 12px -24px -12px;
  padding: 0 12px;
  background: ${v(`menuBackground`)};
  border-top: 1px solid ${v(`inputBorder`)};
  animation: ${E} 150ms ease-in-out;
`,Ee=a.label`
  display: flex;
  align-items: center;
  gap: 8px;
  /* Ends the switch at the avatar edge, so the label lines up with the names. */
  margin-inline-start: 10px;
  font-size: 13px;
  color: ${v(`textSecondary`)};
  user-select: none;
  cursor: ${e=>e.$disabled?`default`:`var(--pointer)`};
  opacity: ${e=>e.$disabled?.6:1};
`;function De({onChange:e,onClick:t,onKeyDown:n,query:r,back:i,action:a,ref:s}){let{t:c}=h(),l=G.useRef(null),u=b(),d=G.useCallback(e=>{e.target instanceof Element&&e.target.closest(`button`)||(l.current?.focus(),t(e))},[t]);return u?(0,K.jsxs)(w,{align:`center`,style:{marginBottom:12},auto:!0,children:[i,(0,K.jsx)(k,{placeholder:`${c(`Add or invite`)}…`,value:r,onChange:e,onClick:t,onKeyDown:n,autoFocus:!0,margin:0,flex:!0,children:a},`input`)]}):(0,K.jsx)(xe,{align:`center`,onClick:d,children:(0,K.jsxs)(o,{initial:!1,children:[i,(0,K.jsx)(O,{ref:T([l,s]),"aria-label":`${c(`Add or invite`)}…`,placeholder:`${c(`Add or invite`)}…`,value:r,onChange:e,onClick:t,onKeyDown:n,style:{padding:`6px 0`}},`input`),a]})})}var X=({elementRef:e,maxViewportPercentage:t=90,margin:n=16})=>{let[r,i]=G.useState(10),{height:a}=ce(),o=G.useCallback(()=>{if(e?.current){let r=a/100*t-n;i(Math.min(r,e?.current?a-e.current.getBoundingClientRect().top-n:0))}else i(0)},[e,a,n,t]);return G.useLayoutEffect(o,[o]),{maxHeight:r,calcMaxHeight:o}},Oe={leading:!1,trailing:!0};function ke(e,t=250,n=[],r=Oe){let i=G.useMemo(()=>l(e,t,r),n);return me(()=>{i.cancel()}),i}var Z=s(function({document:e,collection:t,includeSelf:n,ownersOnly:r,query:i,pendingIds:a,addPendingId:o,removePendingId:s,onEscape:l,ref:u}){let d=G.useRef(!1),{users:f,groups:p}=g(),{t:m}=h(),_=A(),v=G.useRef(null),{maxHeight:y}=X({elementRef:v,maxViewportPercentage:70,margin:a.length?73:16}),b=ke(e=>{f.fetchPage({query:e}),p.fetchPage({query:e})},250,void 0,{leading:!0}),x=G.useCallback(e=>({id:e,name:e,avatarUrl:``,color:ee(e),initial:e[0].toUpperCase(),email:m(`Invite to workspace`)}),[m]),S=G.useMemo(()=>{let a=(e?f.notInDocument(e.id,i).filter(e=>n||e.id!==_.id):t?f.notInCollection(t.id,i):f.activeOrInvited).filter(e=>!e.isSuspended&&(!r||e.isAdmin||e.isMember));return r?a:(N(i)&&!f.getByEmail(i)&&a.push(x(i)),[...e?p.notInDocument(e.id,i):t?p.notInCollection(t.id,i):[],...a])},[x,f,f.activeOrInvited,p,p.orderedData,e?.id,e?.members,t?.id,_.id,n,r,i,m]),C=G.useMemo(()=>a.map(e=>N(e)?x(e):f.get(e)??p.get(e)).filter(Boolean),[f,p,x,a]);G.useEffect(()=>{b(i)},[i,b]);function w(e){return e instanceof te?{title:e.name,subtitle:(0,K.jsx)(`span`,{onClick:ue,children:(0,K.jsx)(q,{group:e,children:(0,K.jsx)(Me,{children:m(`{{ count }} member`,{count:e.memberCount})})})}),image:(0,K.jsx)(de,{group:e})}:{title:e.name,subtitle:e.email?e.email:e.isViewer?m(`Viewer`):m(`Editor`),image:(0,K.jsx)(F,{model:e,size:P.Medium})}}let T=S.length===0,E=T&&!!i,D=new Set(a),O=S.filter(e=>!D.has(e.id)),{isFetching:k}=f.fetchPage.query({query:i});return k&&T&&d.current?(0,K.jsx)(z,{}):(d.current=!1,(0,K.jsx)(Ne,{ref:v,hiddenScrollbars:!0,style:{maxHeight:y},children:(0,K.jsx)(I,{ref:u,onEscape:l,"aria-label":m(`Suggestions for invitation`),items:c(C,O),children:()=>[...C.map(e=>(0,K.jsx)(Ae,{keyboardNavigation:!0,...w(e),onClick:()=>s(e.id),onKeyDown:t=>{t.key===`Enter`&&(t.preventDefault(),t.stopPropagation(),s(e.id))},actions:(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Q,{}),(0,K.jsx)($,{})]})},e.id)),C.length>0&&(O.length>0||E)&&(0,K.jsx)(je,{},`separator`),...O.map(e=>(0,K.jsx)(B,{keyboardNavigation:!0,...w(e),onClick:()=>o(e.id),onKeyDown:t=>{t.key===`Enter`&&(t.preventDefault(),t.stopPropagation(),o(e.id))},actions:(0,K.jsx)(V,{})},e.id)),E&&(0,K.jsx)(re,{style:{marginTop:22},children:m(`No matches`)},`empty`)]})}))}),Q=a(W.CheckmarkIcon)`
  color: ${v(`accent`)};
`,$=a(W.CloseIcon)`
  display: none;
`,Ae=a(B)`
  &: ${_} {
    ${Q} {
      display: none;
    }

    ${$} {
      display: block;
    }
  }
`,je=a.div`
  border-top: 1px dashed ${v(`divider`)};
  margin: 12px 0;
`,Me=a(U)`
  color: ${v(`textTertiary`)};
  &:hover {
    text-decoration: underline;
  }
`,Ne=a(j)`
  padding: 12px 24px;
  margin: -12px -24px;
`;function Pe({count:e=1}){return(0,K.jsx)(ne,{delay:500,children:(0,K.jsx)(D,{children:u(e,e=>(0,K.jsx)(B,{image:(0,K.jsx)(R,{width:P.Medium,height:P.Medium}),title:(0,K.jsx)(R,{maxWidth:50,minWidth:30,height:14,style:{marginTop:4,marginBottom:4}}),subtitle:(0,K.jsx)(R,{maxWidth:75,minWidth:50,height:12,style:{marginBottom:4}})},e))})})}var Fe=s(function({share:e,onUpdate:t}){let{t:n}=h(),r=i(),a=le(),o=se(e);return!e?.published||!e.expiresAt||!e.isExpired?null:(0,K.jsxs)(Y,{role:`status`,children:[(0,K.jsx)(J,{color:r.textTertiary}),(0,K.jsxs)(C,{type:`tertiary`,size:`xsmall`,children:[n(`This link expired on {{ date }} and can no longer be accessed.`,{date:d(new Date(e.expiresAt),`MMM dd, yyyy`,{locale:f(a)})}),o.update&&(0,K.jsxs)(K.Fragment,{children:[` `,(0,K.jsx)(Ie,{type:`button`,onClick:t,children:n(`Update expiry`)})]})]})]})}),Ie=a(U)`
  font: inherit;
  color: ${v(`textSecondary`)};
  text-decoration: underline;
`;export{De as a,be as c,Y as d,J as f,q as g,Se as h,X as i,_e as l,ge as m,Pe as n,we as o,ye as p,Z as r,Ce as s,Fe as t,ve as u};