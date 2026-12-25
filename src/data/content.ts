export const registrationUrl = "https://docs.google.com/forms/d/e/1FAIpQLScD_Y86bbMJ5cx5wabySzBBPX0wMALK0l253qtHp8VbASmTzA/viewform";
export const checklistUrl = "/downloads/JazzHQ-AI-Harness-Implementation-Checklist.pdf";
export const architecture = [
  {id:"01",title:"AI model",kind:"Reasoning",description:"Interprets the request, proposes an answer or selects a next step. It does not automatically have access to business systems."},
  {id:"02",title:"Context & instructions",kind:"Direction",description:"Defines the task, format, policies, available information and boundaries. Keep instructions separate from untrusted retrieved content."},
  {id:"03",title:"Tool execution",kind:"Action layer",description:"Runs permitted functions such as searching a knowledge base or creating a draft, with validated inputs and outputs."},
  {id:"04",title:"Data access",kind:"Information",description:"Retrieves only relevant, authorized records. Apply identity checks, freshness rules and source attribution."},
  {id:"05",title:"Permissions",kind:"Control",description:"Enforces least-privilege access to data and actions in application code, not just the prompt."},
  {id:"06",title:"State & memory",kind:"Continuity",description:"Tracks work in progress and stores selected information where necessary, with explicit retention boundaries."},
  {id:"07",title:"Error handling",kind:"Recovery",description:"Detects failures, retries safely when appropriate, avoids duplicate side effects and escalates uncertain cases."},
  {id:"08",title:"Monitoring & evaluation",kind:"Reliability",description:"Records useful traces, checks outcomes against examples, and reviews failures, latency, costs and policy adherence."},
];
export const comparisons=[
  {title:"AI model",tag:"The brain",description:"Generates and reasons from the input it receives.",example:"Suggests a support reply using the text supplied."},
  {title:"AI harness",tag:"The operating system around it",description:"Provides context, governed tool access, execution, state and safeguards.",example:"Fetches an authorized policy article, checks access and prepares a draft."},
  {title:"AI agent",tag:"A goal-directed system",description:"May select and sequence actions to complete a goal, within its boundaries.",example:"Decides to look up a policy, compare options, draft, then ask for approval."}
];
export const workflows=[
  {number:"01",title:"Customer support",subtitle:"Answer with the right information, not just plausible text.",steps:["Receive support question","Retrieve authorized help articles","Draft an attributed response","Human reviews before sensitive send"],guard:"Permission boundary: customer-specific records. Escalation: missing policy, unclear identity or low confidence.",metric:"Review factual accuracy and escalation rate."},
  {number:"02",title:"Sales research",subtitle:"Make outreach more relevant without auto-sending surprises.",steps:["Choose a target account","Search approved CRM and public signals","Summarize sources and draft follow-up","Rep approves external communication"],guard:"Permission boundary: CRM scopes and private notes. Recovery: rate limits or outdated records; do not invent account claims.",metric:"Review evidence coverage, edit rate and outreach appropriateness."},
  {number:"03",title:"Engineering assistance",subtitle:"Move from suggestion to verified change within limits.",steps:["Read approved repository scope","Inspect files and plan a small change","Run allowed checks in sandbox","Human reviews diff before merge"],guard:"Permission boundary: sandbox commands and repo paths. Recovery: failed tests, timeouts, or unsafe operations block promotion.",metric:"Review tests passing, diff correctness and rollback readiness."},
];
export const roadmap=[
  {title:"Define the business task",detail:"Pick one valuable, bounded job, its trigger, owner, expected output and escalation path.",mistake:"Starting with an unlimited 'do anything' assistant."},
  {title:"Select an appropriate model",detail:"Balance quality, latency, cost and data-handling requirements; verify on real representative cases.",mistake:"Assuming the largest model solves missing access or workflow design."},
  {title:"Map tools and information",detail:"Inventory read/write actions, systems of record and freshness needs. Validate tool schemas.",mistake:"Giving unrestricted access to every system by default."},
  {title:"Establish permissions",detail:"Enforce least privilege server-side, isolate secrets and define approval for high-impact actions.",mistake:"Treating a written instruction as an access-control mechanism."},
  {title:"Define execution and recovery",detail:"Set timeouts, retries, idempotency checks, state transitions and clear stop conditions.",mistake:"Repeating a payment, email or update after an ambiguous failure."},
  {title:"Evaluate and monitor results",detail:"Build a test set, inspect failures, trace tool usage and establish human ownership for incidents.",mistake:"Shipping after one successful example with no ongoing evaluation."}
];
export const faqs=[
  {q:"Is 'AI harness' an official, universally fixed term?",a:"No. Teams use the term differently. Here it means the surrounding software that supplies context, tools, controls, execution and operational feedback to a model."},
  {q:"Does every AI application need an agent?",a:"No. Retrieval plus a fixed workflow or even a well-designed prompt can be a better choice for straightforward tasks. Choose autonomy only when it creates measurable value."},
  {q:"Is a harness the same as an orchestration framework?",a:"Not exactly. Orchestration is often part of a harness. A harness may also include permissions, runtime isolation, data connectors, logging, evaluations and operator controls."},
  {q:"Does memory mean saving every conversation?",a:"No. State can be ephemeral; persistent memory is optional and needs a retention policy and access controls. Store only what is necessary."},
  {q:"Can the interactive explorer actually call tools?",a:"No. It is an illustrative, client-side simulation. It does not contact AI services, store settings or process sensitive data."},
  {q:"What should we ship first?",a:"A narrow read-only workflow with clear success metrics, evaluation cases, permissions and a human fallback. Add write actions after trust has been demonstrated."},
];
export const resources=[
  {name:"Anthropic — Effective harnesses for long-running agents",url:"https://www.anthropic.com/research/effective-harnesses-for-long-running-agents",note:"Context handoffs and continuity across agent sessions."},
  {name:"OpenAI — A practical guide to building agents",url:"https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/",note:"Models, tools, orchestration, guardrails and intervention."},
  {name:"LangGraph — Runtime overview",url:"https://docs.langchain.com/oss/python/langgraph/overview",note:"Durable execution, explicit control flow, state and humans in the loop."},
  {name:"LangGraph — Persistence",url:"https://docs.langchain.com/oss/python/langgraph/persistence",note:"Thread state, checkpoints and optional long-term stores."}
];
