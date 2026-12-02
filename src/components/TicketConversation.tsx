import { type RefObject } from "react";
import { Avatar, Icon, button, card, inset, muted } from "./TicketPrimitives";

export type TicketMessage = {
  id: string;
  author: string;
  role: "customer" | "support";
  text: string;
  timestamp: string;
  dateTime?: string;
};

export function MessageCard({ message }: { message: TicketMessage }) {
  const support = message.role === "support";
  return (
    <article
      className={`${card} ${inset} py-3 ${support ? "border-s-[3px] border-s-[#39ad88]" : ""}`}
    >
      <header className="flex items-center gap-3">
        <Avatar
          initial={support ? "پ" : message.author.slice(0, 1)}
          support={support}
        />
        <div>
          <strong>{message.author}</strong>
          <p className={muted}>
            {support ? "پشتیبان" : "کاربر"} ·{" "}
            <time dateTime={message.dateTime}>{message.timestamp}</time>
          </p>
        </div>
      </header>
      <p className="mt-2 max-w-[76ch] whitespace-pre-wrap [overflow-wrap:anywhere] min-[601px]:ps-11">
        {message.text}
      </p>
    </article>
  );
}

export function TicketConversation({
  history,
  count,
  bottomPageRef,
}: {
  history: readonly TicketMessage[];
  count: string;
  bottomPageRef: RefObject<HTMLDivElement | null>;
}) {
  const handleClick = () => {
    bottomPageRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  };
  return (
    <section aria-labelledby="thread-title" className="grid min-w-0 gap-2">
      <header className="mb-1 flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-3">
          <h2
            id="thread-title"
            className="text-base font-bold min-[601px]:text-lg"
          >
            گفتگوی تیکت
          </h2>
          <span className={muted}>{count}</span>
        </div>
        <button
          type="button"
          aria-label="رفتن به پایین صفحه"
          aria-controls="latest-message"
          title="رفتن به پایین صفحه"
          onClick={handleClick}
          className={`${button} size-11 p-0 text-[#194aa5]`}
        >
          <Icon name="arrow" />
        </button>
      </header>
      {history.map((message) => (
        <MessageCard key={message.id} message={message} />
      ))}
    </section>
  );
}
