import{__esmMin as e}from"./rolldown-runtime.I8hAdsGi.mjs";import{Y as t,ae as n,ie as r,init_jsx_runtime as i,init_npm_react_18_2 as a,init_ssg_sandbox_shims as o,p as s,pe as c,u as l,ue as u,window as d,ye as f}from"./react.CyhijOel.mjs";import{LayoutGroup as p,init_framer_motion_H2BOCUWP as m,motion as h}from"./motion.0S2RRKNY.mjs";import{ComponentViewportProvider as g,Container as _,ControlType as v,Data as y,GeneratedComponentContext as ee,addFonts as b,addPropertyControls as te,cx as x,getFonts as S,init_framer_7VXLDRS7 as C,useComponentViewport as ne,useCustomCursors as re,useHydratedBreakpointVariants as ie,useIsOnFramerCanvas as ae,useLocaleInfo as oe,useObserveData as w,withCSS as se,withCodeBoundaryForOverrides as ce}from"./framer.CV6O5pt9.mjs";import{containerStyles as T,emptyStateStyle as le,init_colorFromToken as ue,init_constants as de,init_isBrowser as fe,init_isMotionValue as pe,init_propUtils as me,init_useAutoMotionValue as he,init_useConstant as ge,init_useControlledState as _e,init_useFontControls as ve,init_useOnChange as E,init_useOnNavigationTargetChange as D,init_useRenderTarget as O,init_useUniqueClassName as k,init_variantUtils as A,useIsOnCanvas as j}from"./propUtils.akALMX33.mjs";import{init_KeaMaGMPy as M,metadata as N}from"./KeaMaGMPy.B5YD3N3h.mjs";var P=e((()=>{de(),D(),ge(),ue(),pe(),k(),A(),fe(),E(),he(),ve(),O(),_e(),me()}));function F({type:e,url:t,html:n,zoom:r,radius:i,border:a,style:o={}}){return e===`url`&&t?s(be,{url:t,zoom:r,radius:i,border:a,style:o}):e===`html`&&n?s(Se,{html:n,style:o}):s(ye,{style:o})}function ye({style:e}){return s(`div`,{style:{minHeight:R(e),...le,overflow:`hidden`,...e},children:s(`div`,{style:V,children:`To embed a website or widget, add it to the properties\xA0panel.`})})}function be({url:e,zoom:t,radius:n,border:r,style:i}){let a=!i.height;/[a-z]+:\/\//.test(e)||(e=`https://`+e);let o=j(),[c,l]=f(o?void 0:!1);if(u(()=>{if(!o)return;let t=!0;l(void 0);async function n(){let n=await fetch(`https://api.framer.com/functions/check-iframe-url?url=`+encodeURIComponent(e));if(n.status==200){let{isBlocked:e}=await n.json();t&&l(e)}else{let e=await n.text();console.error(e),l(Error(`This site can’t be reached.`))}}return n().catch(e=>{console.error(e),l(e)}),()=>{t=!1}},[e]),o&&a)return s(L,{message:`URL embeds do not support auto height.`,style:i});if(!e.startsWith(`https://`))return s(L,{message:`Unsupported protocol.`,style:i});if(c===void 0)return s(Ee,{});if(c instanceof Error)return s(L,{message:c.message,style:i});if(c===!0){let t=`Can’t embed ${e} due to its content security policy.`;return s(L,{message:t,style:i})}return s(`iframe`,{src:e,style:{...z,...i,...r,zoom:t,borderRadius:n,transformOrigin:`top center`},loading:`lazy`,fetchPriority:o?`low`:`auto`,referrerPolicy:`no-referrer`,sandbox:xe(o)})}function xe(e){let t=[`allow-same-origin`,`allow-scripts`];return e||t.push(`allow-downloads`,`allow-forms`,`allow-modals`,`allow-orientation-lock`,`allow-pointer-lock`,`allow-popups`,`allow-popups-to-escape-sandbox`,`allow-presentation`,`allow-storage-access-by-user-activation`,`allow-top-navigation-by-user-activation`),t.join(` `)}function Se({html:e,...t}){if(e.includes(`<\/script>`)){let n=e.includes(`</spline-viewer>`),r=e.includes(`<!-- framer-direct-embed -->`);return s(n||r?we:Ce,{html:e,...t})}return s(Te,{html:e,...t})}function Ce({html:e,style:t}){let n=c(),[r,i]=f(0);u(()=>{let e=n.current?.contentWindow;function t(t){if(t.source!==e)return;let n=t.data;if(typeof n!=`object`||!n)return;let r=n.embedHeight;typeof r==`number`&&i(r)}return d.addEventListener(`message`,t),e?.postMessage(`getEmbedHeight`,`*`),()=>{d.removeEventListener(`message`,t)}},[]);let a=`
<html>
    <head>
        <style>
            html, body {
                margin: 0;
                padding: 0;
            }

            body {
                display: flex;
                justify-content: center;
                align-items: center;
            }

            :root {
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
            }

            * {
                box-sizing: border-box;
                -webkit-font-smoothing: inherit;
            }

            h1, h2, h3, h4, h5, h6, p, figure {
                margin: 0;
            }

            body, input, textarea, select, button {
                font-size: 12px;
                font-family: sans-serif;
            }
        </style>
    </head>
    <body>
        ${e}
        <script type="module">
            let height = 0

            function sendEmbedHeight() {
                window.parent.postMessage({
                    embedHeight: height
                }, "*")
            }

            const observer = new ResizeObserver((entries) => {
                if (entries.length !== 1) return
                const entry = entries[0]
                if (entry.target !== document.body) return

                height = entry.contentRect.height
                sendEmbedHeight()
            })

            observer.observe(document.body)

            window.addEventListener("message", (event) => {
                if (event.source !== window.parent) return
                if (event.data !== "getEmbedHeight") return
                sendEmbedHeight()
            })
        <\/script>
    <body>
</html>
`,o={...z,...t};return t.height||(o.height=r+`px`),s(`iframe`,{ref:n,style:o,srcDoc:a})}function we({html:e,style:t}){let n=c();return u(()=>{let t=n.current;if(t)return t.innerHTML=e,I(t),()=>{t.innerHTML=``}},[e]),s(`div`,{ref:n,style:{...B,...t}})}function Te({html:e,style:t}){return s(`div`,{style:{...B,...t},dangerouslySetInnerHTML:{__html:e}})}function I(e){if(e instanceof Element&&e.tagName===`SCRIPT`){let t=document.createElement(`script`);t.text=e.innerHTML;for(let{name:n,value:r}of e.attributes)t.setAttribute(n,r);e.parentElement.replaceChild(t,e)}else for(let t of e.childNodes)I(t)}function Ee(){return s(`div`,{className:`framerInternalUI-componentPlaceholder`,style:{...T,overflow:`hidden`},children:s(`div`,{style:V,children:`Loading…`})})}function L({message:e,style:t}){return s(`div`,{className:`framerInternalUI-errorPlaceholder`,style:{minHeight:R(t),...T,overflow:`hidden`,...t},children:s(`div`,{style:V,children:e})})}function R(e){if(!e.height)return 200}var z,B,V,De=e((()=>{o(),i(),a(),C(),P(),te(F,{type:{type:v.Enum,defaultValue:`url`,displaySegmentedControl:!0,options:[`url`,`html`],optionTitles:[`URL`,`HTML`]},url:{title:`URL`,type:v.String,description:`Some websites don’t support embedding.`,hidden(e){return e.type!==`url`}},html:{title:`HTML`,type:v.String,displayTextArea:!0,hidden(e){return e.type!==`html`}},border:{title:`Border`,type:v.Border,optional:!0,hidden(e){return e.type!==`url`}},radius:{type:v.BorderRadius,title:`Radius`,hidden(e){return e.type!==`url`}},zoom:{title:`Zoom`,defaultValue:1,type:v.Number,hidden(e){return e.type!==`url`},min:.1,max:1,step:.1,displayStepper:!0}}),z={width:`100%`,height:`100%`,border:`none`},B={width:`100%`,height:`100%`,display:`flex`,flexDirection:`column`,justifyContent:`center`,alignItems:`center`},V={textAlign:`center`,minWidth:140}}));function Oe(e){let t=y({state:Object.freeze({...e})}),n=e=>{typeof e==`function`&&(e=e(t.state)),t.state=Object.freeze({...t.state,...e})},r=typeof e==`object`?Object.freeze({...e}):e,i=new Set,a=e=>{typeof e==`function`&&(e=e(r)),r=typeof e==`object`?Object.freeze({...r,...e}):e,i.forEach(e=>e(r))};function o(){let[e,o]=f(r);return u(()=>(i.add(o),()=>i.delete(o)),[]),w()===!0?(w(),[t.state,n]):[e,a]}return o}var ke=e((()=>{a(),C()})),H,Ae=e((()=>{H={display:`flex`,justifyContent:`center`,alignItems:`center`},{...H}}));function U(e){return t((t,n)=>s(e,{ref:n,...t,whileHover:{scale:1.05}}))}var je=e((()=>{i(),a(),ke(),Ae(),Oe({background:`#0099FF`})})),W,G,K,q,J,Y,X,Z,Q,$;e((()=>{i(),C(),m(),a(),De(),je(),M(),W=S(F),G=ce(h.div,{nodeId:`L76VPrAsA`,override:U,scopeId:`KeaMaGMPy`}),K={},q=`framer-sFr01`,J={L76VPrAsA:`framer-v-14u92tt`},Y=({value:e})=>ae()?null:s(`style`,{dangerouslySetInnerHTML:{__html:e},"data-framer-html-style":``}),X=({height:e,id:t,width:n,...r})=>({...r}),Z=se(t(function(e,t){let i=c(null),a=t??i,o=n(),{activeLocale:d,setLocale:f}=oe();ne();let{style:m,className:h,layoutId:v,variant:y,...b}=X(e);u(()=>{let e=N(void 0,d);if(e.robots){let t=document.querySelector(`meta[name="robots"]`);t?t.setAttribute(`content`,e.robots):(t=document.createElement(`meta`),t.setAttribute(`name`,`robots`),t.setAttribute(`content`,e.robots),document.head.appendChild(t))}},[void 0,d]),r(()=>{let e=N(void 0,d);document.title=e.title||``,e.viewport&&document.querySelector(`meta[name="viewport"]`)?.setAttribute(`content`,e.viewport)},[void 0,d]);let[te,S]=ie(y,K,!1),C=x(q);return re({}),s(ee.Provider,{value:{primaryVariantId:`L76VPrAsA`,variantClassNames:J},children:l(p,{id:v??o,children:[s(Y,{value:`html body { background: var(--token-45eccdde-722c-4190-9ec6-106074155b3f, rgb(255, 255, 255)); }`}),l(G,{...b,className:x(C,`framer-14u92tt`,h),ref:a,style:{...m},children:[s(g,{children:s(_,{className:`framer-z0c6ch-container`,isModuleExternal:!0,nodeId:`wrQIb8pp4`,rendersWithMotion:!0,scopeId:`KeaMaGMPy`,children:s(F,{height:`100%`,html:`<script src="https://cdn.commoninja.com/sdk/latest/commonninja.js" defer><\/script>
<div class="commonninja_component pid-758b1fbc-4b28-4424-b67b-f5a4deaa2ffa"></div>`,id:`wrQIb8pp4`,layoutId:`wrQIb8pp4`,radius:`0px`,style:{height:`100%`,width:`100%`},type:`url`,url:`https://commoninja.site/ed87d83d-634e-486f-8671-eb2c26471393`,width:`100%`,zoom:1})})}),s(g,{children:s(_,{className:`framer-5hpghs-container`,isModuleExternal:!0,nodeId:`FHxeNcuC4`,rendersWithMotion:!0,scopeId:`KeaMaGMPy`,children:s(F,{height:`100%`,html:`<script src="https://cdn.commoninja.com/sdk/latest/commonninja.js" defer><\/script>
<div class="commonninja_component pid-758b1fbc-4b28-4424-b67b-f5a4deaa2ffa"></div>`,id:`FHxeNcuC4`,layoutId:`FHxeNcuC4`,radius:`0px`,style:{height:`100%`,width:`100%`},type:`url`,url:`https://visualize.graphy.app/view/a21c8361-4aa9-4a07-9333-cc7c4f6d7aa2`,width:`100%`,zoom:1})})}),s(g,{children:s(_,{className:`framer-1ldzc76-container`,isModuleExternal:!0,nodeId:`P9y5QPgzX`,rendersWithMotion:!0,scopeId:`KeaMaGMPy`,children:s(F,{height:`100%`,html:`<div id="market-context-dashboard" style="width: 100%; height: 800px;"></div>
<script>
(function() {
  // Create container element if it doesn't exist
  let container = document.getElementById('market-context-dashboard');
  if (!container) {
    container = document.createElement('div');
    container.id = 'market-context-dashboard';
    document.body.appendChild(container);
  }
  
  // Load dependencies
  function loadScript(url, callback) {
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = url;
    script.onload = callback;
    document.head.appendChild(script);
  }
  
  function loadStyle(url) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    document.head.appendChild(link);
  }
  
  function loadAllDependencies(callback) {
    // Add dashboard styles
    const style = document.createElement('style');
    style.textContent = \`
      #market-context-dashboard {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        max-width: 1200px;
        margin: 0 auto;
        padding: 20px;
      }
      .dashboard-container {
        width: 100%;
      }
      .chart-tab {
        padding: 8px 16px;
        border-radius: 4px;
        cursor: pointer;
        margin-right: 8px;
        font-family: inherit;
      }
      .chart-tab.active {
        background-color: #2563eb;
        color: white;
      }
      .chart-tab:not(.active) {
        background-color: #f3f4f6;
        color: #4b5563;
      }
      .chart-tab:not(.active):hover {
        background-color: #e5e7eb;
      }
      .keyword-cloud-item {
        display: inline-block;
        padding: 4px 8px;
        margin: 4px;
        border-radius: 4px;
        transition: transform 0.2s;
      }
      .keyword-cloud-item:hover {
        transform: scale(1.1);
      }
      .modal-backdrop {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
      }
      .modal-content {
        background: white;
        border-radius: 8px;
        width: 100%;
        max-width: 800px;
        max-height: 80vh;
        overflow: hidden;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      }
      .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px;
        border-bottom: 1px solid #e5e7eb;
      }
      .modal-body {
        padding: 16px;
        overflow-y: auto;
        max-height: calc(80vh - 65px);
      }
      .review-item {
        margin-bottom: 16px;
        padding: 12px;
        border-radius: 6px;
      }
      .review-item.positive {
        border-left: 4px solid #4CAF50;
        background-color: #f0f9f0;
      }
      .review-item.negative {
        border-left: 4px solid #f44336;
        background-color: #fef2f2;
      }
      .review-item.neutral {
        border-left: 4px solid #9e9e9e;
        background-color: #f9fafb;
      }
      .insight-container {
        margin-top: 32px;
        padding: 16px;
        background-color: #f9fafb;
        border-radius: 8px;
      }
      .insight-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 16px;
        margin-top: 16px;
      }
      .aspect-list {
        padding-left: 20px;
        list-style-type: disc;
      }
      .aspect-item {
        margin-bottom: 4px;
      }
      @media (max-width: 768px) {
        .chart-tabs {
          flex-wrap: wrap;
        }
        .chart-tab {
          margin-bottom: 8px;
        }
      }
    \`;
    document.head.appendChild(style);
    
    // Load React and ReactDOM
    loadScript('https://unpkg.com/react@17/umd/react.production.min.js', function() {
      loadScript('https://unpkg.com/react-dom@17/umd/react-dom.production.min.js', function() {
        loadScript('https://unpkg.com/recharts@2.1.9/umd/Recharts.js', function() {
          // Now load the dashboard code
          callback();
        });
      });
    });
  }
  
  loadAllDependencies(function() {
    // Dashboard data
    const topicSentiment = [
      { name: 'Positive', value: 7, percentage: 25.9 },
      { name: 'Negative', value: 18, percentage: 66.7 },
      { name: 'Neutral', value: 2, percentage: 7.4 }
    ];

    const driverData = [
      { 
        driver: 'Authenticity & Counterfeit Concerns', 
        positive: 4, 
        negative: 10, 
        neutral: 1, 
        total: 15,
        positivePercent: 26.7,
        negativePercent: 66.7,
        neutralPercent: 6.7
      },
      { 
        driver: 'Value for Money & Price Perception', 
        positive: 2, 
        negative: 6, 
        neutral: 1, 
        total: 9,
        positivePercent: 22.2,
        negativePercent: 66.7,
        neutralPercent: 11.1
      },
      { 
        driver: 'Comparison with Competitors', 
        positive: 1, 
        negative: 2, 
        neutral: 0, 
        total: 3,
        positivePercent: 33.3,
        negativePercent: 66.7,
        neutralPercent: 0.0
      }
    ];

    const reviewExamples = {
      'Authenticity & Counterfeit Concerns': {
        positive: [
          "The delivery was rapid and product is authentic.",
          "Both of them are original and that is quite rare.",
          "Original and in good condition."
        ],
        negative: [
          "Product is fake, has a fragrance smell.",
          "Watered down and fake product.",
          "المنتج تقليد (the product is counterfeit)",
          "No seal of company branding.",
          "Doesn't feel authentic, as if it's been used before."
        ],
        neutral: [
          "Product appears to be authentic but couldn't verify completely."
        ]
      },
      'Value for Money & Price Perception': {
        positive: [
          "Very nice price of 60.",
          "I could never get this result even from expensive pharmaceutical creams."
        ],
        negative: [
          "A bit pricey for what you get.",
          "Over price product.",
          "Total waste for me, complete waste of money.",
          "Discounted price comes with discounted amount."
        ],
        neutral: [
          "Price is comparable to other outlets, neither good nor bad."
        ]
      },
      'Comparison with Competitors': {
        positive: [
          "Better than cream format from other brands."
        ],
        negative: [
          "The other brands perform much better at similar price points.",
          "Cheaper alternatives are available that do the same job."
        ],
        neutral: []
      }
    };

    const keywordData = {
      positive: [
        { keyword: "product is authentic", count: 2 },
        { keyword: "original", count: 2 },
        { keyword: "very nice price", count: 1 },
        { keyword: "better than the cream", count: 1 },
        { keyword: "size is good", count: 1 }
      ],
      negative: [
        { keyword: "fake product/item", count: 5 },
        { keyword: "not authentic/original", count: 3 },
        { keyword: "pricey/over price", count: 3 },
        { keyword: "waste of money", count: 2 },
        { keyword: "not that big/discounted amount", count: 2 }
      ]
    };

    const COLORS = {
      positive: '#4CAF50',
      negative: '#f44336',
      neutral: '#9e9e9e'
    };
    
    // Create the Dashboard React component
    class MarketContextDashboard extends React.Component {
      constructor(props) {
        super(props);
        this.state = {
          activeChart: 'topicSentiment',
          selectedDriver: null,
          isModalOpen: false
        };
        
        this.handleDriverClick = this.handleDriverClick.bind(this);
        this.closeModal = this.closeModal.bind(this);
      }
      
      handleDriverClick(event) {
        if (!event || !event.activePayload) return;
        
        const driver = event.activePayload[0].payload.driver;
        this.setState({
          selectedDriver: driver,
          isModalOpen: true
        });
      }
      
      closeModal() {
        this.setState({ isModalOpen: false });
      }
      
      renderTopicSentimentPieChart() {
        const { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } = Recharts;
        
        return (
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Overall Topic Sentiment</h3>
            <div style={{ width: '100%', height: 400 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={topicSentiment}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={({ name, percentage }) => \`\${name} (\${percentage}%)\`}
                    outerRadius={150}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {topicSentiment.map((entry, index) => (
                      <Cell key={\`cell-\${index}\`} fill={COLORS[entry.name.toLowerCase()]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value, name) => [\`\${value} reviews (\${topicSentiment.find(item => item.name === name)?.percentage}%)\`, name]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ 
              marginTop: '1rem', 
              padding: '1rem', 
              backgroundColor: '#f9fafb', 
              borderRadius: '0.5rem' 
            }}>
              <p>
                <strong>Value & Market Context</strong> shows predominantly negative sentiment (66.7%), with only 25.9% of reviews expressing positive experiences, indicating significant customer dissatisfaction in this area.
              </p>
            </div>
          </div>
        );
      }
      
      renderDriverBarChart() {
        const { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } = Recharts;
        
        return (
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Sentiment by Driver</h3>
            <div style={{ width: '100%', height: 400 }}>
              <ResponsiveContainer>
                <BarChart
                  data={driverData}
                  layout="vertical"
                  margin={{ top: 20, right: 30, left: 200, bottom: 5 }}
                  onClick={this.handleDriverClick}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, 15]} />
                  <YAxis dataKey="driver" type="category" width={180} />
                  <Tooltip formatter={(value, name) => {
                    const dataKey = name;
                    const selectedItem = driverData.find(item => item[dataKey] === value);
                    if (selectedItem) {
                      const percent = selectedItem[\`\${dataKey}Percent\`];
                      return [\`\${value} reviews (\${percent}%)\`, name.charAt(0).toUpperCase() + name.slice(1)];
                    }
                    return [value, name];
                  }} />
                  <Legend />
                  <Bar dataKey="positive" name="Positive" stackId="a" fill={COLORS.positive} />
                  <Bar dataKey="negative" name="Negative" stackId="a" fill={COLORS.negative} />
                  <Bar dataKey="neutral" name="Neutral" stackId="a" fill={COLORS.neutral} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ 
              marginTop: '1rem', 
              padding: '1rem', 
              backgroundColor: '#f9fafb', 
              borderRadius: '0.5rem' 
            }}>
              <p>
                <strong>Authenticity & Counterfeit Concerns</strong> is the most frequently mentioned driver (15 reviews), showing strong negative sentiment (66.7%) with customers reporting suspicions about product authenticity.
              </p>
            </div>
          </div>
        );
      }
      
      renderKeywordCloud() {
        const allKeywords = [
          ...keywordData.positive.map(item => ({ ...item, sentiment: 'positive' })),
          ...keywordData.negative.map(item => ({ ...item, sentiment: 'negative' }))
        ];
        
        return (
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Keyword Cloud</h3>
            <div style={{ 
              padding: '2rem', 
              backgroundColor: '#f9fafb', 
              borderRadius: '0.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '1rem',
              minHeight: '400px'
            }}>
              {allKeywords.map((item, index) => {
                // Calculate font size based on count (min 1, max 5)
                const fontSize = 16 + (item.count * 4);
                const fontWeight = item.count >= 3 ? 'bold' : 'normal';
                const color = item.sentiment === 'positive' ? '#4CAF50' : '#f44336';
                
                return (
                  <div 
                    key={index} 
                    className="keyword-cloud-item"
                    style={{ 
                      fontSize: \`\${fontSize}px\`, 
                      color: color,
                      fontWeight: fontWeight
                    }}
                  >
                    {item.keyword}
                    <span style={{ fontSize: '12px', marginLeft: '4px', color: '#6b7280' }}>({item.count})</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }
      
      renderReviewModal() {
        const { selectedDriver, isModalOpen } = this.state;
        if (!selectedDriver || !isModalOpen) return null;
        
        const positiveExamples = reviewExamples[selectedDriver].positive || [];
        const negativeExamples = reviewExamples[selectedDriver].negative || [];
        const neutralExamples = reviewExamples[selectedDriver].neutral || [];

        // SVG icons
        const ArrowLeft = () => (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        );
        
        const XIcon = () => (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        );

        return (
          <div className="modal-backdrop">
            <div className="modal-content">
              <div className="modal-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <button
                    onClick={this.closeModal}
                    style={{ 
                      padding: '8px', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center',
                      background: '#f3f4f6'
                    }}
                  >
                    <ArrowLeft />
                  </button>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                    {selectedDriver} - All Reviews
                  </h3>
                </div>
                <button
                  onClick={this.closeModal}
                  style={{ 
                    padding: '8px', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center',
                    background: '#f3f4f6'
                  }}
                >
                  <XIcon />
                </button>
              </div>
              <div className="modal-body">
                {/* Positive Reviews Section */}
                <div style={{ marginBottom: '24px' }}>
                  <h4 style={{ 
                    fontSize: '1.125rem', 
                    fontWeight: 500, 
                    color: '#4CAF50',
                    marginBottom: '12px',
                    paddingBottom: '8px',
                    borderBottom: '1px solid #e5e7eb'
                  }}>
                    Positive Reviews ({positiveExamples.length})
                  </h4>
                  {positiveExamples.length > 0 ? (
                    positiveExamples.map((example, index) => (
                      <div key={\`pos-\${index}\`} className="review-item positive">
                        <p>{example}</p>
                      </div>
                    ))
                  ) : (
                    <p style={{ color: '#6b7280', fontStyle: 'italic' }}>
                      No positive reviews available for this driver.
                    </p>
                  )}
                </div>
                
                {/* Negative Reviews Section */}
                <div style={{ marginBottom: '24px' }}>
                  <h4 style={{ 
                    fontSize: '1.125rem', 
                    fontWeight: 500, 
                    color: '#f44336',
                    marginBottom: '12px',
                    paddingBottom: '8px',
                    borderBottom: '1px solid #e5e7eb'
                  }}>
                    Negative Reviews ({negativeExamples.length})
                  </h4>
                  {negativeExamples.length > 0 ? (
                    negativeExamples.map((example, index) => (
                      <div key={\`neg-\${index}\`} className="review-item negative">
                        <p>{example}</p>
                      </div>
                    ))
                  ) : (
                    <p style={{ color: '#6b7280', fontStyle: 'italic' }}>
                      No negative reviews available for this driver.
                    </p>
                  )}
                </div>
                
                {/* Neutral Reviews Section (if any) */}
                {neutralExamples.length > 0 && (
                  <div>
                    <h4 style={{ 
                      fontSize: '1.125rem', 
                      fontWeight: 500, 
                      color: '#6b7280',
                      marginBottom: '12px',
                      paddingBottom: '8px',
                      borderBottom: '1px solid #e5e7eb'
                    }}>
                      Neutral Reviews ({neutralExamples.length})
                    </h4>
                    {neutralExamples.map((example, index) => (
                      <div key={\`neu-\${index}\`} classNa`,id:`P9y5QPgzX`,layoutId:`P9y5QPgzX`,radius:`0px`,style:{height:`100%`,width:`100%`},type:`html`,url:`https://commoninja.site/ed87d83d-634e-486f-8671-eb2c26471393`,width:`100%`,zoom:1})})})]}),s(`div`,{id:`overlay`})]})})}),[`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,`.framer-sFr01.framer-1ftbf4u, .framer-sFr01 .framer-1ftbf4u { display: block; }`,`.framer-sFr01.framer-14u92tt { background-color: var(--token-45eccdde-722c-4190-9ec6-106074155b3f, #ffffff); height: 1080px; overflow: hidden; position: relative; width: 1200px; }`,`.framer-sFr01 .framer-z0c6ch-container { flex: none; height: 522px; left: -10px; position: absolute; top: 77px; width: 634px; }`,`.framer-sFr01 .framer-5hpghs-container { flex: none; height: 375px; left: 632px; position: absolute; top: 121px; width: 547px; }`,`.framer-sFr01 .framer-1ldzc76-container { flex: none; height: 522px; left: 534px; position: absolute; top: 540px; width: 634px; }`],`framer-sFr01`),Q=Z,Z.displayName=`Page`,Z.defaultProps={height:1080,width:1200},b(Z,[{explicitInter:!0,fonts:[]},...W],{supportsExplicitInterCodegen:!0}),$={exports:{default:{type:`reactComponent`,name:`FramerKeaMaGMPy`,slots:[],annotations:{framerAcceptsLayoutTemplate:`false`,framerComponentViewportWidth:`true`,framerDisplayContentsDiv:`false`,framerImmutableVariables:`true`,framerIntrinsicHeight:`1080`,framerScrollSections:`* @framerResponsiveScreen`,framerCanvasComponentVariantDetails:`{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]}}}`,framerColorSyntax:`true`,framerAutoSizeImages:`true`,framerContractVersion:`1`,framerIntrinsicWidth:`1200`}},Props:{type:`tsType`,annotations:{framerContractVersion:`1`}},__FramerMetadata__:{type:`variable`}}}}))();export{$ as __FramerMetadata__,Q as default};
//# sourceMappingURL=cfHVhFJ96hLVdot1-Sa4lb-jElPky8T58g7JG_iB40c.WE8juZQu.mjs.map