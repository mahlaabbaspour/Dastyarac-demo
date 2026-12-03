import { useRef, useState } from "react";
import { InternalNotes, type NotesView } from "./InternalNotes";
import { ReplyComposer, type ReplyView } from "./ReplyComposer";
import { SuggestionPanel, type SuggestionView } from "./SuggestionPanel";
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
  const [openNots, setOpenNotes] = useState(false);

  const panel = suggestion && <SuggestionPanel {...suggestion} />;
  const bottomRef = useRef<HTMLDivElement | null>(null);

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
          history={history}
          count={messageCount}
          bottomPageRef={bottomRef}
        />
        <div className="mt-4 grid gap-4">
          <div
            id="latest-message"
            tabIndex={-1}
            className="min-w-0 scroll-mt-4 rounded-xl"
          >
            <MessageCard message={latest} />
          </div>
          <ReplyComposer
            sent={ticket.answered}
            {...reply}
            onOpenNotes={() => setOpenNotes(true)}
          >
            {panel}
          </ReplyComposer>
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
