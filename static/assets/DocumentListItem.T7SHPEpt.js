import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{a as n,l as r,o as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{t as o}from"./useTranslation.BGtxQGIs.js";import{t as s}from"./dist.CfawVbht.js";import{T as c,t as l}from"./vendor-react.Dqadvo43.js";import{t as u}from"./lib.D-LW0i8N.js";import{t as d}from"./breakpoint.B4tC4E7T.js";import{t as f}from"./EventBoundary.ByJ3oIDY.js";import{t as p}from"./Icon.CXPqG3Ps.js";import{o as m,s as h}from"./styles.cFejLbLY.js";import{n as g}from"./UserHoverCard.CSDdvz5s.js";import{n as _}from"./ModelSelectionContext.De0CPMt6.js";import{t as v}from"./DocumentMeta.BMjU13A_.js";import{t as y}from"./Flex.Bv3wkDiz.js";import{t as b}from"./Highlight.CXMHd2cF.js";import{t as x}from"./NudeButton.BHRqp1aY.js";import{n as S,r as ee}from"./DocumentSelectionToolbar.CLydEBkT.js";import{r as te,t as ne}from"./Tooltip.Cokrmf9l.js";import{i as re}from"./Avatar.lCo3UjQm.js";import{t as ie}from"./useCurrentUser.P9oYdQB3.js";import{t as ae}from"./usePolicy.DQ9nYoUS.js";import{t as oe}from"./useLocationSidebarContext.dyMRMdsC.js";import{n as se,t as ce}from"./DocumentMenu.BgVC8fgM.js";import{u as le}from"./routeHelpers.orvlUwhp.js";import{F as ue,Y as C,r as w,st as T}from"./useRecentDocumentActions.D3lUAaGc.js";import{c as E}from"./Button.CzFKK27X.js";import{t as D}from"./ContextMenu.3JJ-21gc.js";import{t as O}from"./useRovingTabIndex.B5aCHmI8.js";import{t as k}from"./useClickIntent.DndviLIr.js";import{c as A}from"./scenes.B0-xlwkp.js";var j=e(r()),M=u(),N=c(),P=/<b\b[^>]*>(.*?)<\/b>/gi;function F(e){return e.replace(new RegExp(P.source),`$1`)}function I(e){let{t}=o(),n=ie(),r=i(),a=oe(),[c,l,u]=re(),[d,f]=j.useState(!1),m=te(),h=_(),b=j.useRef(null),x=j.useRef(!1),S=j.useRef(null);e.ref&&(S=e.ref);let{focused:I,...W}=O(S,!1),{handleMouseEnter:pe,handleMouseLeave:me}=k(A),{document:G,showParentDocuments:he,showCollection:K,showPublished:ge,showDraft:_e=!0,highlight:q,context:ve,ref:ye,...be}=e,xe=!!q&&!!G.title.toLowerCase().includes(q.toLowerCase()),Se=!G.isArchived,Ce=ae(G.id),J=!!h&&!!Ce.update,Y=h?.isSelected(G.id)??!1,X=J&&((h?.isActive??!1)||Y),Z=e=>J&&!!b.current?.contains(e.target),we=e=>{h&&Z(e)?(e.preventDefault(),e.shiftKey?h.selectRange(G.id):h.toggle(G.id)):W.onClick?.(e)},Te=e=>{e.shiftKey&&Z(e)&&e.preventDefault()},Ee=se(G),De=ue({document:G,user:n,currentContext:a}),Oe=w({documentId:G.id}),[{isDragging:ke},Q]=C(G.asNavigationNode,0,G,!1),Ae=j.useMemo(()=>s([S,Q]),[S,Q]);j.useLayoutEffect(()=>{d&&x.current&&(S.current?.focus(),x.current=!1)},[d]);let je=e=>{e.pointerType===`mouse`&&f(!0)},Me=e=>{!d&&e.target===e.currentTarget&&e.target.matches(`:focus-visible`)&&(x.current=!0,f(!0))},$=(0,N.jsxs)(H,{ref:Ae,dir:G.dir,$isStarred:G.isStarred,$isDragging:ke,$menuOpen:c,$selectable:J,to:{pathname:le(G),search:q?`?q=${encodeURIComponent(q)}`:void 0,state:{title:G.displayTitle,sidebarContext:De}},...be,...W,onClick:we,onMouseDown:Te,onPointerEnter:je,onMouseEnter:pe,onMouseLeave:me,onFocusCapture:Me,children:[(0,N.jsxs)(y,{gap:4,auto:!0,children:[(0,N.jsxs)(L,{ref:b,children:[J&&(0,N.jsx)(z,{role:`checkbox`,"aria-checked":Y,"aria-label":t(`Select`),$checked:Y,$visible:X,tabIndex:-1,children:Y&&(0,N.jsx)(M.CheckmarkIcon,{size:16})}),(0,N.jsx)(R,{$dimmed:X,children:G.icon?(0,N.jsx)(p,{value:G.icon,color:G.color??void 0,initial:G.initial}):(0,N.jsx)(T,{empty:G.isEmpty,color:r.textSecondary})})]}),(0,N.jsxs)(B,{children:[(0,N.jsxs)(U,{dir:G.dir,children:[(0,N.jsx)(de,{text:G.displayTitle,highlight:q,dir:G.dir}),G.isBadgedNew&&G.createdBy?.id!==n.id&&(0,N.jsx)(g,{yellow:!0,children:t(`New`)}),G.isDraft&&_e&&(d?(0,N.jsx)(ne,{content:t(`Only visible to you`),children:(0,N.jsx)(g,{children:t(`Draft`)})}):(0,N.jsx)(g,{children:t(`Draft`)})),Se&&!m&&(0,N.jsx)(ee,{document:G,tooltipDisabled:!d})]}),!xe&&(0,N.jsx)(fe,{text:ve,highlight:q?P:void 0,processResult:F}),(0,N.jsx)(v,{document:G,showCollection:K,showPublished:ge,showParentDocuments:he,showLastViewed:!0,ownerIds:K?G.allOwnerIds:G.ownerIds})]})]}),(0,N.jsx)(V,{children:d&&(0,N.jsx)(ce,{document:G,onOpen:l,onClose:u})})]});return(0,N.jsx)(E,{value:{activeModels:Ee},children:d?(0,N.jsx)(D,{action:Oe,ariaLabel:t(`Document options`),onOpen:l,onClose:u,children:$}):$})}var L=a.div`
  position: relative;
  flex-shrink: 0;
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  width: 24px;
  /* Hug the icon rather than stretching to the height of the item, so that only
  clicks landing on the icon itself begin a selection – the remainder of the
  item navigates. */
  align-self: flex-start;
`,R=a.span`
  display: flex;
  transition: opacity 100ms ease;
  opacity: ${e=>+!e.$dimmed};
`,z=a(x)`
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  border: 2px solid ${h(`inputBorder`)};
  color: ${e=>e.theme.accentText};
  opacity: ${e=>+!!e.$visible};
  transition:
    opacity 100ms ease,
    background 100ms ease,
    border-color 100ms ease;

  ${e=>e.$checked&&n`
      background: ${e.theme.accent};
      border-color: ${e.theme.accent};
    `}
`,B=a.div`
  flex-grow: 1;
  flex-shrink: 1;
  min-width: 0;
`,V=a(f)`
  display: none;
  align-items: center;
  margin: 8px;
  flex-shrink: 0;
  flex-grow: 0;
  color: ${h(`textSecondary`)};

  ${x}:${m},
  ${x}[aria-expanded= "true"] {
    background: ${h(`sidebarControlHoverBackground`)};
  }

  ${d(`tablet`)`
    display: flex;
  `};
`,H=a(l)`
  display: flex;
  align-items: center;
  margin: 10px -8px;
  padding: 6px 8px;
  border-radius: 8px;
  max-height: 50vh;
  cursor: var(--pointer);
  transition: opacity 250ms ease;
  opacity: ${e=>e.$isDragging?.1:1};

  &:focus-visible {
    outline: none;
  }

  ${V} {
    opacity: 0;
  }

  ${S} {
    opacity: ${e=>e.$isStarred?`1 !important`:0};
  }

  &:${m},
  &:active,
  &:focus,
  &:focus-within {
    background: ${h(`listItemHoverBackground`)};

    ${V} {
      opacity: 1;
    }

    ${S} {
      opacity: 0.5;

      &:${m} {
        opacity: 1;
      }
    }
  }

  /* Revealing the checkbox is a hover affordance only – on touch devices the
  equivalent states (active, focus) are triggered by tapping the item to
  navigate, which makes an item appear selected when it is not. There, the
  checkbox appears once a selection is underway. */
  @media (hover: hover) {
    &:hover,
    &:focus,
    &:focus-within {
      ${e=>e.$selectable&&n`
          ${z} {
            opacity: 1;
          }

          ${R} {
            opacity: 0;
          }
        `}
    }
  }

  ${e=>e.$menuOpen&&n`
      background: ${h(`listItemHoverBackground`)};

      ${V} {
        opacity: 1;
      }

      ${S} {
        opacity: 0.5;
      }
    `}
`,U=a.span`
  display: flex;
  justify-content: ${e=>e.rtl?`flex-end`:`flex-start`};
  align-items: center;
  margin-top: 0;
  margin-bottom: 0.1em;
  white-space: nowrap;
  color: ${h(`text`)};
  font-family: ${h(`fontFamily`)};
  font-weight: 500;
  font-size: 18px;
  line-height: 1.2;
  gap: 4px;
`,de=a(b)`
  max-width: 90%;
  overflow: hidden;
  text-overflow: ellipsis;
`,fe=a(b)`
  display: block;
  color: ${h(`textSecondary`)};
  font-size: 15px;
  margin-top: -0.25em;
  margin-bottom: 0.25em;
  max-height: 90px;
  overflow: hidden;
`,W=t(I);export{W as t};