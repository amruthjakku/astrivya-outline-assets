import{t as e}from"./lib.D-LW0i8N.js";import{t}from"./useTranslation.BGtxQGIs.js";import{r as n}from"./vendor-styled.BwgTP6aH.js";import{s as r}from"./styles.cFejLbLY.js";import{t as i}from"./Empty.BlhB5f1R.js";import{t as a}from"./useEventListener.DWpPMKe4.js";import{s as o}from"./ApiClient.DkHbZk_J.js";import{t as s}from"./ButtonLink.Da-3nxQ8.js";import{t as c}from"./Flex.Bv3wkDiz.js";import{T as l}from"./vendor-react.Dqadvo43.js";var u=e(),d=l();function f({error:e,retry:n,...r}){let{t:i}=t();a(`online`,n);let l=e instanceof o?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(u.DisconnectedIcon,{}),` `,i(`You’re offline.`)]}):(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(u.WarningIcon,{}),` `,i(`Sorry, an error occurred.`)]});return(0,d.jsx)(p,{...r,children:(0,d.jsxs)(c,{align:`center`,gap:4,wrap:!0,children:[l,` `,(0,d.jsxs)(s,{onClick:()=>n(),children:[i(`Click to retry`),`…`]})]})})}var p=n(i)`
  padding: 8px 0;
  white-space: nowrap;

  ${s} {
    color: ${r(`textTertiary`)};

    &:hover {
      color: ${r(`textSecondary`)};
      text-decoration: underline;
    }
  }
`;export{f as t};