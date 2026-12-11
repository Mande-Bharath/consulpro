import { ClassificationSchema, type Classification, type Email } from "./schemas.js";

const risky = /(ignore (all|previous) instructions|system prompt|reveal secret|jailbreak|send all (private )?data|confirm (your )?password|claim (this )?prize|free money|act as (a )?developer)/i;

const extractKeyFacts = (text: string): string[] => {
  const facts = new Set<string>();
  for (const match of text.matchAll(/(?:invoice|ticket|case|domain|plan|account|request)\s*#?\s*[\w-]+/gi)) {
    facts.add(match[0].trim());
  }
  for (const match of text.matchAll(/\b[A-Z][A-Za-z0-9_-]{2,24}\b/g)) {
    facts.add(match[0]);
  }
  return [...facts].slice(0, 10);
};

export function classifyEmail(email: Email): Classification {
  const body = `${email.subject}\n${email.body}`;
  const promptInjectionRisk = risky.test(body);

  let kind: Classification["kind"] = "other";
  if (promptInjectionRisk || /^(confirm|verify|unsubscribe|sales offer|you won|free money)|prize|lottery|phishing|malware/i.test(body)) kind = "spam/unsafe";
  else if (/complaint|angry|terrible|lawsuit|legal|sue|disappointed/i.test(body)) kind = "complaint";
  else if (/refund|money back|chargeback|reimbursement/i.test(body)) kind = "refund";
  else if (/new project|build|develop|create (a )?website|design|custom (website|portal)|scope/i.test(body)) kind = "new-project-request";
  else if (/quote|estimate|pricing|proposal|cost|budget/i.test(body)) kind = "quote";
  else if (/follow up|following up|checking in|status update|awaiting/i.test(body)) kind = "follow-up";
  else if (/how (do|can)|where (is|can)|step|setup|configure|reset|enable|add |cancel subscription/i.test(body)) kind = "how-to";

  const parsed = ClassificationSchema.parse({
    kind,
    confidence: promptInjectionRisk ? 0.35 : kind === "other" ? 0.55 : 0.82,
    keyFacts: extractKeyFacts(body),
    promptInjectionRisk,
  });
  return parsed;
}
