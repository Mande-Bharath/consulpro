import { z } from "zod";

export const AskResponseSchema = z.object({
  answer: z.string(),
  confidence: z.number().min(0).max(1),
  sources: z.array(z.object({
    article_id: z.number().int(),
    title: z.string(),
    url: z.string().url(),
    chunk_id: z.number().int(),
  })).default([]),
  citations: z.array(z.unknown()).default([]),
  expert_task: z.unknown().optional(),
});

export type AskResponse = z.infer<typeof AskResponseSchema>;

export class Task1UnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "Task1UnavailableError";
  }
}

export class Task1Client {
  constructor(
    private baseUrl: string,
    private apiKey = "",
    private timeoutMs = 5000,
  ) {}

  async ask(query: string, limit = 5): Promise<AskResponse> {
    if (!query.trim()) throw new TypeError("Task 1 query cannot be empty");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      const response = await fetch(`${this.baseUrl}/ask`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": this.apiKey,
        },
        body: JSON.stringify({ query: query.trim(), limit }),
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Task1UnavailableError(`Task 1 ask failed with HTTP ${response.status}`);
      }

      const parsed = AskResponseSchema.safeParse(await response.json());
      if (!parsed.success) {
        throw new Task1UnavailableError("Task 1 returned an invalid ask response");
      }
      return parsed.data;
    } catch (error) {
      if (error instanceof Task1UnavailableError) throw error;
      if (controller.signal.aborted) {
        throw new Task1UnavailableError(`Task 1 ask timed out after ${this.timeoutMs}ms`);
      }
      throw new Task1UnavailableError(
        error instanceof Error ? `Task 1 is unavailable: ${error.message}` : "Task 1 is unavailable",
      );
    } finally {
      clearTimeout(timeout);
    }
  }
}
