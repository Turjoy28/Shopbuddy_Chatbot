import type { UIMessage } from "ai";

type MessageContentProps = {
  message: UIMessage;
  onApprovalResponse?: (approvalId: string, approved: boolean) => void;
};

// The parts of each message are shown here.
export function MessageContent({ message }: MessageContentProps) {
  return message.parts.map((part, index) => {
    if (part.type === "text") {
      return <p key={index}>{part.text}</p>;
    }

    if (part.type === "tool-getOrderStatus") {
      const order = (part as any).output;
      if (!order) return null;

      return (
        <div key={index} className="border p-2 my-1 rounded text-xs bg-zinc-50 dark:bg-zinc-800">
          {order.error ? order.error : `${order.orderId}: ${order.shipping?.status}`}
        </div>
      );
    }
  });
}
