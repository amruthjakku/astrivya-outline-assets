import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{l as t,o as n,r}from"./vendor-styled.BwgTP6aH.js";import{T as i,w as a}from"./vendor-react.Dqadvo43.js";import{t as o}from"./useTranslation.BGtxQGIs.js";import{t as s}from"./lib.D-LW0i8N.js";import{t as c}from"./Icon.CXPqG3Ps.js";import{r as l,xt as ee}from"./ProsemirrorHelper.BTcVvuHm.js";import{t as u}from"./EditorStyleHelper.C6dsF8TS.js";import{t as d}from"./depths.BSzLF5GV.js";import{t as f}from"./browser.swcEsiSU.js";import{o as p,s as m}from"./styles.cFejLbLY.js";import{Z as h}from"./vendor-es-toolkit.Cx1pY10s.js";import{c as g}from"./constants.DcFoqcYx.js";import{t as _}from"./Editor.Dq1fpzby.js";import{t as v}from"./NudeButton.BHRqp1aY.js";import{t as y}from"./Text.Dss-IlXm.js";import{t as b}from"./Flex.Bv3wkDiz.js";import{t as x}from"./Tooltip.Cokrmf9l.js";import{t as te}from"./useIdle.BWY_qSLq.js";import{t as S}from"./useKeyDown.DUKL7t6J.js";import{i as C,n as w}from"./ArrowIcon.ChnjZVrs.js";var T=e(t()),ne=e(a()),E=s(),D=i(),O=[`click`,`mousemove`,`mousedown`,`touchstart`,`touchmove`];function k(e){return e.every(e=>e.type===`paragraph`&&(!e.content||e.content.length===0))}function A(e,t,n,r){let i=e.content??[],a=[{type:`title`,title:t,icon:n,iconColor:r}],o=[];for(let e of i){let t=e.type===`horizontal_rule`||e.type===`hr`,n=e.type===`heading`&&e.attrs&&typeof e.attrs.level==`number`&&e.attrs.level<=2;t?o.length>0&&(a.push({type:`content`,content:o}),o=[]):(n&&o.length>0&&(a.push({type:`content`,content:o}),o=[]),o.push(e))}return o.length>0&&a.push({type:`content`,content:o}),a}function j({title:e,icon:t,iconColor:r,data:i,onClose:a}){let{t:s}=o(),u=n(),[d,p]=T.useState(0),m=T.useRef(null),v=T.useRef(null),[y,j]=T.useState(!1),U=T.useMemo(()=>f(),[]),W=te(3e3,O),G=T.useMemo(()=>ee.removeMarks(h(i),[`comment`]),[i]),K=T.useMemo(()=>{let n=A(G,e,t,r);return n.filter(e=>e.type===`content`).some(e=>e.type===`content`&&!k(e.content))?n:[n[0],{type:`instructions`}]},[G,e,t,r]),q=K.length,J=T.useCallback(()=>{p(e=>Math.min(e+1,q-1))},[q]),Y=T.useCallback(()=>{p(e=>Math.max(e-1,0))},[]),ae=T.useCallback(()=>{p(0)},[]),oe=T.useCallback(()=>{p(q-1)},[q]),X=T.useCallback(()=>{if(!U)return;let e=m.current;e&&(document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.requestFullscreen().catch(()=>{}))},[U]);S(`Escape`,a),S(`ArrowRight`,J),S(`ArrowDown`,J),S(`PageDown`,J),S(`ArrowLeft`,Y),S(`ArrowUp`,Y),S(`PageUp`,Y),S(`Home`,ae),S(`End`,oe),S(` `,J),S(`f`,X),T.useEffect(()=>{let e=document.body.style.overflow;return document.body.style.overflow=`hidden`,()=>{document.body.style.overflow=e}},[]),T.useEffect(()=>{if(!U)return;let e=()=>{j(!!document.fullscreenElement)};return document.addEventListener(`fullscreenchange`,e),()=>{document.removeEventListener(`fullscreenchange`,e),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}},[U]);let Z=T.useRef({width:0,height:0});T.useEffect(()=>{let e=v.current,t=m.current;if(!e||!t)return;let n=()=>{let{width:n,height:r}=Z.current;if(n===0||r===0){e.style.transform=`scale(1)`;return}let i=t.clientWidth-160,a=t.clientHeight-160,o=i/n,s=a/r,c=Math.min(o,s,1.5);e.style.transform=`scale(${Math.max(c,.5)})`};return e.style.transform=`none`,requestAnimationFrame(()=>{Z.current={width:e.scrollWidth,height:e.scrollHeight},n(),window.addEventListener(`resize`,n)}),()=>{window.removeEventListener(`resize`,n)}},[d]);let Q=K[d],$=T.useMemo(()=>Q.type===`content`?{type:`doc`,content:Q.content}:void 0,[Q]),se=T.useMemo(()=>l,[]);return(0,ne.createPortal)((0,D.jsxs)(re,{ref:m,$background:u.background,$idle:W,children:[(0,D.jsxs)(I,{$idle:W,children:[(0,D.jsxs)(b,{align:`center`,gap:12,children:[(0,D.jsx)(x,{content:s(`Previous slide`),children:(0,D.jsx)(z,{onClick:Y,disabled:d===0,children:(0,D.jsx)(w,{})})}),(0,D.jsxs)(L,{children:[d+1,` / `,q]}),(0,D.jsx)(x,{content:s(`Next slide`),children:(0,D.jsx)(z,{onClick:J,disabled:d===q-1,children:(0,D.jsx)(C.ArrowIcon,{color:`currentColor`})})})]}),(0,D.jsxs)(R,{children:[U&&(0,D.jsx)(x,{content:s(`Toggle fullscreen`),children:(0,D.jsx)(z,{onClick:X,children:y?(0,D.jsx)(E.ShrinkIcon,{color:`currentColor`}):(0,D.jsx)(E.GrowIcon,{color:`currentColor`})})}),(0,D.jsx)(x,{content:s(`Close`),children:(0,D.jsx)(z,{onClick:a,children:(0,D.jsx)(E.CloseIcon,{})})})]})]}),(0,D.jsx)(ie,{onClick:e=>{e.target.closest(`a`)||J()},children:(0,D.jsx)(M,{ref:v,children:Q.type===`title`?(0,D.jsxs)(N,{children:[Q.icon&&(0,D.jsx)(P,{children:(0,D.jsx)(c,{value:Q.icon,color:Q.iconColor??g[0],size:64,initial:Q.title[0]})}),(0,D.jsx)(F,{children:Q.title})]}):Q.type===`instructions`?(0,D.jsxs)(B,{children:[(0,D.jsx)(V,{children:s(`Create your presentation`)}),(0,D.jsxs)(H,{children:[s(`Add content to your document, then use headings or dividers to separate it into slides.`),` `,(0,D.jsx)(`a`,{href:`https://docs.getoutline.com/s/guide/doc/present-mode-yMGzaY7A9L`,target:`_blank`,children:s(`Learn more`)}),`.`]})]}):$?(0,D.jsx)(_,{defaultValue:$,extensions:se,readOnly:!0,grow:!1,placeholder:``},d):null})})]}),document.body)}var re=r.div`
  position: fixed;
  inset: 0;
  z-index: ${d.presentation};
  background: ${e=>e.$background};
  display: flex;
  flex-direction: column;
  user-select: none;
  cursor: ${e=>e.$idle?`none`:`default`};

  * {
    cursor: inherit;
  }

  a[href] {
    cursor: ${e=>e.$idle?`none`:`pointer`};
  }
`,ie=r.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 80px;
`,M=r.div`
  max-width: 960px;
  width: 100%;
  transform-origin: center center;

  .ProseMirror {
    padding: 0;
    font-size: 1.4em;
  }

  .${u.imageWrapper},
  .${u.imageWrapper} img,
  .${u.mermaidDiagram} {
    pointer-events: none !important;
  }

  h1 {
    font-size: 2.4em;
  }
  h2 {
    font-size: 1.8em;
  }
  h3 {
    font-size: 1.4em;
  }
`,N=r.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 24px;
  min-height: 200px;
`,P=r.div`
  flex-shrink: 0;
`,F=r.h1`
  font-size: 3em;
  font-weight: 600;
  line-height: 1.25;
  margin: 0;
  color: ${m(`text`)};
`,I=r.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1;
  opacity: ${e=>+!e.$idle};
  pointer-events: ${e=>e.$idle?`none`:`auto`};
  transition: opacity 300ms ease;
`,L=r(y).attrs({size:`small`})`
  font-variant-numeric: tabular-nums;
  color: ${m(`textTertiary`)};
  min-width: 60px;
  text-align: center;
`,R=r(b).attrs({align:`center`,gap:16})`
  position: absolute;
  right: 16px;
`,z=r(v).attrs({size:32})`
  &:not(:disabled) {
    color: ${m(`textTertiary`)};

    &:${p},
    &:active {
      color: ${m(`text`)};
    }
  }

  &:disabled {
    color: ${m(`textTertiary`)};
    opacity: 0.5;
  }
`,B=r(N)`
  gap: 16px;
  max-width: 560px;
  margin: 0 auto;
`,V=r.h2`
  font-size: 2em;
  font-weight: 600;
  margin: 0;
  color: ${m(`text`)};
`,H=r.p`
  font-size: 1.2em;
  line-height: 1.6;
  margin: 0;
  color: ${m(`textSecondary`)};
`;export{j as default};