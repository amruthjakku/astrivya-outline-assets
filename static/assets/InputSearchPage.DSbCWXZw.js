import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{t as n}from"./lib.D-LW0i8N.js";import{l as r,o as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{t as o}from"./useTranslation.BGtxQGIs.js";import{T as s,u as c}from"./vendor-react.Dqadvo43.js";import{t as l}from"./breakpoint.B4tC4E7T.js";import{s as u}from"./styles.cFejLbLY.js";import{i as d,o as f}from"./keyboard.jKaqvvxi.js";import{i as p}from"./Avatar.lCo3UjQm.js";import{t as m}from"./useKeyDown.DUKL7t6J.js";import{r as h}from"./Tooltip.Cokrmf9l.js";import{C as g}from"./routeHelpers.orvlUwhp.js";import{t as _}from"./Input.7WNR2gBa.js";var v=n(),y=e(r()),b=s();function x({onKeyDown:e,value:t,onChange:n,placeholder:r,label:a,collectionId:s,source:l}){let u=y.useRef(null),_=i(),x=c(),{t:w}=o(),T=h(),[E,D,O]=p(!1);m(`f`,e=>{document.activeElement!==u.current&&(e.preventDefault(),u.current?.focus())},{metaKey:!0});let k=y.useCallback(t=>{t.nativeEvent.isComposing||(t.key===`Enter`&&(t.preventDefault(),x.push(g({query:t.currentTarget.value,collectionId:s,ref:l}))),t.key===`Escape`&&(t.preventDefault(),u.current?.blur()),e&&e(t))},[x,s,l,e]);return(0,b.jsx)(S,{ref:u,type:`search`,placeholder:r||`${w(`Search`)}…`,value:t,onChange:n,onKeyDown:k,icon:(0,b.jsx)(v.SearchIcon,{color:E?_.inputBorderFocused:_.inputBorder}),label:a,onFocus:D,onBlur:O,margin:0,labelHidden:!0,children:!T&&(0,b.jsxs)(C,{$visible:!E&&!t&&!s,children:[d,f,`K`]})})}var S=a(_).attrs({round:!0})`
  max-width: min(calc(30vw + 20px), 100%);

  /* On mobile the input grows to fill the header, so add a gap before the
   * adjacent action button (e.g. "New doc"). */
  ${l(`mobile`,`tablet`)`
    flex: 1;
    min-width: 0;
    margin-inline-end: 8px;
  `}
`,C=a.span`
  flex-shrink: 0;
  font-size: 13px;
  font-feature-settings: "cv08", "zero";
  color: ${u(`textTertiary`)};
  padding-inline: 0 10px;
  pointer-events: none;
  opacity: ${e=>+!!e.$visible};
  transition: opacity 100ms ease-in-out;
`,w=t(x);export{w as t};