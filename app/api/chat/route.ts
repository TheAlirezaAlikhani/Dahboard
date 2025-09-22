import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { streamText, UIMessage, convertToModelMessages } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    const openrouter = createOpenRouter({
        apiKey: process.env.OPENROUTER_API_KEY ,});
        //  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
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: openrouter.chat('x-ai/grok-4-fast:free'),
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}