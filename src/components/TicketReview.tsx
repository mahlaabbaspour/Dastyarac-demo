import { InternalNotes, type NotesView } from './ui/InternalNotes';
import { ReplyComposer, type ReplyView } from './ui/ReplyComposer';
import { SuggestionPanel, type SuggestionView } from './ui/SuggestionPanel';
import { MessageCard, TicketConversation, type TicketMessage } from './ui/TicketConversation';
import { TicketHeader, TicketSummary, type Layout, type TicketDetails } from './ui/TicketHeader';
import { muted, shell } from './ui/TicketPrimitives';

export type TicketReviewProps = {
  ticket: TicketDetails;
  history: readonly TicketMessage[];
  latest: TicketMessage;
  messageCount: string;
  layout?: Layout;
  suggestion?: SuggestionView;
  reply?: ReplyView;
  notes: NotesView;
  showPreviewError?: boolean;
};

export default function TicketReview({ ticket, history, latest, messageCount, layout = 'above', suggestion, reply, notes, showPreviewError }: TicketReviewProps) {
  const panel = suggestion && <SuggestionPanel {...suggestion} />;
  const side = layout === 'side' && !!suggestion;

  return <div dir="rtl" lang="fa" className="min-h-screen bg-[#f0f4f9] text-[15px] leading-[1.8] text-[#16283d] [font-family:Office,Tahoma,sans-serif] [&_:focus-visible]:outline-[3px] [&_:focus-visible]:outline-offset-[3px] [&_:focus-visible]:outline-[#2866ce]">
    <a href="#suggestion-panel" hidden={!suggestion} className="sr-only focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:z-10 focus:bg-white focus:p-2">رفتن به بازبینی پاسخ</a>
    <TicketHeader layout={layout} />
    <main className={`${shell} pt-5 pb-8`}>
      <TicketSummary ticket={ticket} />
      <TicketConversation history={history} count={messageCount} />
      <div className={`mt-4 grid gap-4 ${side ? 'min-[930px]:grid-cols-[minmax(0,1fr)_minmax(360px,0.75fr)] min-[930px]:grid-rows-[min-content_auto]' : ''}`}>
        <div id="latest-message" tabIndex={-1} className="min-w-0 scroll-mt-4 rounded-xl"><MessageCard message={latest} /></div>
        {layout === 'inside' ? <ReplyComposer sent={ticket.answered} {...reply}>{panel}</ReplyComposer> : <>
          {panel && <div className={`grid min-w-0 ${side ? 'min-[930px]:col-start-2 min-[930px]:row-span-2 min-[930px]:row-start-1' : ''}`}>{panel}</div>}
          <div className={`grid min-w-0 ${side ? 'min-[930px]:col-start-1 min-[930px]:row-start-2' : ''}`}><ReplyComposer sent={ticket.answered} {...reply} /></div>
        </>}
      </div>
      <p className={`${muted} mt-6 text-center`}>داده‌ها نمونه‌اند؛ هیچ پیامی خارج از این پیش‌نمایش ارسال نمی‌شود.</p>
      {showPreviewError && <p role="alert">پیش‌نمایش به مشکل خورد. لطفاً صفحه را دوباره بارگذاری کنید.</p>}
    </main>
    <InternalNotes {...notes} />
  </div>;
}
