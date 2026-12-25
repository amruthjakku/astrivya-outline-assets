import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{l as n,n as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{t as a}from"./useStores.DXwAR4yJ.js";import{s as o}from"./styles.cFejLbLY.js";import{t as s}from"./depths.BSzLF5GV.js";import{T as c}from"./vendor-react.Dqadvo43.js";var l=e(n());function u(){let{ui:e}=a();return(0,l.useEffect)(()=>(e.enableProgressBar(),()=>e.disableProgressBar()),[e]),null}var d=t(u),f=c(),p=()=>(0,f.jsx)(h,{children:(0,f.jsx)(g,{})}),m=r`
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
`,h=i.div`
  position: fixed;
  top: 0;
  z-index: ${s.loadingIndicatorBar};
  width: 100%;
  animation: ${m} 4s ease-in-out infinite;
  animation-delay: 250ms;
  transform: translateX(-100%);
`,g=i.div`
  width: 100%;
  height: 2px;
  background-color: ${o(`accent`)};
`,_=d;export{p as n,_ as t};