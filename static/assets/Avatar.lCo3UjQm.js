import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{l as n,r}from"./vendor-styled.BwgTP6aH.js";import{l as i}from"./breakpoint.B4tC4E7T.js";import{s as a}from"./styles.cFejLbLY.js";import{t as o}from"./Flex.Bv3wkDiz.js";import{t as s}from"./Tooltip.Cokrmf9l.js";import{T as c}from"./vendor-react.Dqadvo43.js";var l=e(n());function u(e=!1){let[t,n]=(0,l.useState)(e);return[t,(0,l.useCallback)(()=>{n(!0)},[]),(0,l.useCallback)(()=>{n(!1)},[])]}var d=r(o)`
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;

  // Allows a parent to nudge the initials away from an edge that is masked off,
  // so they remain optically centered in the visible area.
  padding-right: var(--initials-inset, 0px);
  transition: padding-right 100ms;

  color: ${e=>i(e.color??e.theme.textTertiary)>.5?a(`black50`):a(`white75`)};
  background-color: ${e=>e.color??e.theme.textTertiary};
  width: ${e=>e.size}px;
  height: ${e=>e.size}px;
  flex-shrink: 0;

  // adjust font size down for each additional character
  font-size: ${e=>e.size/2-(e.content?.length??0)}px;
  font-weight: 500;
`,f=c(),p=function(e){return e[e.Small=16]=`Small`,e[e.Toast=18]=`Toast`,e[e.Medium=24]=`Medium`,e[e.Large=28]=`Large`,e[e.XLarge=32]=`XLarge`,e[e.XXLarge=48]=`XXLarge`,e[e.Upload=64]=`Upload`,e}({}),m=function(e){return e.Round=`round`,e.Square=`square`,e}({});function h(e){let{ref:t,model:n,style:r,variant:i=`round`,size:a=24,className:o,showTooltip:c,showHoverCard:l,src:p,alt:m,onClick:h,...v}=e,y=p||n?.avatarUrl,[b,x]=u(!1),S=n?.initial||(n?.name?n.name[0]:``).toUpperCase(),C=(0,f.jsx)(g,{ref:t,style:r,$variant:i,$size:a,className:o,...v,children:y&&!b?(0,f.jsx)(_,{onError:x,onClick:h,src:y,alt:m,size:a}):(0,f.jsx)(d,{color:n?.color,onClick:h,"aria-label":m,size:a,children:n?S:null})});return c?(0,f.jsx)(s,{content:m||n?.name||``,children:C}):C}var g=r.div`
  position: relative;
  user-select: none;
  flex-shrink: 0;
  border-radius: ${e=>e.$variant===`round`?`50%`:`${e.$size/8}px`};
  overflow: hidden;
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
`,_=r.img`
  display: block;
  width: ${e=>e.size}px;
  height: ${e=>e.size}px;
`,v=t(h);export{u as i,m as n,v as r,p as t};