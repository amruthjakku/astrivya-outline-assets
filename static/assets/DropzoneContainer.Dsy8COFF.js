import{a as e,r as t}from"./vendor-styled.BwgTP6aH.js";import{o as n,s as r}from"./styles.cFejLbLY.js";var i=t.div`
  background: ${e=>e.$isDragActive?e.theme.backgroundSecondary:e.theme.background};
  border-radius: 8px;
  border: 1px dashed ${r(`divider`)};
  padding: 44px 24px;
  text-align: center;
  font-size: 15px;
  cursor: var(--pointer);
  opacity: ${e=>e.$disabled?.5:1};

  &: ${n} {
    background: ${r(`backgroundSecondary`)};
  }
`,a=e`
  padding: 4px;
  border-radius: 50%;
  background: ${e=>e.theme.brand.blue};
  color: white;
`;export{a as n,i as t};