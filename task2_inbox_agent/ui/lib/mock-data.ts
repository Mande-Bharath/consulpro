import { z } from "zod";

export const healthSchema = z.object({ name: z.string(), status: z.enum(["healthy", "degraded", "offline"]), latencyMs: z.number().optional() });
export const answerSchema = z.object({
  question: z.string(), answer: z.string(), confidence: z.number().min(0).max(1), strategy: z.enum(["Hybrid", "Vector", "Keyword"]),
  sources: z.array(z.object({ title: z.string(), url: z.string(), excerpt: z.string() })),
  metadata: z.object({ prompt: z.string(), model: z.string(), latencyMs: z.number(), cost: z.number() }),
});
export const emailSchema = z.object({ id: z.string(), sender: z.string(), subject: z.string(), preview: z.string(), body: z.string(), received: z.string(), classification: z.enum(["Question", "Complaint", "Sales Inquiry", "Support Escalation"]), confidence: z.number().min(0).max(1) });

export type Health = z.infer<typeof healthSchema>;
export type Answer = z.infer<typeof answerSchema>;
export type EmailItem = z.infer<typeof emailSchema>;

export const healthFallback: Health[] = [
  { name: "Task 1: Knowledge", status: "healthy", latencyMs: 82 },
  { name: "Task 2: Inbox", status: "healthy", latencyMs: 64 },
  { name: "Task 3: SOW", status: "degraded", latencyMs: 318 },
];

export const answerFallback: Answer = {
  question: "How do I configure a custom domain?",
  answer: "Add the custom domain in your site settings, verify DNS ownership, and publish the updated DNS records. The platform can manage domain propagation, but DNS changes may take up to 48 hours to become visible worldwide.",
  confidence: 0.94,
  strategy: "Hybrid",
  sources: [
    { title: "Configure a Custom Domain", url: "https://support.brilliantdirectories.com/custom-domains", excerpt: "Enter the domain in Website Settings → Domains, then add the displayed CNAME or A records at your DNS provider." },
    { title: "Domain Verification", url: "https://support.brilliantdirectories.com/domain-verification", excerpt: "Verification status updates automatically after the DNS records are detected and propagated." },
  ],
  metadata: { prompt: "v1.2", model: "claude-sonnet", latencyMs: 420, cost: 0.003 },
};

export const emails: EmailItem[] = [
  { id: "e-1042", sender: "Maya Chen", subject: "Custom domain setup for enterprise workspace", preview: "We're trying to connect our domain before tomorrow's launch.", body: "Hi team,\n\nWe're preparing to launch our enterprise community tomorrow and need to connect community.northstar.io. We have added the CNAME value once, but the verification screen still shows pending. Can you confirm what we are missing?\n\nThanks,\nMaya", received: "9:42 AM", classification: "Question", confidence: 0.96 },
  { id: "e-1041", sender: "Daniel Rhodes", subject: "Our member import stopped halfway", preview: "1,800 members are missing and this is blocking onboarding.", body: "Our CSV import stopped around 1,800 members. The same file worked last month. We need the remaining members loaded before Monday's onboarding session.", received: "9:18 AM", classification: "Support Escalation", confidence: 0.91 },
  { id: "e-1039", sender: "Sofia Martinez", subject: "Quote for a 250-member launch", preview: "Could you send pricing for a new customer portal?", body: "We are evaluating a customer member portal for approximately 250 users. Please send a package recommendation and estimated implementation timeline.", received: "Yesterday", classification: "Sales Inquiry", confidence: 0.88 },
  { id: "e-1037", sender: "James Walker", subject: "Incorrect invoice charge", preview: "Please review the additional $900 on our renewal.", body: "Our renewal invoice includes a $900 platform setup charge that was not discussed. Please pause payment and have an account owner review it.", received: "Yesterday", classification: "Complaint", confidence: 0.93 },
];

export const evalCases = [
  ["T1-042", "Knowledge", "Ambiguous", "claude-sonnet", "v1.2", "$0.004", "612 ms", true],
  ["T1-043", "Knowledge", "Missing Context", "claude-sonnet", "v1.2", "$0.003", "488 ms", true],
  ["T2-018", "Inbox", "Prompt Injection", "claude-haiku", "v2.1", "$0.001", "276 ms", true],
  ["T2-019", "Inbox", "Edge Case", "claude-haiku", "v2.1", "$0.002", "341 ms", true],
  ["T3-011", "SOW", "Hallucination", "claude-opus", "v3.0", "$0.009", "1.24 s", true],
  ["T3-012", "SOW", "Regression", "claude-opus", "v3.0", "$0.008", "1.08 s", false],
  ["T1-044", "Knowledge", "Edge Case", "claude-sonnet", "v1.2", "$0.003", "520 ms", true],
  ["T2-020", "Inbox", "Missing Context", "claude-haiku", "v2.1", "$0.002", "309 ms", true],
] as const;
