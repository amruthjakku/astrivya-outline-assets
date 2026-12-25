import"./rolldown-runtime.9C0vUP4u.js";import{l as e,r as t}from"./vendor-styled.BwgTP6aH.js";import{T as n}from"./vendor-react.Dqadvo43.js";e();var r=n();function i({color:e,...t}){return(0,r.jsx)(a,{width:`16px`,height:`16px`,viewBox:`0 0 16 16`,xmlns:`http://www.w3.org/2000/svg`,...t,children:(0,r.jsx)(o,{$color:e,fill:`none`,strokeWidth:`2`,strokeLinecap:`round`,cx:`8`,cy:`8`,r:`6`})})}var a=t.svg`
  @keyframes rotator {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(270deg);
    }
  }

  animation: rotator 1.4s linear infinite;
  margin: 4px;
`,o=t.circle`
  @keyframes dash {
    0% {
      stroke-dashoffset: 47;
    }
    50% {
      stroke-dashoffset: 11;
      transform: rotate(135deg);
    }
    100% {
      stroke-dashoffset: 47;
      transform: rotate(450deg);
    }
  }

  stroke: ${e=>e.$color||e.theme.textSecondary};
  stroke-dasharray: 46;
  stroke-dashoffset: 0;
  transform-origin: center;
  animation: dash 1.4s ease-in-out infinite;
`;export{i as t};