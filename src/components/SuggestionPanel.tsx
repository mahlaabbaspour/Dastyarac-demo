import { TicketFeedback, type FeedbackView } from "./TicketFeedback";
import { Icon, inset, muted } from "./TicketPrimitives";

export type SuggestionView = {
  text: string;
  stage?: "draft" | "accepted" | "editing" | "reviewed";
  feedback?: FeedbackView;
};

const states = {
  draft: "پیش‌نویس · هنوز ارسال نشده",
  accepted: "منتقل‌شده به کادر پاسخ",
  editing: "آمادهٔ ویرایش",
  reviewed: "بازبینی انجام شد",
};

export function SuggestionPanel({
  text,
  stage = "draft",
  feedback,
}: SuggestionView) {
  return (
    <section
      id="suggestion-panel"
      aria-labelledby="suggestion-title"
      className="min-w-0 rounded-xl border border-[#abc4ef] bg-white shadow-[0_2px_7px_#2457a311]"
    >
      <header
        className={`${inset} flex flex-wrap items-center justify-between gap-2 rounded-t-xl border-b border-[#d4e2f9] bg-[#f1f6ff] py-3`}
      >
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#c8dbf8] bg-[#e2edff] text-[#194aa5]">
            <Icon name="spark" />
          </span>
          <div>
            <h2
              id="suggestion-title"
              className="text-base font-bold min-[601px]:text-lg"
            >
              پیشنهاد پاسخ هوش مصنوعی
            </h2>
            <p className={muted}>{states[stage]}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md border border-[#c6d8f3] bg-white px-2 py-1 text-[11px] font-bold text-[#194aa5] min-[601px]:text-xs">
          <Icon name="lock" className="size-3.5" />
          فقط پشتیبان
        </span>
      </header>
      <div className={`${inset} grid gap-3 py-4`}>
        {stage === "draft" ? (
          <>
            <div className="rounded-lg border-s-[3px] border-s-[#90b4ed] bg-[#f5f8fd] px-4 py-3">
              <p className="max-w-[72ch] whitespace-pre-wrap [overflow-wrap:anywhere]">
                {text}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold">پیشنهاد را بررسی کنید</h3>
                <p className={muted}>
                  پذیرش، متن را به کادر پاسخ منتقل می‌کند؛ آن را ارسال نمی‌کند.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-controls="reply-text"
                  className="group grid justify-items-center gap-1 px-1 text-[13px]"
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
                >
                  <span className="grid size-11 place-items-center rounded-full border border-[#bfd2ef] bg-[#edf4ff] text-[#194aa5] group-hover:ring-2 group-hover:ring-slate-200">
                    <Icon name="pen" />
                  </span>
                  ویرایش پیشنهاد
                </button>
              </div>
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
