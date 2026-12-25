import{i as e,t}from"./rolldown-runtime.9C0vUP4u.js";import{a as n,l as r,n as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{T as o,d as s,i as c,u as l}from"./vendor-react.Dqadvo43.js";import{n as u}from"./context.C-GuriRK.js";import{i as d}from"./useLastVisitedPath.JINCTb-g.js";import{t as f}from"./useStores.DXwAR4yJ.js";import{A as p,D as m,E as ee,b as h,l as g,t as _,w as v}from"./Button.CzFKK27X.js";import{r as y}from"./mobxreact.esm.DU7OAG4b.js";import{n as b,r as x}from"./error.DaUZLXtX.js";import{t as te}from"./ProsemirrorDataHelper.VjKn5jkM.js";import{s as ne}from"./stores.COc80eYJ.js";import{t as S}from"./useTranslation.BGtxQGIs.js";import{t as C}from"./Flex.6xf0Rwri.js";import{t as w}from"./Empty.BlhB5f1R.js";import{t as T}from"./Heading.DKGYuHJ5.js";import{t as E}from"./Notice.C3cCoR6e.js";import{t as D}from"./Scene.IRW3Wk77.js";import{n as re}from"./routeHelpers.Bd4TYKXs.js";import{r as O}from"./navigation.B9AqaRVp.js";import{t as k}from"./HStack.DE7_MFnG.js";import{t as A}from"./VStack.CFNKNw_z.js";import{t as j}from"./depths.BSzLF5GV.js";import{a as M,o as ie,s as N,t as P}from"./Document.M6GHiKcP.js";import{c as ae,n as oe,o as se,s as ce,t as F}from"./ApiClient.DkHbZk_J.js";import{t as I}from"./Error404.WMR2SA-D.js";import{s as L}from"./CustomEmoji.D1t5IEP4.js";import{t as R}from"./Trans.xJtaKMMA.js";import{n as z}from"./Icon.CXPqG3Ps.js";import{s as B}from"./styles.cFejLbLY.js";import{t as le}from"./CenteredContent.B30VW1_M.js";import{n as ue}from"./PageTitle.9DV2C338.js";import{n as V}from"./DocumentContext.DBJMQpmt.js";import{t as de}from"./useCurrentTeam.BM_k9PWe.js";import{t as H}from"./useCurrentUser.P9oYdQB3.js";import{t as fe}from"./usePolicy.DQ9nYoUS.js";import{t as pe}from"./useQuery.Du3BYflk.js";import{c as me}from"./scenes.B0-xlwkp.js";import{t as U}from"./Logger.PF3NqZTG.js";import{D as he}from"./routeHelpers.orvlUwhp.js";import{i as ge}from"./DocumentTitle.kZLTTk8D.js";import{t as _e}from"./useConsumeQueryParam.CgrXF7ah.js";import{o as ve}from"./urls.B3AHE0mB.js";import{p as ye}from"./constants.DcFoqcYx.js";import{y as be}from"./useRecentDocumentActions.D3lUAaGc.js";import{t as W}from"./Flex.Bv3wkDiz.js";import{t as xe}from"./useKeyDown.DUKL7t6J.js";import{t as Se}from"./isTextInput.Dxwdp46i.js";import{t as Ce}from"./lib.D-LW0i8N.js";import{t as G}from"./breakpoint.B4tC4E7T.js";import{a as we,i as Te,n as Ee,o as De,t as Oe}from"./CloseEvents.B0-Ee_dx.js";import{n as K}from"./Fade.CP0-Qlju.js";import{t as q}from"./NudeButton.BHRqp1aY.js";import{t as J}from"./Tooltip.Cokrmf9l.js";import{t as Y}from"./Text.Dss-IlXm.js";import{t as ke}from"./useFormatNumber.BOkD3pjd.js";import{t as Ae}from"./useEventListener.DWpPMKe4.js";import{n as je}from"./useTextStats.DubI4oJe.js";import{o as Me}from"./validations.Bh5AmdVV.js";import{t as Ne}from"./ProsemirrorHelper.BTcVvuHm.js";var X=e(r()),Z=o(),Pe=()=>{let e=s(),{t}=S(),n=e.state?.title??t(`Payment Required`);return(0,Z.jsxs)(D,{title:n,children:[(0,Z.jsx)(T,{children:n}),(0,Z.jsx)(C,{style:{maxWidth:500},column:!0,children:(0,Z.jsx)(w,{size:`large`,children:(0,Z.jsx)(E,{children:`This document cannot be viewed with the current edition. Please upgrade to a paid license to restore access.`})})})]})},Fe=({documentId:e})=>{let{t}=S(),n=s(),r=l(),[i,a]=(0,X.useState)(!1),[o,c]=(0,X.useState)(!1),[u,d]=(0,X.useState)(!!e);(0,X.useEffect)(()=>{e&&(async()=>{try{let t=await F.post(`/accessRequests.info`,{documentId:e});c(t?.data?.status===`pending`)}catch{}finally{d(!1)}})()},[e]);let f=(0,X.useCallback)(async()=>{if(!(!e||i||o)){a(!0);try{await F.post(`/accessRequests.create`,{documentId:e}),c(!0),v.success(t(`Access request sent`))}catch(e){v.error(b(e))}finally{a(!1)}}},[e,t,o,i]),p=(0,X.useCallback)(()=>r.goBack(),[r]);return u?(0,Z.jsx)(N,{location:n}):(0,Z.jsxs)(D,{title:t(`No access to this doc`),children:[(0,Z.jsx)(T,{children:t(`No access to this doc`)}),(0,Z.jsxs)(A,{spacing:20,style:{maxWidth:500},align:`initial`,children:[o?(0,Z.jsxs)(w,{size:`large`,children:[t(`Your request to access this document has been sent. You will be notified once access is granted.`),` `]}):(0,Z.jsx)(w,{size:`large`,children:t(`It doesn’t look like you have permission to access this document. You can request access.`)}),(0,Z.jsxs)(k,{gap:8,children:[e&&(0,Z.jsx)(_,{onClick:f,disabled:i||o,neutral:i||o,children:t(o?`Access requested`:i?`Requesting…`:`Request access`)}),(0,Z.jsx)(_,{action:O,hideIcon:!0,neutral:!!e,children:t(`Home`)}),(0,Z.jsx)(_,{onClick:p,neutral:!0,children:t(`Go back`)})]})]})]})},Q=t((e=>{Object.defineProperty(e,"__esModule",{value:!0});var t=`fas`,n=`face-frown`,r=512,i=512,a=[9785,`frown`],o=`f119`,s=`M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm90.6-113.9c-20.4-28-53.4-46.1-90.6-46.1s-70.2 18.1-90.6 46.1c-7.8 10.7-22.8 13.1-33.5 5.3s-13.1-22.8-5.3-33.5C155.7 330 202.8 304 256 304s100.3 26 129.4 65.9c7.8 10.7 5.4 25.7-5.3 33.5s-25.7 5.4-33.5-5.3zM144 208a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm192-32a32 32 0 1 1 0 64 32 32 0 1 1 0-64z`;e.definition={prefix:t,iconName:n,icon:[r,i,a,o,s]},e.faFaceFrown=e.definition,e.prefix=t,e.iconName=n,e.width=r,e.height=i,e.ligatures=a,e.unicode=o,e.svgPathData=s,e.aliases=a}))(),Ie=()=>{let{t:e}=S();return(0,Z.jsxs)(le,{children:[(0,Z.jsx)(ue,{title:e(`Something went wrong`)}),(0,Z.jsxs)(Ve,{children:[(0,Z.jsx)(z,{"aria-hidden":!0,children:(0,Z.jsxs)(He,{children:[(0,Z.jsx)(L,{icon:Q.faFaceFrown}),(0,Z.jsx)(Ue,{children:(0,Z.jsx)(L,{icon:Q.faFaceFrown})}),(0,Z.jsx)(Ue,{$reverse:!0,children:(0,Z.jsx)(L,{icon:Q.faFaceFrown})})]})}),e(`Something went wrong`)]}),(0,Z.jsxs)(A,{spacing:20,style:{maxWidth:500},align:`initial`,children:[(0,Z.jsx)(w,{size:`large`,children:(0,Z.jsx)(R,{children:`Sorry, an unknown error occurred loading the page. Please try again or contact support if the issue persists.`})}),(0,Z.jsx)(k,{children:(0,Z.jsx)(_,{action:O,neutral:!0,hideIcon:!0,children:e(`Home`)})})]})]})},Le=`rgba(255, 0, 80, 0.75)`,Re=`rgba(0, 220, 255, 0.75)`,ze=i`
  0%, 88%, 100% {
    transform: none;
  }
  89% {
    transform: translate(-2px, 1px) skewX(10deg);
  }
  91% {
    transform: translate(2px, -1px) skewX(-6deg);
  }
  93% {
    transform: translate(-1px, 0);
  }
  95% {
    transform: none;
  }
`,Be=i`
  0%, 88%, 100% {
    clip-path: inset(100% 0 0 0);
    transform: none;
  }
  89% {
    clip-path: inset(10% 0 65% 0);
    transform: translate(-4px, 0);
  }
  90% {
    clip-path: inset(55% 0 20% 0);
    transform: translate(4px, 0);
  }
  91.5% {
    clip-path: inset(30% 0 45% 0);
    transform: translate(-3px, 0);
  }
  93% {
    clip-path: inset(75% 0 5% 0);
    transform: translate(3px, 0);
  }
  94.5% {
    clip-path: inset(0 0 85% 0);
    transform: translate(-2px, 0);
  }
  96% {
    clip-path: inset(100% 0 0 0);
    transform: none;
  }
`,Ve=a(T)`
  position: relative;
`,He=a.span`
  position: relative;
  display: flex;
  animation: ${ze} 4s steps(1, end) infinite;

  svg {
    width: 27px;
    height: 27px;
  }
`,Ue=a.span`
  position: absolute;
  inset: 0;
  display: flex;
  background: ${B(`background`)};
  clip-path: inset(100% 0 0 0);
  pointer-events: none;
  animation: ${Be} 4s steps(1, end) infinite;

  ${e=>e.$reverse?n`
          animation-delay: 0.05s;

          svg {
            filter: drop-shadow(2px 0 ${Re});
          }
        `:n`
          svg {
            filter: drop-shadow(-2px 0 ${Le});
          }
        `}
`,We=`suppressView`,Ge=3e3;function Ke(e){let{document:t,children:n}=e,r=(0,X.useRef)(null),i=ve(_e(We)),[a]=(0,X.useState)(()=>i?t.id:void 0);return(0,X.useEffect)(()=>{if(t.id!==a)return r.current=setTimeout(async()=>{let e=await t.view();e&&t.updateLastViewed(e)},Ge),()=>{r.current&&clearTimeout(r.current)}},[t,a]),n||null}function qe({match:e,children:t}){let{ui:n,views:r,shares:i,comments:a,documents:o,revisions:l,collections:d}=f(),p=de(),m=H(),{setDocument:h}=V(),[g,_]=X.useState(null),{revisionId:v,documentSlug:y}=e.params,b=o.get(e.params.documentSlug);b&&h(b);let S=v?l.get(v===`latest`?ne.latestId(b?.id):v):void 0,C=e.path===`/doc/:documentSlug([0-9a-zA-Z-_~]*-[a-zA-z0-9]{10,15})/edit`||e.path.startsWith(re()),w=C||!m?.separateEditMode,{isFocused:T}=u(),E=fe(b),D=s(),O=pe(),k=!E||Object.keys(E).length===0,A=X.useMemo(()=>!!b?.isJustCreated,[b?.id]);ge(),X.useEffect(()=>{me()},[]),X.useEffect(()=>{async function e(){try{await o.fetch(y,{force:k})}catch(e){_(x(e))}}e()},[n,o,k,y]);let j=X.useCallback(async(e,t)=>{try{e===`latest`?b?.id&&await l.fetchLatest(b.id):await l.fetch(e)}catch(e){t(e)}},[l,b?.id]);X.useEffect(()=>{_(null),v&&j(v,_)},[j,v]);let M=O.get(`compareTo`);X.useEffect(()=>{M&&j(M,e=>U.error(`Failed to fetch compareTo revision`,e))},[j,M]),X.useEffect(()=>{async function e(){if(b?.id&&!b?.isDeleted&&!v&&!A)try{await r.fetchPage({documentId:b.id})}catch(e){U.error(`Failed to fetch views`,x(e))}}e()},[b?.id,b?.isDeleted,v,r,A]);let P=b?.collectionId;X.useEffect(()=>{P&&d.fetch(P).then(e=>e.fetchDocuments()).catch(e=>U.error(`Failed to fetch collection documents`,x(e)))},[d,P]);let F=X.useCallback(async(e,t)=>{if(!b)throw Error(`Document not loaded yet`);return(await o.create({collectionId:t?void 0:b.collectionId,parentDocumentId:t?b.id:b.parentDocumentId,data:te.getEmpty(),...e},{publish:!b.isDraft||void 0})).path},[b,o]);if(X.useEffect(()=>{b&&T&&n.setActiveDocument(b)},[n,b,T]),X.useEffect(()=>{if(b){if(!k&&!E.update&&C){ee.push(b.path);return}E.read&&!b.isDeleted&&!v&&(p.commentingEnabled&&(!A||b.sourceMetadata?.originalDocumentId)&&a.fetchAll({documentId:b.id,limit:100,direction:`ASC`}),(!A||b.parentDocumentId)&&i.fetchOne({documentId:b.id}).catch(e=>{if(!(e instanceof se))throw e}))}},[E.read,E.update,b,C,a,p,i,v,k,A]),X.useEffect(()=>{b&&O.has(`present`)&&!n.presentationData&&n.setPresentingDocument(b)},[b,O,n]),g)return g instanceof ce?(0,Z.jsx)(ie,{}):g instanceof ae?(0,Z.jsx)(Pe,{}):g instanceof oe?(0,Z.jsx)(Fe,{documentId:y}):g instanceof se?(0,Z.jsx)(I,{}):(0,Z.jsx)(Ie,{});if(E.read===!1)return(0,Z.jsx)(I,{});if(!b||v&&!S)return(0,Z.jsx)(Z.Fragment,{children:(0,Z.jsx)(N,{location:D})});let L=he(e.url,b),R=E.update&&!b.isArchived&&!v,z=!w||!R;return(0,Z.jsxs)(Z.Fragment,{children:[D.pathname!==L&&(0,Z.jsx)(c,{to:{pathname:L,state:D.state,hash:D.hash}}),!S&&(0,Z.jsx)(Ke,{document:b}),(0,Z.jsx)(X.Fragment,{children:t({document:b,revision:S,abilities:E,readOnly:z,onCreateLink:F})},R?`edit`:`read`)]})}var Je=y(qe),$=Ce();function Ye(){let{multiplayerStatus:e,multiplayerErrorCode:t}=V(),{t:n}=S(),r={[Te.code]:{title:n(`Document is too large`),body:n(`This document has reached the maximum size and can no longer be edited`)},[Oe.code]:{title:n(`Authentication failed`),body:n(`Please try logging out and back in again`)},[Ee.code]:{title:n(`Authorization failed`),body:n(`You may have lost access to this document – try reloading`)},[De.code]:{title:n(`Too many users connected to document`),body:n(`Your edits will sync once other users leave the document`)},[we.code]:{title:n(`New version available`),body:n(`Please reload the page to update to the latest version`)}},i=t?r[t]:void 0;return e===`connecting`||e===`disconnected`?(0,Z.jsx)(J,{content:i?(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(`strong`,{children:i.title}),(0,Z.jsx)(`br`,{}),i.body]}):(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(`strong`,{children:n(`Server connection lost`)}),(0,Z.jsx)(`br`,{}),n(`Edits you make will sync once you’re online`)]}),side:`bottom`,children:(0,Z.jsx)(K,{children:(0,Z.jsxs)(Xe,{width:`auto`,children:[i?.title??n(`Offline`),(0,Z.jsx)($.DisconnectedIcon,{})]})})}):null}var Xe=a(q)`
  display: none;
  background: ${e=>e.theme.backgroundTertiary};
  color: ${e=>e.theme.textSecondary};
  font-size: 14px;
  font-weight: 500;
  padding-left: 6px;
  padding-right: 6px;

  ${G(`tablet`)`
    display: flex;
    gap: 4px;
    align-items: center;
  `};

  @media print {
    display: none;
  }
`,Ze=a.div`
  text-align: center;
`,Qe=y(Ye);function $e(){return window.getSelection()?.toString()??``}function et(){let[e,t]=(0,X.useState)($e);return Ae(`selectionchange`,()=>{t($e())},document),e}function tt(){let{t:e}=S(),{stats:t}=V(),n=et(),r=je(n),i=ke(),a=M(),o=n.length>0;return(0,Z.jsx)(nt,{gap:16,align:`center`,$hidden:a,children:o?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(Y,{type:`tertiary`,size:`xsmall`,children:e(`{{ number }} words selected`,{count:r.words,number:i(r.words)})}),(0,Z.jsx)(Y,{type:`tertiary`,size:`xsmall`,children:e(`{{ number }} characters selected`,{count:r.characters,number:i(r.characters)})})]}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(Y,{type:`tertiary`,size:`xsmall`,children:e(`{{ number }} words`,{count:t.words,number:i(t.words)})}),(0,Z.jsx)(Y,{type:`tertiary`,size:`xsmall`,children:e(`{{ number }} characters`,{count:t.characters,number:i(t.characters)})}),(0,Z.jsx)(Y,{type:`tertiary`,size:`xsmall`,children:e(`{{ number }} paragraphs`,{count:t.paragraphs,number:i(t.paragraphs)})}),t.readingTime>0&&(0,Z.jsx)(Y,{type:`tertiary`,size:`xsmall`,children:e(`{{ number }} minute read`,{number:i(t.readingTime)})})]})})}var nt=a(W)`
  display: none;
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
  background: ${B(`background`)};
  border-start-start-radius: 4px;
  padding-block: 6px 12px;
  padding-inline: 12px;
  transition: opacity 500ms ease-in-out;
  ${e=>e.$hidden&&`opacity: 0;`}

  ${G(`tablet`)`
    display: flex;
  `};

  @media print {
    display: none;
  }
`,rt=y(tt),it=({document:e})=>{let{t}=S();return Ne.toPlainText(e).length<Me.maxRecommendedLength?null:(0,Z.jsx)(J,{content:(0,Z.jsxs)(ot,{children:[(0,Z.jsx)(`strong`,{children:t(`Warning`)}),(0,Z.jsx)(`br`,{}),t(`This document is large, which may affect performance`)]}),children:(0,Z.jsx)(at,{children:(0,Z.jsx)(K,{children:(0,Z.jsx)($.WarningIcon,{})})})})},at=a(q)`
  display: none;

  ${G(`tablet`)`
    display: block;
  `};

  @media print {
    display: none;
  }
`,ot=a.div`
  text-align: center;
`,st=y(({document:e})=>{let t=!!H({rejectOnEmpty:!1})?.getPreference(ye.ShowDocumentStats)&&!e.isDeleted,n=g(),r=(0,X.useCallback)(t=>{if(e.isDeleted)return;let r=t.target;r instanceof Element&&Se(r)&&(t.preventDefault(),h(be,n))},[n,e.isDeleted]);return xe(`g`,r,{metaKey:!0,shiftKey:!0}),(0,Z.jsxs)(ct,{column:!0,align:`flex-end`,children:[(0,Z.jsxs)(lt,{align:`center`,gap:20,children:[(0,Z.jsx)(Qe,{}),(0,Z.jsx)(it,{document:e})]}),t&&(0,Z.jsx)(rt,{})]})}),ct=a(W)`
  position: sticky;
  bottom: 0;
  align-self: flex-end;
  margin-top: auto;
  padding-top: 12px;
  z-index: ${j.documentFooter};
`,lt=a(W)`
  margin-inline-end: 12px;
  margin-bottom: 12px;
`;function ut(e){let{ui:t}=f(),n=l(),{pane:r,isSplitView:i}=u(),{documentSlug:a}=e.match.params,o=e.location.pathname;d(o),(0,X.useEffect)(()=>()=>{i&&r!==p()||t.clearActiveDocument()},[t,i,r]),(0,X.useEffect)(()=>{e.location.state?.sidebarContext||n.replace(m(e.location,{state:{...e.location.state,sidebarContext:`collections`}}))},[e.location,n]);let s=a?a.split(`-`):[],c=s.length?s[s.length-1]:void 0;return(0,Z.jsx)(Je,{match:e.match,history:e.history,location:e.location,children:e=>(0,Z.jsx)(P,{...e,children:(0,Z.jsx)(st,{document:e.document})})},c)}export{ut as default};