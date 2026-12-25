import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{n as t}from"./dist.BTRJ-EaT.js";import{C as n}from"./vendor-es-toolkit.Cx1pY10s.js";import{r}from"./mobxreact.esm.DU7OAG4b.js";import{t as i}from"./lib.D-LW0i8N.js";import{o as a,t as o}from"./breakpoint.B4tC4E7T.js";import{a as s,l as c,r as l}from"./vendor-styled.BwgTP6aH.js";import{t as u}from"./useTranslation.BGtxQGIs.js";import{t as d}from"./dist.CfawVbht.js";import{t as f}from"./dist.BFclE-OR.js";import"./constants.DcFoqcYx.js";import{o as p,s as m}from"./styles.cFejLbLY.js";import{t as h}from"./depths.BSzLF5GV.js";import{t as g}from"./EditorStyleHelper.C6dsF8TS.js";import{i as _}from"./keyboard.jKaqvvxi.js";import{E as v,i as y,k as ee,r as b,t as x}from"./Button.CzFKK27X.js";import{n as S}from"./Fade.CP0-Qlju.js";import{t as C}from"./Flex.Bv3wkDiz.js";import{n as w}from"./context.C-GuriRK.js";import{n as T,r as te,t as E}from"./Tooltip.Cokrmf9l.js";import{t as ne}from"./useEventListener.DWpPMKe4.js";import{t as re}from"./useStores.DXwAR4yJ.js";import{t as ie}from"./Desktop.DX8P80Kx.js";import{T as D}from"./vendor-react.Dqadvo43.js";var O=i(),k=e(c()),A=(0,k.createContext)(!1),j=A.Provider;function ae(){return(0,k.useContext)(A)}var M=e=>{if(!document.documentElement)return()=>{};let t=new ResizeObserver(e);return t.observe(document.documentElement),()=>t.disconnect()},N=()=>document.documentElement?window.innerWidth-document.documentElement.clientWidth:null;function P(){return(0,k.useSyncExternalStore)(M,N)}var F=D();function I({left:e,title:r,actions:i,hasSidebar:a,className:o,ref:s}){let{ui:c}=re(),{t:l}=u(),{pane:p,isSplitView:m}=w(),h=te(),g=ae(),y=a&&h,b=a&&!h,[x,C]=f(),D=P()??0,A=t(),j=C.width>0&&(A===`rtl`?C.left<=1:C.right>=window.innerWidth-1),[M,N]=f(),I=!i&&!e&&!r&&!m,L=k.useCallback(()=>{ee(v,p)},[p]),[R,z]=k.useState(!1),B=k.useMemo(()=>n(()=>z(window.scrollY>75),50),[]);ne(`scroll`,B,window,{passive:!0});let V=k.useCallback(()=>{window.scrollTo({top:0,behavior:`smooth`})},[]),[W,Y]=k.useState(null),[X,ce]=k.useState(null),le=k.useCallback(e=>{e?.firstElementChild&&M(e.firstElementChild),ce(e?.firstElementChild??null)},[M]),[Z,ue]=k.useState({width:0,breadcrumbs:0});k.useLayoutEffect(()=>{ue({width:W?.getBoundingClientRect().width??0,breadcrumbs:X?.getBoundingClientRect().width??0})},[W,X]);let Q=C.width||Z.width,de=(N.width||Z.breadcrumbs)>Q/3,$=Q<1e3||de;return(0,F.jsx)(T,{children:(0,F.jsxs)(G,{ref:d([s,x,Y]),align:`center`,shrink:!1,className:o,$passThrough:I,$insetTitleAdjust:c.sidebarIsClosed&&ie.hasInsetTitlebar(),$scrollbarInset:j?D:void 0,children:[b&&(0,F.jsx)(oe,{$visible:g,"aria-hidden":!g,children:(0,F.jsx)(E,{content:l(`Toggle sidebar`),shortcut:`${_}+.`,side:`bottom`,children:(0,F.jsx)(J,{$visible:g,"aria-label":l(`Expand sidebar`),onClick:c.toggleCollapsedSidebar,icon:(0,F.jsx)(O.SidebarIcon,{}),tabIndex:g?void 0:-1,neutral:!0,borderOnHover:!0})})}),e||y?(0,F.jsxs)(H,{ref:le,children:[y&&(0,F.jsx)(q,{onClick:c.toggleMobileSidebar,icon:(0,F.jsx)(O.MenuIcon,{}),neutral:!0}),e]}):null,R&&!$?(0,F.jsx)(K,{onClick:V,children:(0,F.jsx)(S,{children:r})}):(0,F.jsx)(`div`,{}),(0,F.jsxs)(U,{align:`center`,justify:`flex-end`,children:[typeof i==`function`?i({isCompact:$}):i,m&&(0,F.jsx)(E,{content:l(`Close pane`),side:`bottom`,children:(0,F.jsx)(se,{"aria-label":l(`Close pane`),onClick:L,icon:(0,F.jsx)(O.CloseIcon,{}),neutral:!0,borderOnHover:!0})})]})]})})}var L=64,R=30,z=`body:has([data-stuck], .${g.tableStickyHeader})`,B=e=>[1,.85,.5,.15,0].map((t,n,r)=>`rgb(0 0 0 / ${t}) calc(100% - ${e*(1-n/(r.length-1))}px)`).join(`, `),V=s`
  background: ${m(`menuBackground`)};
  box-shadow:
    0 0 0 1px ${m(`divider`)},
    0 4px 12px rgb(0 0 0 / 8%);
  border-radius: ${22}px;
`,H=l(`div`)`
  flex-grow: 1;
  flex-basis: 0;
  min-width: 0;
  align-items: center;
  padding-inline: 0 8px;
  display: flex;

  ${o(`mobile`,`tablet`)`
    gap: 8px;

    && [data-variant] {
      ${V}
    }

    && [data-variant]:${p}:not(:disabled),
    && [data-variant][aria-expanded="true"] {
      ${V}
      background: ${m(`buttonNeutralBackground`)};
    }
  `};

  ${o(`tablet`)`
    min-width: auto;
  `};
`,U=l(C)`
  flex-grow: 1;
  flex-basis: 0;
  min-width: auto;
  padding-inline: 8px 0;
  gap: 8px;
  margin-inline-start: 8px;

  ${o(`mobile`,`tablet`)`
    flex: 0 0 auto;
    gap: 0;
    margin-inline-start: auto;

    /* Leaves room for the menu button; actions past the start edge are clipped. */
    max-width: calc(100% - ${52}px);
    overflow: hidden;

    &:not(:empty) {
      ${V}
      padding-inline: 10px;
    }

    /* Touch targets overlap so icons sit closer than their 44px hit areas. */
    & > * {
      margin-inline: -4px;
    }

    /* A single action shows as a circle, like the menu button. */
    &:has(> :only-child) {
      padding-inline: 0;
    }

    & > :only-child {
      margin-inline: 0;
    }

    && [data-variant] {
      background: transparent;
      box-shadow: none;
    }

    && [data-variant="primary"] {
      color: ${e=>e.theme.isDark?e.theme.text:e.theme.accent};
    }

    && [data-variant="primary"]:disabled {
      color: ${m(`textTertiary`)};

      svg {
        fill: currentColor;
      }
    }

    && [data-variant]:${p}:not(:disabled),
    && [data-variant][aria-expanded="true"] {
      background: ${m(`buttonNeutralBackground`)};
      box-shadow: none;
    }
  `};

  ${o(`tablet`)`
    position: unset;
  `};
`,W=e=>t=>t.$scrollbarInset===void 0?`${e}px`:`calc(${e}px + ${t.$scrollbarInset}px + var(--removed-body-scroll-bar-size, 0px))`,G=l(C)`
  top: 0;
  z-index: ${h.header};
  position: sticky;
  background: ${m(`background`)};

  ${e=>e.$passThrough?`
      background: transparent;
      pointer-events: none;
      `:`
      background: transparent;

      /* The blurred background extends past the header and fades out, so content blends under it. */
      &::before {
        content: "";
        position: absolute;
        inset: 0 0 -${R}px;
        z-index: -1;
        pointer-events: none;
        background: ${a(.2,e.theme.background)};
        backdrop-filter: blur(20px);
        mask-image: linear-gradient(to bottom, ${B(R)});
      }

      /* A stuck tab bar or table header continues the header, so the header is solid above it. */
      ${z} &::before {
        inset: 0;
        mask-image: none;
      }
      `};

  padding: 6px 16px;
  padding-inline-end: ${W(16)};
  transform: translate3d(0, 0, 0);
  min-height: ${56}px;
  justify-content: flex-start;
  ${b()}

  button,
  [role="button"] {
    ${y()}
  }

  @media print {
    display: none;
  }

  ${o(`mobile`,`tablet`)`
    ${e=>!e.$passThrough&&`
      /* iOS reads this color for the status bar. The clip leaves the visible background to the fade. */
      background: ${e.theme.background};
      -webkit-background-clip: text;
      background-clip: text;

      &::before {
        inset: 0 0 -${L/2}px;
        background: ${e.theme.background};
        mask-image: linear-gradient(to bottom, ${B(L)});
      }

      ${z} &::before {
        backdrop-filter: none;
      }
      `}
  `};

  ${o(`tablet`)`
    padding: 12px;
    padding-inline-end: ${W(12)};
    ${e=>e.$insetTitleAdjust&&`padding-left: 64px;`}
    `};
`,K=l(`div`)`
  display: none;
  font-size: 16px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  cursor: var(--pointer);
  min-width: 0;

  ${o(`tablet`)`
    padding-left: 0;
    display: block;
  `};

  svg {
    vertical-align: bottom;
  }

  @media (display-mode: standalone) {
    overflow: hidden;
    flex-grow: 0 !important;
  }
`,q=l(x)`
  pointer-events: auto;

  @media print {
    display: none;
  }
`,oe=l(`div`)`
  flex-shrink: 0;
  overflow: hidden;
  width: ${e=>e.$visible?32:0}px;
  margin-inline-end: ${e=>e.$visible?8:0}px;
  pointer-events: ${e=>e.$visible?`auto`:`none`};
  transition:
    width 150ms ease-out,
    margin 150ms ease-out;

  @media print {
    display: none;
  }
`,J=l(x)`
  color: ${m(`textTertiary`)};
  opacity: ${e=>+!!e.$visible};
  transition: opacity 150ms ease-out;

  &:hover:not(:disabled) {
    color: ${m(`textSecondary`)};
  }

  [dir="rtl"] & svg {
    transform: scaleX(-1);
  }
`,se=l(x)`
  pointer-events: auto;
`,Y=r(I);export{P as n,j as r,Y as t};