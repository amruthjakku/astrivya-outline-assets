import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{l as t,r as n}from"./vendor-styled.BwgTP6aH.js";import{n as r}from"./random.B7x_19QE.js";import{s as i}from"./styles.cFejLbLY.js";import{t as a}from"./Flex.Bv3wkDiz.js";import{d as o}from"./animations.DPKHaCx7.js";import{T as s}from"./vendor-react.Dqadvo43.js";var c=e(t()),l=s();function u({minWidth:e,maxWidth:t,...n}){let i=c.useRef(r(e||75,t||100));return(0,l.jsx)(d,{width:`${i.current/(n.header?2:1)}%`,...n})}var d=n(a)`
  width: ${e=>typeof e.width==`number`?`${e.width}px`:e.width};
  height: ${e=>e.height?e.height:e.header?24:18}px;
  margin-bottom: 6px;
  border-radius: 6px;
  background-color: ${i(`divider`)};
  animation: ${o} 2s infinite;
  animation-delay: ${e=>e.delay||0}s;

  &:last-child {
    margin-bottom: 0;
  }
`,f=c.memo(u,()=>!0);export{f as t};