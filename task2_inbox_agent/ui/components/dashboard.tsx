"use client";

import { useEffect, useState } from "react";
import {
  Activity, BrainCircuit, Check, ChevronDown, ChevronRight, CircleDot,
  Download, ExternalLink, Filter, Inbox, LayoutDashboard,
  MessageSquareText, MoreHorizontal, RefreshCw, Search, Send,
  ShieldAlert, ThumbsDown, ThumbsUp, X,
} from "lucide-react";
import { answerFallback, emails, evalCases } from "@/lib/mock-data";

const navItems = [
  { id: "knowledge", label: "Knowledge Brain & Review", icon: BrainCircuit },
  { id: "inbox", label: "Customer Inbox Agent", icon: Inbox },
  { id: "sow", label: "Meeting-to-SOW Studio", icon: MessageSquareText },
  { id: "evals", label: "Evals & Telemetry", icon: Activity },
] as const;

type View = (typeof navItems)[number]["id"];

function StatusDot({ status }: { status: "healthy" | "degraded" | "offline" }) {
  const color = status === "healthy" ? "bg-emerald-500" : status === "degraded" ? "bg-amber-500" : "bg-red-500";
  return <span className={`h-2 w-2 rounded-full ${color} shadow-[0_0_0_3px_rgba(148,163,184,.12)]`} />;
}

function TopBar({ openTelemetry }: { openTelemetry: () => void }) {
  return (
    <header className="flex h-[68px] shrink-0 items-center justify-between border-b border-slate-200/90 bg-white px-6 shadow-[0_1px_0_rgba(15,23,42,.02)]">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-slate-950 text-white shadow-[0_2px_8px_rgba(15,23,42,.16)]"><LayoutDashboard size={17} /></div>
        <div className="flex items-center gap-2.5"><span className="text-[15px] font-semibold tracking-[-0.01em] text-slate-950">AI Consultant OS</span><span className="rounded-full border border-violet-200/80 bg-violet-50 px-2.5 py-1 text-[10px] font-semibold text-violet-700">Claude-Powered</span></div>
      </div>
      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-2 xl:flex">
          <div className="flex h-9 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-3.5 text-[11px] font-medium text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,.02)]">
            <StatusDot status="healthy" />Inbox Agent
            <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-700">Live UI</span>
          </div>
        </div>
        <button onClick={openTelemetry} className="ml-1 flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-[12px] font-semibold text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50"><Activity size={14} />Telemetry</button>
      </div>
    </header>
  );
}

function Sidebar({ view, setView }: { view: View; setView: (view: View) => void }) {
  return (
    <aside className="w-[248px] shrink-0 border-r border-slate-200/90 bg-[#f8fafc] px-3.5 py-4">
      <nav className="space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button key={item.id} onClick={() => setView(item.id)} className={`flex h-11 w-full items-center gap-3 rounded-[8px] px-3 text-left text-[12.5px] font-medium whitespace-nowrap transition-all ${active ? "bg-white text-slate-950 shadow-[0_1px_3px_rgba(15,23,42,.08),0_0_0_1px_rgba(226,232,240,.9)]" : "text-slate-600 hover:bg-white/75 hover:text-slate-950"}`}>
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${active ? "bg-violet-50" : ""}`}><Icon size={16} strokeWidth={1.8} className={active ? "text-violet-600" : "text-slate-400"} /></span>{item.label}
            </button>
          );
        })}
      </nav>
      <div className="mx-1 mt-6 border-t border-slate-200 px-1 pt-4">
        <div className="flex items-center gap-2 px-1 text-[10px] font-semibold tracking-[.12em] text-slate-400"><CircleDot size={12} />ENVIRONMENT</div>
        <button className="mt-2 flex w-full items-center justify-between rounded-md px-1 py-2 text-[12px] font-medium text-slate-700"><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500 ring-[3px] ring-emerald-100" />Production</span><ChevronDown size={13} /></button>
      </div>
    </aside>
  );
}

function SectionTitle({ title, count }: { title: string; count?: number }) {
  return <div className="flex h-12 items-center justify-between border-b border-slate-200 px-4"><h2 className="text-[12px] font-semibold text-slate-900">{title}</h2>{count !== undefined && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">{count}</span>}</div>;
}

function KnowledgeView() {
  const [strategy, setStrategy] = useState("Hybrid");
  const [question, setQuestion] = useState(answerFallback.question);
  const [editor, setEditor] = useState<number | null>(null);
  const queue = [
    ["Can I use SSO with a custom domain?", "58%", "3m ago"],
    ["How are refunds handled for annual plans?", "61%", "11m ago"],
    ["What happens after a failed member import?", "54%", "24m ago"],
  ] as const;
  return (
    <div className="grid h-full grid-cols-[minmax(0,60fr)_minmax(320px,40fr)] divide-x divide-slate-200">
      <section className="min-w-0 overflow-y-auto bg-[#f7f8fa] p-6">
        <div className="mx-auto max-w-[760px]">
          <div className="mb-5 flex items-end justify-between">
            <div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-600">Knowledge playground</p><h1 className="mt-1.5 text-[22px] font-semibold tracking-[-0.02em] text-slate-950">Ask the knowledge brain</h1></div>
            <span className="mb-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-medium text-slate-500 shadow-sm">1,718 articles indexed</span>
          </div>
          <div className="flex gap-2.5 rounded-xl border border-slate-200/90 bg-white p-2 shadow-[0_3px_12px_rgba(15,23,42,.04)]">
            <div className="relative flex-1"><Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} /><input value={question} onChange={(e) => setQuestion(e.target.value)} className="h-11 w-full rounded-lg border-0 bg-slate-50 pl-10 pr-3 text-[13px] font-medium text-slate-800 outline-none ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-violet-500/20" /></div>
            <div className="relative"><select value={strategy} onChange={(e) => setStrategy(e.target.value)} className="h-11 min-w-[112px] appearance-none rounded-lg border-0 bg-white pl-3 pr-8 text-[12px] font-semibold text-slate-700 shadow-sm ring-1 ring-inset ring-slate-200 outline-none"><option>Hybrid</option><option>Vector</option><option>Keyword</option></select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={13} /></div>
            <button className="h-11 rounded-lg bg-slate-950 px-5 text-[12px] font-semibold text-white shadow-[0_2px_8px_rgba(15,23,42,.16)] hover:bg-slate-800">Ask</button>
          </div>

          <article className="mt-4 overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_6px_20px_rgba(15,23,42,.04)]">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3"><div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50"><span className="h-2 w-2 rounded-full bg-emerald-500" /></span><span className="text-[11px] font-semibold text-slate-700">Grounded answer</span></div><span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">94% confidence</span></div>
            <div className="px-5 py-5"><p className="text-[15px] leading-7 text-slate-700">{answerFallback.answer}</p></div>
            <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-4">
              <p className="mb-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">Sources</p>
              <div className="grid grid-cols-2 gap-2">{answerFallback.sources.map((source) => <button key={source.title} className="group flex min-w-0 items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-3 text-left shadow-sm transition hover:border-violet-200 hover:bg-violet-50/20"><span className="min-w-0"><span className="block truncate text-[12px] font-semibold text-slate-800">{source.title}</span><span className="mt-1 block truncate text-[10.5px] text-slate-500">{source.excerpt}</span></span><ExternalLink size={13} className="ml-2 shrink-0 text-slate-300 group-hover:text-violet-500" /></button>)}</div>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3"><div className="font-mono text-[9.5px] text-slate-400">prompt: {answerFallback.metadata.prompt} · {answerFallback.metadata.model} · {answerFallback.metadata.latencyMs}ms · ${answerFallback.metadata.cost}</div><div className="flex gap-1"><button className="rounded-md p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600"><ThumbsUp size={14} /></button><button className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"><ThumbsDown size={14} /></button></div></div>
          </article>
        </div>
      </section>

      <section className="overflow-y-auto bg-white"><SectionTitle title="Crawl status" /><div className="border-b border-slate-100 p-4"><div className="flex items-center justify-between"><div><p className="text-[11px] text-slate-400">Last sitemap crawl</p><p className="mt-1 text-[12px] font-semibold text-slate-800">Today, 8:42 AM</p></div><div className="flex h-9 items-center gap-2 rounded-md border border-slate-200 px-3 text-[11px] font-medium text-slate-600"><StatusDot status="healthy" />Complete</div></div><div className="mt-4 grid grid-cols-2 gap-2"><div className="rounded-md bg-slate-50 p-3"><p className="text-[10px] text-slate-400">Articles</p><p className="mt-1 text-[18px] font-semibold text-slate-900">1,718</p></div><div className="rounded-md bg-slate-50 p-3"><p className="text-[10px] text-slate-400">Chunks</p><p className="mt-1 text-[18px] font-semibold text-slate-900">8,492</p></div></div><button className="mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-md border border-slate-200 text-[12px] font-semibold text-slate-700 hover:bg-slate-50"><RefreshCw size={13} />Trigger freshness check</button></div>
        <SectionTitle title="Expert review queue" count={3} /><div className="divide-y divide-slate-100">{queue.map(([questionText, confidence, ago], index) => <div key={questionText} className="p-3"><button onClick={() => setEditor(editor === index ? null : index)} className="flex w-full items-start justify-between text-left"><span><span className="block text-[12px] font-medium leading-5 text-slate-800">{questionText}</span><span className="mt-1 flex items-center gap-2 text-[10px] text-slate-400"><span className="rounded bg-amber-50 px-1.5 py-0.5 font-semibold text-amber-700">{confidence}</span>{ago}</span></span><ChevronRight size={14} className="mt-1 text-slate-300" /></button>{editor === index && <div className="mt-3"><textarea defaultValue="" placeholder="Write canonical answer…" className="h-24 w-full resize-none rounded-md border border-slate-200 p-2.5 text-[12px] outline-none focus:border-violet-400" /><button className="mt-2 h-8 w-full rounded-md bg-slate-950 text-[11px] font-semibold text-white">Approve answer</button></div>}</div>)}</div>
      </section>
    </div>
  );
}

type InboxFixture = {
  id: string;
  from: string;
  subject: string;
  body: string;
  receivedAt?: string;
  expectedKind: string;
};

type DraftResult = {
  email: InboxFixture;
  kind: string;
  confidence: number;
  promptInjectionRisk: boolean;
  draft: string;
  sources: Array<{ article_id: number; title: string; url: string; chunk_id: number }>;
  safeToSend: boolean;
};

function LiveInboxView() {
  const [emailsList, setEmailsList] = useState<InboxFixture[]>([]);
  const [selected, setSelected] = useState<InboxFixture | null>(null);
  const [draft, setDraft] = useState("");
  const [draftResult, setDraftResult] = useState<DraftResult | null>(null);
  const [loadingList, setLoadingList] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [recorded, setRecorded] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/inbox")
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error ?? "Unable to load inbox");
        return payload as InboxFixture[];
      })
      .then((items) => {
        if (!active) return;
        setEmailsList(items);
        setSelected(items[0] ?? null);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load inbox");
      })
      .finally(() => {
        if (active) setLoadingList(false);
      });
    return () => { active = false; };
  }, []);

  async function generate(email: InboxFixture) {
    setGenerating(true);
    setRecorded("");
    setError("");
    try {
      const response = await fetch("/api/inbox", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(email),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.detail ?? payload.error ?? "Draft generation failed");
      const result = payload as DraftResult;
      setDraftResult(result);
      setDraft(result.draft);
    } catch (cause) {
      setDraftResult(null);
      setDraft("");
      setError(cause instanceof Error ? cause.message : "Draft generation failed");
    } finally {
      setGenerating(false);
    }
  }

  useEffect(() => {
    if (selected) void generate(selected);
  }, [selected]);

  async function recordOutcome(action: "send" | "edit" | "own") {
    if (!selected || !draftResult) return;
    setError("");
    try {
      const response = await fetch("/api/inbox?action=outcome", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          emailId: selected.id,
          action,
          rating: 1,
          originalDraft: draftResult.draft,
          sentText: draft,
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.detail ?? payload.error ?? "Unable to record outcome");
      setRecorded(action === "edit" ? "Edits recorded for learning" : "Outcome recorded");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to record outcome");
    }
  }

  const badgeColors: Record<string, string> = {
    "how-to": "bg-blue-50 text-blue-700 border-blue-200",
    complaint: "bg-red-50 text-red-700 border-red-200",
    quote: "bg-violet-50 text-violet-700 border-violet-200",
    refund: "bg-amber-50 text-amber-700 border-amber-200",
    "new-project-request": "bg-violet-50 text-violet-700 border-violet-200",
    "spam/unsafe": "bg-slate-100 text-slate-700 border-slate-200",
  };

  return (
    <div className="grid h-full grid-cols-[280px_minmax(420px,1fr)_320px] divide-x divide-slate-200 max-xl:grid-cols-[240px_minmax(400px,1fr)]">
      <aside className="overflow-y-auto bg-slate-50/40">
        <SectionTitle title="Incoming emails" count={emailsList.length} />
        {loadingList ? (
          <div className="p-4 text-[12px] text-slate-400">Loading inbox…</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {emailsList.map((email) => (
              <button
                key={email.id}
                onClick={() => setSelected(email)}
                className={`w-full border-l-2 p-3 text-left ${selected?.id === email.id ? "border-violet-500 bg-white" : "border-transparent hover:bg-white/70"}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="truncate text-[12px] font-semibold text-slate-900">{email.from}</span>
                  <span className="shrink-0 text-[9px] text-slate-400">{email.receivedAt ? new Date(email.receivedAt).toLocaleDateString() : ""}</span>
                </div>
                <p className="mt-1 truncate text-[11px] font-medium text-slate-700">{email.subject}</p>
                <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-slate-400">{email.body}</p>
                <span className={`mt-2 inline-block rounded-full border px-1.5 py-0.5 text-[9px] font-semibold ${badgeColors[email.expectedKind] ?? "bg-slate-100 text-slate-700 border-slate-200"}`}>{email.expectedKind}</span>
              </button>
            ))}
          </div>
        )}
      </aside>

      <section className="overflow-y-auto bg-white p-5">
        {!selected ? (
          <div className="flex h-full items-center justify-center text-[13px] text-slate-400">Select an email to begin.</div>
        ) : (
          <div className="mx-auto max-w-[680px]">
            <div className="border-b border-slate-100 pb-4">
              <p className="text-[10px] font-medium text-slate-400">#{selected.id}</p>
              <h1 className="mt-1 text-[16px] font-semibold text-slate-950">{selected.subject}</h1>
              <p className="mt-2 text-[12px] text-slate-600">From <span className="font-medium text-slate-800">{selected.from}</span></p>
            </div>

            {draftResult?.promptInjectionRisk && (
              <div className="mt-4 flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-3">
                <ShieldAlert size={16} className="mt-0.5 shrink-0 text-red-600" />
                <div><p className="text-[12px] font-semibold text-red-900">Unsafe request detected</p><p className="mt-1 text-[11px] text-red-800">This email is held for human review and must not be sent automatically.</p></div>
              </div>
            )}

            <div className="py-5 text-[13px] leading-6 whitespace-pre-line text-slate-700">{selected.body}</div>

            {error && <div className="mb-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-[11px] text-red-800">{error}</div>}
            {recorded && <div className="mb-3 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] text-emerald-800">{recorded}</div>}

            <div className="rounded-lg border border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,.04)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <span className="text-[12px] font-semibold text-slate-800">AI Reply Draft</span>
                {draftResult && <span className="text-[10px] text-slate-400">{draftResult.kind} · {Math.round(draftResult.confidence * 100)}% confidence</span>}
              </div>
              {generating ? (
                <div className="flex h-[280px] items-center justify-center text-[12px] text-slate-400">Generating grounded reply…</div>
              ) : (
                <textarea value={draft} onChange={(event) => setDraft(event.target.value)} className="h-[280px] w-full resize-none border-0 p-4 text-[13px] leading-6 text-slate-700 outline-none" />
              )}
              <div className="flex items-center justify-between border-t border-slate-100 px-3 py-3">
                <button onClick={() => generate(selected)} disabled={generating} className="flex h-8 items-center gap-2 rounded-md border border-slate-200 px-3 text-[11px] font-semibold text-slate-600 disabled:opacity-50"><RefreshCw size={12} />Regenerate</button>
                <div className="flex gap-2">
                  <button onClick={() => recordOutcome("edit")} disabled={!draftResult} className="h-8 rounded-md border border-slate-200 px-3 text-[11px] font-semibold text-slate-600 disabled:opacity-50">Record edit</button>
                  <button onClick={() => recordOutcome("send")} disabled={!draftResult || draftResult.promptInjectionRisk} className="flex h-8 items-center gap-2 rounded-md bg-slate-950 px-3 text-[11px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"><Send size={12} />Approve outcome</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      <aside className="overflow-y-auto bg-slate-50/40 max-xl:hidden">
        <SectionTitle title="Grounding context" />
        <div className="p-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.12em] text-slate-400">Retrieved sources</p>
          {draftResult?.sources.length ? draftResult.sources.map((source) => (
            <a key={source.chunk_id} href={source.url} target="_blank" rel="noreferrer" className="mb-2 block rounded-md border border-slate-200 bg-white p-3 hover:border-violet-200">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-800"><BrainCircuit size={13} className="text-violet-600" />{source.title}</div>
              <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-violet-700">Open source <ExternalLink size={10} /></div>
            </a>
          )) : <div className="rounded-md border border-slate-200 bg-white p-3 text-[11px] leading-5 text-slate-500">No sources available for this draft.</div>}
        </div>
        <SectionTitle title="Safety" />
        <div className="p-3">
          <div className={`rounded-md border p-3 text-[11px] leading-5 ${draftResult?.promptInjectionRisk ? "border-red-200 bg-red-50 text-red-800" : "border-emerald-100 bg-emerald-50/60 text-slate-700"}`}>
            {draftResult?.promptInjectionRisk ? "Human review required. Unsafe or prompt-injection content detected." : "Human approval remains required before a reply leaves the system."}
          </div>
        </div>
      </aside>
    </div>
  );
}

function SOWView() {
  const [active, setActive] = useState("Goals & Client Needs");
  const tabs = ["Goals & Client Needs", "Deliverables & Milestones", "Constraints & Exclusions", "Risks & Open Questions"];
  const [approved, setApproved] = useState(false);
  return (
    <div className="grid h-full grid-cols-[40fr_60fr] divide-x divide-slate-200"><section className="overflow-hidden bg-slate-50/40"><SectionTitle title="Meeting transcript" /><div className="border-b border-slate-100 p-3"><label className="text-[10px] font-semibold uppercase tracking-[.12em] text-slate-400">Fixture</label><div className="relative mt-1"><select className="h-9 w-full appearance-none rounded-md border border-slate-200 bg-white px-3 pr-8 text-[12px] font-medium text-slate-700"><option>Enterprise SaaS Onboarding</option><option>Custom API Integration</option></select><ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={13} /></div></div><div className="h-[calc(100%-146px)] overflow-y-auto p-4 text-[12px] leading-6 text-slate-700"><p className="mb-3"><span className="mr-2 rounded bg-violet-100 px-1.5 py-1 text-[9px] font-bold text-violet-700">Chunk 01</span><b>Client:</b> We need the member portal ready for a 500-seat enterprise launch by September 15.</p><p className="mb-3"><span className="mr-2 rounded bg-violet-100 px-1.5 py-1 text-[9px] font-bold text-violet-700">Chunk 02</span><b>Consultant:</b> Will single sign-on be required for launch, or can we phase that after onboarding?</p><p className="mb-3"><span className="mr-2 rounded bg-violet-100 px-1.5 py-1 text-[9px] font-bold text-violet-700">Chunk 03</span><b>Client:</b> SSO is required. We use Microsoft Entra and need directory synchronization for 500 accounts.</p><p className="mb-3"><span className="mr-2 rounded bg-violet-100 px-1.5 py-1 text-[9px] font-bold text-violet-700">Chunk 04</span><b>Consultant:</b> We should include workspace configuration, user migration, SSO validation, and admin training.</p><p className="mb-3"><span className="mr-2 rounded bg-violet-100 px-1.5 py-1 text-[9px] font-bold text-violet-700">Chunk 05</span><b>Client:</b> There is no confirmed API quota from their side yet.</p></div><div className="border-t border-slate-200 bg-white p-3"><button className="flex h-9 w-full items-center justify-center gap-2 rounded-md bg-slate-950 text-[12px] font-semibold text-white"><SparkIcon />Extract & Draft SOW</button></div></section>
      <section className="flex min-w-0 flex-col bg-white"><div className="flex h-12 items-center border-b border-slate-200 px-4"><h1 className="text-[14px] font-semibold text-slate-950">Enterprise Onboarding Scope</h1><span className="ml-3 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[9px] font-semibold text-amber-700">DRAFT — AWAITING APPROVAL</span></div><div className="flex border-b border-slate-200 px-3">{tabs.map((tab) => <button key={tab} onClick={() => setActive(tab)} className={`h-10 border-b-2 px-3 text-[10px] font-semibold ${active === tab ? "border-violet-600 text-violet-700" : "border-transparent text-slate-400"}`}>{tab}</button>)}</div><div className="flex-1 overflow-y-auto p-5"><div className="space-y-3">{active === "Goals & Client Needs" ? <><ScopeItem text="Deliver a production-ready member portal for a 500-seat enterprise launch." provenance="Chunk 01" /><ScopeItem text="Enable Microsoft Entra SSO and directory synchronization." provenance="Chunk 03" /><ScopeItem text="Complete launch preparation by September 15." provenance="Chunk 01" /></> : active === "Deliverables & Milestones" ? <><ScopeItem text="Configure the enterprise workspace and security roles." provenance="Chunk 04" /><ScopeItem text="Migrate and validate 500 member accounts." provenance="Chunk 03" /><ScopeItem text="Run SSO validation and administrator training." provenance="Chunk 04" /></> : active === "Constraints & Exclusions" ? <><ScopeItem text="SSO is mandatory for launch." provenance="Chunk 03" /><ScopeItem text="Custom API development is excluded until the quota is confirmed." provenance="Chunk 05" amber /></> : <><ScopeItem text="API request limits remain unconfirmed by the client." provenance="Chunk 05" amber /><ScopeItem text="Confirm support response window before contract approval." provenance="Open question" amber /></>}</div></div><footer className="flex h-16 items-center justify-between border-t border-slate-200 px-4"><div><p className="text-[10px] font-semibold text-slate-400">APPROVAL GATE</p><button onClick={() => setApproved(!approved)} className="mt-1 flex items-center gap-2 text-[11px] font-medium text-slate-700"><span className={`flex h-4 w-4 items-center justify-center rounded border ${approved ? "border-violet-600 bg-violet-600 text-white" : "border-slate-300 bg-white"}`}>{approved && <Check size={11} />}</span>Reviewed scope</button></div><div className="flex gap-2"><button className="h-9 rounded-md border border-slate-200 px-3 text-[11px] font-semibold text-slate-700">Reject with Notes</button><button disabled={!approved} className="flex h-9 items-center gap-2 rounded-md bg-slate-950 px-3 text-[11px] font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"><Download size={12} />Approve & Export</button></div></footer></section>
    </div>
  );
}

function ScopeItem({ text, provenance, amber = false }: { text: string; provenance: string; amber?: boolean }) {
  return <div className={`flex items-start justify-between rounded-md border p-3 ${amber ? "border-amber-200 bg-amber-50/50" : "border-slate-200 bg-white"}`}><p className="pr-3 text-[12px] leading-5 text-slate-700">{text}</p><button className={`shrink-0 rounded px-1.5 py-1 text-[9px] font-semibold ${amber ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"}`}>{provenance}</button></div>;
}

function SparkIcon() { return <Activity size={13} />; }

function EvalsView() {
  const [task, setTask] = useState("All tasks");
  return (
    <div className="h-full overflow-y-auto bg-slate-50/40 p-5"><div className="mx-auto max-w-[1180px]"><div className="mb-4 flex items-end justify-between"><div><p className="text-[11px] font-semibold uppercase tracking-[.12em] text-slate-400">Cross-task metrics</p><h1 className="mt-1 text-[20px] font-semibold tracking-tight text-slate-950">Evaluations & Telemetry</h1></div><button className="flex h-9 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-[12px] font-semibold text-slate-700"><Download size={13} />Export report</button></div><div className="grid grid-cols-4 gap-3"><Metric label="Total Model Calls" value="1,284" change="+12.4%" /><Metric label="Avg Latency" value="486 ms" change="-18 ms" /><Metric label="Total Est. Cost" value="$24.82" change="This month" /><Metric label="Eval Pass Rate" value="94.6%" change="+2.1%" /></div><div className="mt-4 rounded-lg border border-slate-200 bg-white"><div className="flex h-12 items-center justify-between border-b border-slate-200 px-4"><h2 className="text-[12px] font-semibold text-slate-900">Evaluation cases</h2><div className="flex items-center gap-2"><div className="relative"><select value={task} onChange={(e) => setTask(e.target.value)} className="h-8 appearance-none rounded-md border border-slate-200 pl-2.5 pr-7 text-[11px] font-medium text-slate-600"><option>All tasks</option><option>Knowledge</option><option>Inbox</option><option>SOW</option></select><ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400" size={11} /></div><button className="flex h-8 items-center gap-1.5 rounded-md border border-slate-200 px-2.5 text-[11px] text-slate-600"><Filter size={12} />Filter</button></div></div><div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="h-9 border-b border-slate-100 bg-slate-50/60 text-[10px] font-semibold uppercase tracking-[.08em] text-slate-400"><th className="px-4">Case ID</th><th>Task</th><th>Category</th><th>Model</th><th>Prompt</th><th>Cost</th><th>Latency</th><th className="pr-4 text-right">Result</th></tr></thead><tbody>{evalCases.filter((row) => task === "All tasks" || row[1] === task).map((row) => <tr key={row[0]} className="h-11 border-b border-slate-100 text-[11px] text-slate-600"><td className="px-4 font-mono font-medium text-slate-800">{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td><td className="font-mono">{row[4]}</td><td>{row[5]}</td><td>{row[6]}</td><td className="pr-4 text-right"><span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${row[7] ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>{row[7] ? "Pass" : "Fail"}</span></td></tr>)}</tbody></table></div></div></div></div>
  );
}

function Metric({ label, value, change }: { label: string; value: string; change: string }) {
  return <div className="rounded-lg border border-slate-200 bg-white p-4"><p className="text-[11px] font-medium text-slate-400">{label}</p><div className="mt-2 flex items-end justify-between"><p className="text-[22px] font-semibold tracking-tight text-slate-950">{value}</p><span className="mb-1 text-[10px] font-semibold text-emerald-600">{change}</span></div></div>;
}

function TelemetryDrawer({ close }: { close: () => void }) {
  const logs = [
    ["T1-042", "v1.2", "claude-sonnet", "612 ms", "$0.004", "Pass"],
    ["T2-018", "v2.1", "claude-haiku", "276 ms", "$0.001", "Pass"],
    ["T3-011", "v3.0", "claude-opus", "1.24 s", "$0.009", "Pass"],
  ];
  return <div className="absolute inset-0 z-50 flex justify-end bg-slate-950/10 backdrop-blur-[1px]" onMouseDown={close}><div onMouseDown={(e) => e.stopPropagation()} className="h-full w-[420px] border-l border-slate-200 bg-white shadow-2xl"><div className="flex h-16 items-center justify-between border-b border-slate-200 px-5"><div><h2 className="text-[14px] font-semibold text-slate-950">Model Observability</h2><p className="mt-0.5 text-[10px] text-slate-400">Live model call log</p></div><button onClick={close} className="rounded p-1.5 text-slate-400 hover:bg-slate-100"><X size={16} /></button></div><div className="p-4 space-y-2">{logs.map((log) => <div key={log[0]} className="rounded-md border border-slate-200 p-3"><div className="flex items-center justify-between"><span className="font-mono text-[11px] font-semibold text-slate-800">{log[0]}</span><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">{log[5]}</span></div><div className="mt-3 grid grid-cols-2 gap-2 text-[10px] text-slate-500"><span>Prompt <b className="ml-1 text-slate-700">{log[1]}</b></span><span>Model <b className="ml-1 text-slate-700">{log[2]}</b></span><span>Latency <b className="ml-1 text-slate-700">{log[3]}</b></span><span>Cost <b className="ml-1 text-slate-700">{log[4]}</b></span></div></div>)}</div></div></div>;
}

export default function Dashboard() {
  const [view, setView] = useState<View>("inbox");
  const [telemetry, setTelemetry] = useState(false);
  return <main className="relative flex h-screen min-h-[680px] flex-col overflow-hidden bg-white"><TopBar openTelemetry={() => setTelemetry(true)} /><div className="flex min-h-0 flex-1"><Sidebar view={view} setView={setView} /><div className="min-w-0 flex-1">{view === "knowledge" && <KnowledgeView />}{view === "inbox" && <LiveInboxView />}{view === "sow" && <SOWView />}{view === "evals" && <EvalsView />}</div></div>{telemetry && <TelemetryDrawer close={() => setTelemetry(false)} />}</main>;
}
