import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{s as t}from"./vendor-framer-motion.ELwZ54ba.js";import{r as n}from"./mobxreact.esm.DU7OAG4b.js";import{l as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{t as a}from"./useTranslation.BGtxQGIs.js";import{T as o,p as s}from"./vendor-react.Dqadvo43.js";import{p as c}from"./constants.DcFoqcYx.js";import{t as l}from"./ButtonSmall.CZXBjyNy.js";import{n as u}from"./DocumentContext.DBJMQpmt.js";import{t as d}from"./Empty.BlhB5f1R.js";import{n as f}from"./Fade.CP0-Qlju.js";import{t as p}from"./Flex.Bv3wkDiz.js";import{t as m}from"./Scrollable.UC9DGBVB.js";import{t as ee}from"./ArrowIcon.ChnjZVrs.js";import{n as h}from"./context.C-GuriRK.js";import{t as g}from"./useCurrentUser.P9oYdQB3.js";import{t as _}from"./useFocusedComment.SZJOHJTE.js";import{t as v}from"./useKeyDown.DUKL7t6J.js";import{n as y}from"./usePersistedState.DcOFjR2P.js";import{t as b}from"./usePolicy.DQ9nYoUS.js";import{t as te}from"./useQuery.Du3BYflk.js";import{t as ne}from"./useStores.DXwAR4yJ.js";import{t as x}from"./types.DPenDmzg.js";import{n as S,t as C}from"./CommentThread.Sa4ywelR.js";import{s as w}from"./styles.cFejLbLY.js";import{t as T}from"./InputSelect.MC2far6H.js";import{t as E}from"./SidebarLayout.D8C8-_GI.js";import{r as D}from"./Tooltip.Cokrmf9l.js";var O=e(r()),k=o(),re=({viewingResolved:e,onChange:t})=>{let{t:n}=a(),r=g(),i=r.getPreference(c.SortCommentsByOrderInDocument)?x.OrderInDocument:x.MostRecent,o=e?`resolved`:i,s=O.useCallback(e=>{e!==`resolved`&&e!==i&&r.savePreference(c.SortCommentsByOrderInDocument,e===x.OrderInDocument),t?.(e)},[r,t,i]),l=O.useMemo(()=>[{type:`item`,label:n(`Most recent`),value:x.MostRecent},{type:`item`,label:n(`Order in doc`),value:x.OrderInDocument},{type:`separator`},{type:`item`,label:n(`Resolved`),value:`resolved`}],[n]);return(0,k.jsx)(A,{options:l,value:o,onChange:s,label:n(`Sort comments`),labelHidden:!0,borderOnHover:!0})},A=i(T)`
  color: ${w(`textSecondary`)};
`;function j(){let{ui:e,comments:n,documents:r}=ne(),{pane:i}=h(),o=g(),{editor:l,isEditorInitialized:d,setFocusedCommentId:S}=u(),{t:w}=a(),T=s(),A=r.get(T.params.documentSlug),j=_(),L=b(A),R=D(),z=te(),[B,V]=(0,O.useState)(z.get(`resolved`)!==null||j?.isResolved||!1),H=(0,O.useRef)(null),U=(0,O.useRef)(0),W=(0,O.useRef)(!0),[G,K]=(0,O.useState)(!1);v(`Escape`,()=>A&&e.setRightSidebar(null,i)),(0,O.useEffect)(()=>{j&&j.isResolved!==B&&V(j.isResolved)},[j,B]);let[q,J]=y(`draft-${A?.id}-new`,void 0),Y=o.getPreference(c.SortCommentsByOrderInDocument)?{type:x.OrderInDocument,referencedCommentIds:l?.getComments().map(e=>e.id)??[]}:{type:x.MostRecent},X=A?B?n.resolvedThreadsInDocument(A.id,Y):n.unresolvedThreadsInDocument(A.id,Y):[],Z=X.length>0,Q=()=>{H.current&&H.current.scrollTo({top:H.current.scrollHeight})},ie=()=>{if(H.current){let e=H.current.scrollHeight,t=H.current.scrollTop,n=H.current.clientHeight;W.current=Math.abs(e-(t+n))<=50,W.current&&K(!1)}},$=(0,O.useRef)(null);(0,O.useEffect)(()=>{let e=!!(A&&d),t=`${A?.id}:${e}:${Y.type}:${B}`,n=$.current!==t;$.current=t,n&&e&&Y.type===x.MostRecent&&!B&&Q()},[Y.type,A,d,B]),(0,O.useEffect)(()=>{K(!1),Y.type===x.MostRecent&&!B&&X.length>U.current&&(W.current?Q():K(!0)),U.current=X.length},[Y.type,X.length,B]);let ae=!A||!d?null:(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(m,{id:`comments`,bottomShadow:!j,hiddenScrollbars:!0,topShadow:!0,ref:H,onScroll:ie,children:(0,k.jsxs)(P,{$hasComments:Z,children:[Z?X.map(e=>(0,k.jsx)(C,{comment:e,document:A,recessed:!!j&&j.id!==e.id,focused:j?.id===e.id},e.id)):(0,k.jsx)(N,{align:`center`,justify:`center`,auto:!0,children:(0,k.jsx)(M,{children:w(B?`No resolved comments`:`No comments yet`)})}),G&&(0,k.jsx)(f,{children:(0,k.jsx)(F,{onClick:Q,children:(0,k.jsxs)(p,{align:`center`,children:[w(`New comments`),`\xA0`,(0,k.jsx)(ee,{size:20})]})})})]})}),(0,k.jsx)(t,{initial:!1,children:(!j||R)&&L.comment&&!B&&(0,k.jsx)(I,{draft:q,onSaveDraft:J,documentId:A.id,placeholder:`${w(`Add a comment`)}…`,autoFocus:!1,animatePresence:!0,standalone:!0})})]});return(0,k.jsx)(E,{title:(0,k.jsxs)(p,{align:`center`,justify:`space-between`,gap:8,auto:!0,children:[(0,k.jsx)(`div`,{style:R?{padding:`0 8px`}:void 0,children:w(`Comments`)}),(0,k.jsx)(re,{viewingResolved:B,onChange:e=>{V(e===`resolved`)}})]}),onClose:()=>{e.setRightSidebar(null,i),S(null)},scrollable:!1,children:ae})}var M=i(d)`
  position: absolute;
  top: calc(50vh - 30px);
  transform: translateY(-50%);
`,N=i(p)`
  padding-bottom: 65px;
  height: 100%;
`,P=i.div`
  height: ${e=>e.$hasComments?`auto`:`100%`};
  padding-bottom: 60px;
`,F=i(l)`
  position: sticky;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0.8;
  border-radius: 12px;
  padding: 0 4px;

  &:hover {
    opacity: 1;
  }
`,I=i(S)`
  padding: 12px;
  padding-inline-end: 18px;
  padding-inline-start: 12px;
`,L=n(j);export{L as default};