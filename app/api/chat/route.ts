import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { streamText, UIMessage, convertToModelMessages } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    const openrouter = createOpenRouter({
        apiKey: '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',});
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: openrouter.chat('openai/gpt-3.5-turbo'),
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}