"use client";
import { useState } from "react";
const options=[
 {key:"tools",label:"Tools",desc:"Run pre-defined external actions"},
 {key:"data",label:"Data access",desc:"Retrieve authorized information"},
 {key:"memory",label:"Memory",desc:"Keep continuity across steps"},
 {key:"permissions",label:"Permissions",desc:"Enforce allowed resources and actions"},
 {key:"approval",label:"Human approval",desc:"Require a person for consequential actions"},
] as const;
type Key=(typeof options)[number]["key"];
const initial:Record<Key,boolean>={tools:true,data:true,memory:false,permissions:true,approval:true};
export function HarnessExplorer(){
 const [enabled,setEnabled]=useState<Record<Key,boolean>>(initial);
 const n=Object.values(enabled).filter(Boolean).length;
 const explanation=[
  enabled.tools ? "Can invoke configured tools to perform steps." : "Can generate text, but cannot execute external actions.",
  enabled.data ? "Can use connected information, subject to real authorization." : "Must rely on information supplied in its prompt; cannot look up live records.",
  enabled.memory ? "Can maintain selected context between steps when a storage policy exists." : "Starts each illustrative run without saved history.",
  enabled.permissions ? "A policy layer can restrict which resources and actions are allowed." : "Unsafe configuration: the scenario lacks an explicit authorization enforcement layer.",
  enabled.approval ? "High-impact actions require human review before proceeding." : "High-impact actions have no human review gate in this scenario."
 ];
 const risk=!enabled.permissions?"High risk — authorization controls missing":!enabled.approval?"Review required — no approval gate": "Guarded example — still needs testing";
 return <div className="explorer" aria-label="Conceptual AI harness explorer">
  <div className="explorer-controls"><div className="explorer-heading"><span>CONFIGURATION</span><button type="button" onClick={()=>setEnabled(initial)}>Reset setup ↺</button></div><p className="explorer-intro">Change the switches. The example updates instantly; nothing is sent to a server.</p>
  {options.map(o=><label className="switch-row" key={o.key}><span><strong>{o.label}</strong><small>{o.desc}</small></span><input type="checkbox" checked={enabled[o.key]} onChange={e=>setEnabled(v=>({...v,[o.key]:e.target.checked}))} aria-label={`Enable ${o.label}`}/><span className="switch-track" aria-hidden="true" /></label>)}
  </div><div className="explorer-result" aria-live="polite"><div className="result-top"><span className="result-kicker">ILLUSTRATIVE CAPABILITY PROFILE</span><span className="count-chip">{n} / 5 enabled</span></div><h3>{enabled.tools&&enabled.data?"Connected assistant":enabled.tools?"Action-capable assistant":"Knowledge-only assistant"}</h3><p className="risk-label">{risk}</p><div className="profile-list">{explanation.map((s,i)=><div className="profile-item" key={i}><span className={enabled[options[i].key]?"status-dot active":"status-dot"}/><p>{s}</p></div>)}</div><p className="sim-notice">Conceptual simulation only. Switches illustrate trade-offs, not real enforcement, agent execution or security guarantees.</p></div>
 </div>;
}
