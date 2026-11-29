import { google } from '@ai-sdk/google';
import {
  streamText,
  tool,
  UIMessage,
  convertToModelMessages,
  createUIMessageStreamResponse,
  toUIMessageStream,
  isStepCount,
} from 'ai';
import { z } from 'zod';
import { findOrder } from '@/data/mockDatabase';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: google('gemini-3-flash-preview'),


    messages: await convertToModelMessages(messages),
    tools: {
      getOrderStatus: tool({
        description: 'Find an order details and shipping status by order ID (e.g. ORD-8821, ORD-7714, ORD-6532)',
        inputSchema: z.object({
          orderId: z.string().describe('The order ID to find example ORD-6532'),
        }),
        execute: async ({ orderId }: { orderId: string }) => {
          const order = findOrder(orderId);
          if (!order) return { error: `Order ${orderId} not found` };
          return order;
        },
      }),
    },
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
