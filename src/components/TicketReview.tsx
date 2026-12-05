import { useRef, useState } from "react";
import { InternalNotes, type NotesView } from "./InternalNotes";
import {
  SuggestedReply,
  type ReplyView,
  type SuggestionView,
} from "../features/ai-suggestions";
import {
  MessageCard,
  TicketConversation,
  type TicketMessage,
} from "./TicketConversation";
import {
  TicketHeader,
  TicketSummary,
  type TicketDetails,
} from "./TicketHeader";
import { muted, shell } from "./TicketPrimitives";

export type TicketReviewProps = {
  ticket: TicketDetails;
  history: readonly TicketMessage[];
  latest: TicketMessage;
  messageCount: string;
  suggestion?: SuggestionView;
  reply?: ReplyView;
  notes: NotesView;
  showPreviewError?: boolean;
};

export default function TicketReview({
  ticket,
  history,
  latest,
  messageCount,
  suggestion,
  reply,
  notes,
  showPreviewError,
}: TicketReviewProps) {
  // const [openNots, setOpenNotes] = useState(false);
  const [messages, setMessages] = useState<readonly TicketMessage[]>([
    ...history,
    latest,
  ]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const currentMessage = messages.at(-1);
  const currentHistory = messages.slice(0, messages.length - 1);

  if (currentMessage === undefined) return null;

  return (
    <div
      dir="rtl"
      lang="fa"
      className="min-h-screen bg-[#f0f4f9] text-[15px] leading-[1.8] text-[#16283d] font-sans [&_:focus-visible]:outline-[3px] [&_:focus-visible]:outline-offset-[3px] [&_:focus-visible]:outline-[#2866ce]"
    >
      <a
        href="#suggestion-panel"
        hidden={!suggestion}
        className="sr-only focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:z-10 focus:bg-white focus:p-2"
      >
        رفتن به بازبینی پاسخ
      </a>
      <TicketHeader />
      <main className={`${shell} pt-5 pb-8`}>
        <TicketSummary ticket={ticket} />
        <TicketConversation
          history={currentHistory}
          count={messageCount}
          bottomPageRef={bottomRef}
        />
        <div className="mt-4 grid gap-4">
          <div
            id="latest-message"
            tabIndex={-1}
            className="min-w-0 scroll-mt-4 rounded-xl"
          >
            <MessageCard message={currentMessage} />
          </div>
          <SuggestedReply
            suggestion={suggestion}
            reply={{ ...reply, sent: ticket.answered || reply?.sent }}
            // onOpenNotes={() => setOpenNotes(true)}
            onSendReply={(text) =>
              setMessages((prev) => [
                ...prev,
                {
                  id: String(Date.now()),
                  author: "پشتیبان",
                  role: "support",
                  text: text,
                  timestamp: "همین حالا",
                },
              ])
            }
          />
        </div>
        <p className={`${muted} mt-6 text-center`}>
          داده‌ها نمونه‌اند؛ هیچ پیامی خارج از این پیش‌نمایش ارسال نمی‌شود.
        </p>
        {showPreviewError && (
          <p role="alert">
            پیش‌نمایش به مشکل خورد. لطفاً صفحه را دوباره بارگذاری کنید.
          </p>
        )}
      </main>
      <InternalNotes {...notes} />
      <div ref={bottomRef}></div>
    </div>
  );
}
