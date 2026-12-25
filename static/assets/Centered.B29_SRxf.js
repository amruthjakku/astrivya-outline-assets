import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{T as t}from"./vendor-react.Dqadvo43.js";import{l as n,r}from"./vendor-styled.BwgTP6aH.js";import{t as i}from"./env.DFiVzB6Q.js";import{r as a}from"./domains.C0YtQjDD.js";import{t as o}from"./Desktop.DX8P80Kx.js";import{r as s}from"./Button.CzFKK27X.js";import{t as c}from"./isCloudHosted.B1QgjRS0.js";import{t as l}from"./useTranslation.BGtxQGIs.js";import{s as u}from"./styles.cFejLbLY.js";import{t as d}from"./lib.D-LW0i8N.js";import{t as f}from"./Flex.6xf0Rwri.js";import{n as p}from"./Fade.CP0-Qlju.js";import{t as m}from"./language.C06_UJEr.js";import{t as h}from"./urls.Bv1rAZXL.js";var g=e(n());function _({locale:e}){let{i18n:t}=l();return(0,g.useEffect)(()=>{m(e,t)},[e,t]),null}var v=d(),y=t();function b({onBack:e,config:t}){let{t:n}=l(),r=!!t?.hostname;return e?(0,y.jsxs)(x,{onClick:e,children:[(0,y.jsx)(v.BackIcon,{}),` `,n(`Back`)]}):o.isElectron()?window.location.origin===`https://app.getoutline.com`?null:(0,y.jsxs)(x,{href:h,children:[(0,y.jsx)(v.BackIcon,{}),` `,n(`Back`)]}):!c||a(window.location.origin).custom?null:(0,y.jsxs)(x,{href:r?i.URL:`https://www.getoutline.com`,children:[(0,y.jsx)(v.BackIcon,{}),` `,n(`Back to home`)]})}var x=r.a`
  display: flex;
  align-items: center;
  color: inherit;
  padding: ${o.isElectron()?`48px 32px`:`32px`};
  font-weight: 500;
  position: absolute;

  svg {
    transition: transform 100ms ease-in-out;
  }

  &:hover {
    svg {
      transform: translateX(-4px);
    }
  }
`,S=r(p)`
  width: 100vw;
  height: 100%;
  background: ${u(`background`)};
  display: flex;
  ${s()}
`,C=r(f).attrs({align:`center`,justify:`center`,column:!0,auto:!0})`
  user-select: none;
  width: 90vw;
  height: 100%;
  max-width: 320px;
  margin: 0 auto;
`;export{_ as i,S as n,b as r,C as t};