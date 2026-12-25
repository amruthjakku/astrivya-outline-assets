import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{Y as t}from"./vendor-date.DXB1Lh5I.js";import{t as n}from"./lib.D-LW0i8N.js";import{l as r,o as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{t as o}from"./useTranslation.BGtxQGIs.js";import{t as s}from"./Calendar.BTBSeCHl.js";import{t as c}from"./date.CQ34MbSV.js";import{t as l}from"./Button.CzFKK27X.js";import{t as u}from"./ButtonSmall.CZXBjyNy.js";import{t as d}from"./NudeButton.BHRqp1aY.js";import{t as f}from"./Tooltip.Cokrmf9l.js";import{i as p,r as m,t as h}from"./Popover.Bbfl2oyG.js";import{t as g}from"./useUserLocale.EvbDdLhW.js";import{T as _}from"./vendor-react.Dqadvo43.js";var v=n(),y=e(r()),b=_(),x=({selectedDate:e,onSelect:n,onClear:r,placeholder:a,small:l,className:u})=>{let{t:d}=o(),_=i(),[x,D]=y.useState(!1),O=g(),k=c(O),A=l?E:T,j=l?18:24,M=y.useCallback(e=>{D(!1),n(e)},[n]);return(0,b.jsxs)(C,{className:u,children:[(0,b.jsxs)(h,{open:x,onOpenChange:D,children:[(0,b.jsx)(p,{children:(0,b.jsx)(A,{neutral:!0,children:e?t(e,`MMM dd, yyyy`,{locale:k}):a??d(`Choose a date`)})}),(0,b.jsx)(m,{"aria-label":d(`Choose a date`),width:280,side:`right`,shrink:!0,children:(0,b.jsx)(S,{children:(0,b.jsx)(s,{required:!0,mode:`single`,selected:e,onSelect:M,locale:k,disabled:{before:new Date}})})})]}),e&&r&&(0,b.jsx)(f,{content:d(`Remove expiration`),children:(0,b.jsx)(w,{type:`button`,onClick:r,"aria-label":d(`Remove expiration`),size:j,children:(0,b.jsx)(v.CloseIcon,{color:_.placeholder,size:j})})})]})},S=a.div`
  padding: 12px;
`,C=a.div`
  position: relative;
  display: inline-flex;
`,w=a(d)`
  position: absolute;
  top: 50%;
  right: 4px;
  transform: translateY(-50%);
`,T=a(l)`
  width: 150px;
`,E=a(u)`
  width: 130px;
`;export{x as t};