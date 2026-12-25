import{a as e,r as t}from"./vendor-styled.BwgTP6aH.js";import{n}from"./styles.cFejLbLY.js";import{t as r}from"./breakpoint.B4tC4E7T.js";var i={xlarge:26,large:18,medium:16,small:14,xsmall:13},a={medium:`large`,small:`medium`,xsmall:`small`},o=t=>{if(!t)return e`
      font-size: inherit;
    `;let n=a[t];return e`
    font-size: ${i[t]}px;

    ${n&&r(`mobile`,`tablet`)`
      font-size: ${i[n]}px;
    `}
  `},s=t.span`
  margin-top: 0;
  text-align: ${e=>e.dir?e.dir:`inherit`};
  color: ${e=>e.type===`secondary`?e.theme.textSecondary:e.type===`tertiary`?e.theme.textTertiary:e.type===`danger`?e.theme.brand.red:e.theme.text};
  ${e=>o(e.size)}

  ${t=>t.weight&&e`
      font-weight: ${t.weight===`xbold`?600:t.weight===`bold`?500:t.weight===`normal`?400:`inherit`};
    `}

  font-style: ${e=>e.italic?`italic`:`normal`};
  font-family: ${e=>e.monospace?e.theme.fontFamilyMono:`inherit`};

  white-space: normal;
  user-select: ${e=>e.selectable?`text`:`none`};

  ${e=>e.ellipsis&&n()}
`;export{o as n,s as t};