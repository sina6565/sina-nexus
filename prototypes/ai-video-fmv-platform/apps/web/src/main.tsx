import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
function App() {
  const [tab, setTab] = React.useState("video");
  const [result, setResult] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  async function run() {
    setBusy(true); setResult("");
    const path = tab === "video" ? "/api/v1/video-assurance/analyze" : "/api/v1/fmv/optimize";
    const body = tab === "video"
      ? { shots: [{id:"shot-1",characterId:"hero",wardrobeId:"coat",sceneId:"street",lightingProfile:"dusk"},{id:"shot-2",characterId:"hero",wardrobeId:"coat",sceneId:"street",lightingProfile:"dusk"}], rightsSignals: { sourceKnown: false, consentRecorded: false } }
      : { targetLtv: 40, variants: [{id:"A",impressions:1200,clicks:90,conversions:8,spend:120},{id:"B",impressions:80,clicks:8,conversions:1,spend:20}] };
    try { const r = await fetch("http://localhost:8787"+path,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)}); setResult(JSON.stringify(await r.json(),null,2)); }
    catch { setResult("API unavailable. Start the API service on port 8787."); }
    finally { setBusy(false); }
  }
  return <main><header><span className="mark">S</span><div><small>SINA NEXUS · RESEARCH PLATFORM</small><h1>Creative Intelligence</h1></div><span className="status">PROTOTYPE</span></header><nav><button className={tab==="video"?"active":""} onClick={()=>setTab("video")}>Video Assurance</button><button className={tab==="fmv"?"active":""} onClick={()=>setTab("fmv")}>FMV Ad Optimizer</button></nav><section><p className="eyebrow">{tab==="video"?"MODULE 01":"MODULE 02"}</p><h2>{tab==="video"?"Client-ready video quality":"Interactive film growth intelligence"}</h2><p>{tab==="video"?"Evaluate shot continuity and flag provenance, consent, brand and likeness risks for human review.":"Compare interactive story variants, calculate funnel indicators and flag CAC/LTV or sample-size concerns."}</p><button className="run" onClick={run} disabled={busy}>{busy?"Analyzing…":"Run sample analysis"}</button>{result&&<pre>{result}</pre>}</section><footer>Shared platform · Independent modules · Research prototype only</footer></main>;
}
createRoot(document.getElementById("root")!).render(<App/>);
