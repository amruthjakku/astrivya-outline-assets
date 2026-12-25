import{u as e}from"./browser.swcEsiSU.js";var t=e()?`active`:`hover`,n=()=>`
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
`,r=e=>t=>t.theme[e],i=()=>`
  -ms-overflow-style: none;
  overflow: -moz-scrollbars-none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`,a=(e,t=2)=>`
  border-radius: ${e}px;

  @supports (corner-shape: superellipse(2)) {
    /* A superellipse is tighter than a circular arc, so increase the radius to compensate. */
    border-radius: ${Math.round(e*1.8)}px;
    corner-shape: superellipse(${t});
  }
`,o=e=>`
  border: 1px solid ${e};

  @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 2dppx) {
    border-width: 0.5px;
  }
`,s=e=>`
  &::before {
    position: absolute;
    content: "";
    top: -${e}px;
    right: -${e}px;
    left: -${e}px;
    bottom: -${e}px;
  }
`,c=e=>`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${e};
  overflow: hidden;
  overflow-wrap: anywhere;
`;export{i as a,c,o as i,n,t as o,s as r,r as s,a as t};