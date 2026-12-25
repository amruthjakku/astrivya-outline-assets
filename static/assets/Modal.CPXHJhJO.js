import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{t as n}from"./lib.D-LW0i8N.js";import{l as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{t as a}from"./useTranslation.BGtxQGIs.js";import{t as o}from"./breakpoint.B4tC4E7T.js";import{s,t as c}from"./styles.cFejLbLY.js";import{t as l}from"./Flex.Bv3wkDiz.js";import{t as u}from"./depths.BSzLF5GV.js";import{t as d}from"./NudeButton.BHRqp1aY.js";import{t as f}from"./Scrollable.UC9DGBVB.js";import{t as p}from"./Text.Dss-IlXm.js";import{r as m,t as h}from"./Tooltip.Cokrmf9l.js";import{t as g}from"./usePrevious.BHWL83Tr.js";import{o as _,r as v}from"./animations.DPKHaCx7.js";import{t as y}from"./Desktop.DX8P80Kx.js";import{t as b}from"./ErrorBoundary.CDBn7aXJ.js";import{a as x,o as S,r as C,s as w,t as T}from"./dist.Bw84GEsE.js";import{n as E}from"./DialogContext.BYvUFzXR.js";import{n as D}from"./events.Br63k2Vy.js";import{T as O}from"./vendor-react.Dqadvo43.js";var k=n(),A=e(r()),j=O(),M=({children:e,isOpen:t,title:n,style:r,width:i,height:o,onRequestClose:s})=>{let c=g(t),l=m(),{t:u}=a(),f=n??u(`Untitled`),_=E(),v=A.useCallback(()=>{_.setAnimating(!1),s()},[_,s]);return!t&&!c?null:(0,j.jsx)(T,{open:t,onOpenChange:e=>!e&&v(),children:(0,j.jsxs)(S,{children:[(0,j.jsx)(P,{}),(0,j.jsx)(F,{onEscapeKeyDown:v,onPointerDownOutside:v,"aria-describedby":void 0,children:l?(0,j.jsxs)(I,{children:[(0,j.jsx)(L,{children:(0,j.jsxs)(z,{onClick:D,column:!0,children:[(0,j.jsx)(w,{asChild:!0,children:(0,j.jsx)(p,{size:`xlarge`,weight:`bold`,children:f})}),(0,j.jsx)(b,{children:e})]})}),(0,j.jsx)(B,{onClick:v,children:(0,j.jsx)(k.CloseIcon,{size:32})}),(0,j.jsxs)(V,{onClick:v,children:[(0,j.jsx)(k.BackIcon,{size:32}),(0,j.jsxs)(p,{children:[u(`Back`),` `]})]})]}):(0,j.jsx)(U,{$width:i,$height:o,children:(0,j.jsxs)(z,{onClick:D,style:{maxHeight:o?N(o):`65vh`},column:!0,reverse:!0,children:[(0,j.jsx)(R,{style:r,topShadow:!0,overflow:_.animating?`hidden`:void 0,onAnimationEnd:()=>_.setAnimating(!1),children:(0,j.jsx)(b,{component:`div`,children:e})}),(0,j.jsxs)(H,{children:[(0,j.jsx)(w,{asChild:!0,children:(0,j.jsx)(p,{size:`large`,children:f})}),(0,j.jsx)(h,{content:u(`Close`),shortcut:`Esc`,children:(0,j.jsx)(d,{onClick:v,"aria-label":u(`Close`),children:(0,j.jsx)(k.CloseIcon,{})})})]})]})})})]})})},N=e=>`min(${typeof e==`number`?`${e}px`:e}, 90vh)`,P=i(x)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${e=>e.theme.modalBackdrop} !important;
  z-index: ${u.overlay};
  animation: ${_} 200ms ease;
`,F=i(C)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: ${u.modal};
  display: flex;
  justify-content: center;
  align-items: flex-start;
  outline: none;
`,I=i.div`
  animation: ${v} 250ms ease;

  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: ${u.modal};
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background: ${s(`background`)};
  outline: none;
`,L=i(f)`
  width: 100%;
  padding: 8vh 12px;

  ${o(`tablet`)`
    padding: 13vh 2rem 2rem;
  `};
`,R=i(f)`
  padding: 8px 24px 24px;
`,z=i(l)`
  width: 640px;
  max-width: 100%;
  position: relative;
  margin: 0 auto;
`,B=i(d)`
  position: absolute;
  display: block;
  top: 0;
  right: 0;
  margin: 12px;
  opacity: 0.75;
  color: ${s(`text`)};
  width: auto;
  height: auto;

  &:hover {
    opacity: 1;
  }

  ${o(`tablet`)`
    display: none;
  `};
`,V=i(d)`
  position: absolute;
  display: none;
  align-items: center;
  top: ${y.hasInsetTitlebar()?`3rem`:`2rem`};
  left: 2rem;
  opacity: 0.75;
  color: ${s(`text`)};
  font-weight: 500;
  width: auto;
  height: auto;

  &:hover {
    opacity: 1;
  }

  ${o(`tablet`)`
    display: flex;
  `};
`,H=i(l)`
  color: ${s(`textSecondary`)};
  align-items: center;
  justify-content: space-between;
  font-weight: 600;
  padding: 24px 24px 12px;
  flex-shrink: 0;
  gap: 8px;

  // Allows a long title to wrap or truncate instead of pushing out the close
  // button
  > :first-child {
    min-width: 0;
  }

  > :last-child {
    flex-shrink: 0;
  }
`,U=i.div`
  animation: ${v} 250ms ease;

  // Move taller modals up so that they remain within the viewport.
  margin-top: ${e=>e.$height?`min(25vh, calc(95vh - ${N(e.$height)}))`:`25vh`};
  margin-right: auto;
  margin-bottom: auto;
  margin-left: auto;
  width: 75vw;
  min-width: 350px;
  max-width: ${e=>e.$width||`450px`};
  max-height: ${e=>e.$height?N(e.$height):`70vh`};
  z-index: ${u.modal};
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background: ${s(`modalBackground`)};
  box-shadow: ${s(`modalShadow`)};
  ${c(10)}
  outline: none;

  ${d} {
    &:hover,
    &[aria-expanded="true"] {
      background: ${s(`sidebarControlHoverBackground`)};
    }
    vertical-align: middle;
  }

  ${H} {
    align-items: start;
  }
`,W=t(M);export{W as default};