import type { UIMessage } from "ai";

type MessageContentProps = {
  message: UIMessage;
};

export function MessageContent({ message }: MessageContentProps) {
  return (
    <>
      {message.parts.map((part, index) => {
        // Plain streaming text — renders word-by-word as it arrives
        if (part.type === "text") {
          return <p key={index}>{part.text}</p>;
        }

        if (part.type === "tool-getOrderStatus") {
          // Tool is being called — show a loading indicator
          if (part.state === "input-streaming" || part.state === "input-available") {
            return (
              <p key={index} className="text-zinc-400 italic text-xs">
                Checking your order…
              </p>
            );
          }

          // Tool finished — render the result
          if (part.state === "output-available") {
            const result = part.output as any;

            if (result?.error) {
              return <p key={index} className="text-red-500 text-xs">{result.error}</p>;
            }

            return (
              <div key={index} className="text-xs space-y-0.5">
                <p><span className="font-medium">Order:</span> {result.orderId}</p>
                <p><span className="font-medium">Status:</span> {result.shipping?.status}</p>
                <p><span className="font-medium">Carrier:</span> {result.shipping?.carrier}</p>
                <p><span className="font-medium">Est. Delivery:</span> {result.shipping?.estimatedDelivery}</p>
              </div>
            );
          }

          if (part.state === "output-error") {
            return <p key={index} className="text-red-500 text-xs">Failed to retrieve order.</p>;
          }
        }

        return null;
      })}
    </>
  );
}
