import { TicketFeedback, type FeedbackView } from "./TicketFeedback";
import { Icon, inset, muted } from "./primitives";

export type SuggestionView = {
  text: string;
  stage?: "draft" | "accepted" | "editing" | "reviewed";
  feedback?: FeedbackView;
  // Callback signatures for the implementer to wire up (not used yet).
  onAccept?: () => void;
  onEdit?: () => void;
};

export function SuggestionPanel({
  text,
  stage = "draft",
  feedback,
  onAccept,
  onEdit,
}: SuggestionView) {
  return (
    <section
      id="suggestion-panel"
      aria-labelledby="suggestion-title"
      className="min-w-0 rounded-xl border border-[#abc4ef] bg-white shadow-[0_2px_7px_#2457a311]"
    >
      <div className={`${inset} grid gap-3 py-4`}>
        <h2 id="suggestion-title" className="text-base font-bold">
          پیشنهاد پاسخ هوش مصنوعی
        </h2>
        {stage === "draft" ? (
          <>
            <div className="rounded-lg border-s-[3px] border-s-[#90b4ed] bg-[#f5f8fd] px-4 py-3">
              <p className="max-w-[72ch] whitespace-pre-wrap [overflow-wrap:anywhere]">
                {text}
              </p>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                aria-controls="reply-text"
                className="group grid justify-items-center gap-1 px-1 text-[13px]"
                onClick={onAccept}
              >
                <span className="grid size-11 place-items-center rounded-full border border-[#acd6c9] bg-[#eaf7f2] text-[#11634d] group-hover:ring-2 group-hover:ring-slate-200">
                  <Icon name="check" />
                </span>
                پذیرش
              </button>
              <button
                type="button"
                aria-controls="reply-text"
                className="group grid justify-items-center gap-1 px-1 text-[13px]"
                onClick={onEdit}
              >
                <span className="grid size-11 place-items-center rounded-full border border-[#bfd2ef] bg-[#edf4ff] text-[#194aa5] group-hover:ring-2 group-hover:ring-slate-200">
                  <Icon name="pen" />
                </span>
                ویرایش پیشنهاد
              </button>
            </div>
          </>
        ) : (
          <>
            {stage !== "reviewed" && (
              <p role="status" className={muted}>
                {stage === "editing"
                  ? "پیشنهاد به کادر پاسخ منتقل شد. متن را ویرایش کنید و بگویید چرا پیشنهاد آمادهٔ ارسال نبود."
                  : "متن به کادر پاسخ اضافه شد. می‌توانید آن را ویرایش کنید."}
              </p>
            )}
            <TicketFeedback
              {...(stage === "editing" ? { score: 3, showDetails: true } : {})}
              {...feedback}
            />
          </>
        )}
      </div>
    </section>
  );
}
