from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pathlib import Path
from textwrap import wrap
p=Path(__file__).parent/'public/downloads/JazzHQ-AI-Harness-Implementation-Checklist.pdf'
fonts=['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']
pdfmetrics.registerFont(TTFont('DVS',fonts[0])); pdfmetrics.registerFont(TTFont('DVS-Bold',fonts[1]))
W,H=595.28,841.89; bg=HexColor('#F7F6F2'); ink=HexColor('#242424'); muted=HexColor('#6A7077'); violet=HexColor('#564EF0'); line=HexColor('#E6E5EB'); green=HexColor('#14AE5D')
c=canvas.Canvas(str(p),pagesize=(W,H),pageCompression=1);c.setTitle('JazzHQ - AI Harness Implementation Checklist')
def txt(x,y,s,size=10,bold=False,color=ink):
 c.setFillColor(color); c.setFont('DVS-Bold' if bold else 'DVS',size);c.drawString(x,y,s)
def frame(page,title,kicker):
 c.setFillColor(bg);c.rect(0,0,W,H,stroke=0,fill=1)
 c.setFillColor(violet);c.roundRect(44,H-67,28,28,7,stroke=0,fill=1);txt(52,H-57,'J',14,True,HexColor('#FFFFFF'))
 txt(82,H-49,'JAZZHQ  /  ALL THAT JAZZ',10,True);txt(W-163,H-49,'EPISODE 02',9,True,violet)
 c.setStrokeColor(line);c.line(44,H-79,W-44,H-79)
 txt(44,H-114,kicker,9,True,violet);txt(44,H-150,title,21,True)
 c.setStrokeColor(line);c.line(44,54,W-44,54);txt(44,37,'Free educational resource  /  Review and adapt for your organization',8,False,muted)
 txt(W-88,37,f'{page} / 4',9,True,violet)
def sec(y,title,items):
 txt(44,y,title,12,True);y-=18
 for item in items:
  c.setStrokeColor(violet); c.roundRect(45,y-5,12,12,2,stroke=1,fill=0)
  lines=wrap(item,94)
  for j,line_text in enumerate(lines):txt(69,y+3-j*15,line_text,9,False,ink)
  y-=max(29,15*len(lines)+8)
 return y-13
def notes(y,label):
 txt(44,y,label,9,True,muted);y-=20;c.setStrokeColor(line)
 for _ in range(2):c.line(44,y,W-44,y);y-=24
frame(1,'AI Harness Implementation','PRINTABLE IMPLEMENTATION CHECKLIST')
txt(44,650,'Project / team:',10,True);c.setStrokeColor(line);c.line(141,647,526,647)
txt(44,620,'Owner:',10,True);c.line(96,617,325,617);txt(339,620,'Review date:',10,True);c.line(414,617,526,617)
txt(44,581,'Use this checklist to decide what to build, control and verify.',10)
txt(44,563,'Tick items as they are evidenced, not merely planned.',10,False,muted)
y=533
y=sec(y,'01 / Business scope and boundaries',[
 'One measurable user job, trigger and expected outcome are documented.',
 'Allowed data, tools, output destination and intended users are named.',
 'Risks, consequences, excluded actions and escalation owner are recorded.',
 'A simpler prompt or deterministic workflow has been considered.'
])
y=sec(y,'02 / Model and architecture',[
 'The model meets task quality, cost, speed and data-handling needs.',
 'Context and instruction sources are documented, prioritized and versioned.',
 'The model, orchestration, execution, storage and monitoring layers are mapped.',
 'Trust boundaries and assumptions are visible in the architecture review.'
])
notes(y,'Decision / architecture notes');c.showPage()
frame(2,'Permissions and security','PROTECT DATA AND CONTROL SIDE EFFECTS')
y=647
y=sec(y,'03 / Access and authorization',[
 'A user or service identity is checked before accessing private resources.',
 'Read versus write tools have explicit least-privilege scopes.',
 'Authorization is enforced by application code, not prompt wording alone.',
 'Secrets remain in managed server-side environments; none enter prompts or logs.',
 'Access is scoped by user, tenant and resource where applicable.'
])
y=sec(y,'04 / Data and tool safety',[
 'Retrieved data and tool results are treated as untrusted input.',
 'Tool inputs and outputs are validated using defined schemas.',
 'Sensitive data, retention, deletion and regional requirements are reviewed.',
 'Execution happens within a safe environment with network and command limits.',
 'High-impact operations have a human approval gate where required.'
])
notes(y,'Security reviewer / unresolved risks');c.showPage()
frame(3,'Execution and reliability','EXPECT FAILURES, DESIGN RECOVERY')
y=647
y=sec(y,'05 / Runtime, state and recovery',[
 'State boundaries are defined; optional memory has a retention policy.',
 'Timeouts, cancellation rules, maximum actions and stop conditions exist.',
 'Retries are bounded and safe; writes use idempotency or deduplication.',
 'Missing data, stale sources, rate limits and tool errors have fallback behavior.',
 'Ambiguous or risky outcomes route to a person instead of guessing.'
])
y=sec(y,'06 / Observability and evaluation',[
 'Representative normal, edge, adversarial and failure cases are tested.',
 'Evaluation checks factual correctness, tool use and authorization outcomes.',
 'Traces capture necessary steps while redacting sensitive information.',
 'Latency, cost, errors, unsafe attempts and human escalations are monitored.',
 'An owner reviews drift and feedback; rollback and incident response exist.'
])
notes(y,'Evaluation dataset / operational notes');c.showPage()
frame(4,'Go / no-go review','OPERATIONAL READINESS AND SIGN-OFF')
y=647
y=sec(y,'07 / Before launch',[
 'Pilot succeeds on agreed quality, security and outcome thresholds.',
 'An explicit on-call owner, escalation channel and support runbook exist.',
 'Permissions and approval paths were tested with denied scenarios.',
 'Users can see limitations, review actions and correct mistakes.',
 'Launch is staged; roll back or disable actions if outcomes degrade.'
])
txt(44,y,'Decision',12,True);y-=29
for item in ['Ready for restricted pilot','Changes needed before pilot','Do not launch']:
 c.setStrokeColor(violet);c.roundRect(45,y-5,12,12,2,stroke=1,fill=0);txt(69,y+3,item,10);y-=32
y-=7;notes(y,'Outstanding blockers and owner')
txt(44,163,'Reviewer:',10,True);c.line(111,159,330,159);txt(344,163,'Date:',10,True);c.line(383,159,526,159)
txt(44,124,'Primary reading',10,True,violet)
txt(44,108,'Anthropic: Effective harnesses for long-running agents',8,False,muted)
txt(44,94,'OpenAI: A practical guide to building agents',8,False,muted)
txt(44,80,'LangGraph: Overview and persistence documentation',8,False,muted)
c.save();print(str(p),p.stat().st_size)
