import { Icon, button, field, muted } from "./primitives";

export type Score = 1 | 2 | 3 | 4 | 5;
export type FeedbackView = {
  score?: Score;
  showDetails?: boolean;
  reason?: string;
  comment?: string;
  reasonError?: boolean;
  saveDisabled?: boolean;
  summary?: string;
  // Callback signatures for the implementer to wire up (not used yet).
  onScoreChange?: (score: Score) => void;
  onReasonChange?: (reason: string) => void;
  onCommentChange?: (comment: string) => void;
  onSaveFeedback?: () => void;
};

const ratings = [
  { score: 5, label: "خیلی راضی", color: "text-[#147453]" },
  { score: 4, label: "راضی", color: "text-[#347438]" },
  { score: 3, label: "متوسط", color: "text-[#825606]" },
  { score: 2, label: "ناراضی", color: "text-[#a74820]" },
  { score: 1, label: "خیلی ناراضی", color: "text-[#a83149]" },
] as const;
const reasons = [
  "اطلاعات نادرست",
  "پاسخ ناقص",
  "نامرتبط با سؤال",
  "لحن نامناسب",
  "سایر",
];

export function TicketFeedback({
  score,
  showDetails,
  reason,
  comment,
  reasonError,
  saveDisabled = true,
  summary,
  onScoreChange,
  onReasonChange,
  onCommentChange,
  onSaveFeedback,
}: FeedbackView) {
  if (summary)
    return (
      <p
        role="status"
        className="font-bold text-[#11634d] [overflow-wrap:anywhere]"
      >
        {summary}
      </p>
    );

  return (
    <div className="grid max-w-[420px] gap-2">
      <fieldset className="min-w-0">
        <legend className="font-bold">رضایت از پیشنهاد دستیار</legend>
        <p className={muted}>
          بازخورد داخلی · اختیاری. اگر امتیاز بدهید، همراه با ارسال پاسخ ثبت
          می‌شود.
        </p>
        <div className="mt-1 grid grid-cols-5 gap-0.5">
          {ratings.map((rating) => (
            <label key={rating.score} className="cursor-pointer">
              <input
                className="peer sr-only"
                type="radio"
                name="suggestion-rating"
                value={rating.score}
                checked={score === rating.score}
                onChange={() => onScoreChange?.(rating.score)}
              />
              <span className="grid min-h-[50px] place-content-center justify-items-center gap-[3px] rounded-lg py-1 text-center text-[11px] leading-[1.5] text-[#4b5f76] hover:bg-blue-50 peer-checked:bg-[#eaf1fd] peer-checked:font-bold peer-checked:text-[#194aa5] peer-focus-visible:outline-2 peer-focus-visible:outline-[#2866ce]">
                <Icon name="star" className={`size-[19px] ${rating.color}`} />
                {rating.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {showDetails && (
        <div className="grid gap-2 border-t border-[#d4dfeb] pt-2">
          <div>
            <label htmlFor="feedback-reason" className="mb-1 block font-bold">
              مشکل اصلی پاسخ چه بود؟ <small className={muted}>الزامی</small>
            </label>
            <select
              id="feedback-reason"
              className={`${field} min-h-11 aria-invalid:border-[#a52d3d]`}
              value={reason ?? ""}
              onChange={(event) => onReasonChange?.(event.target.value)}
              required
              aria-invalid={reasonError}
              aria-describedby={reasonError ? "reason-error" : undefined}
            >
              <option value="">انتخاب کنید</option>
              {reasons.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
            {reasonError && (
              <p
                id="reason-error"
                role="alert"
                className="mt-1 text-[13px] text-[#9c2933]"
              >
                لطفاً یک دلیل انتخاب کنید.
              </p>
            )}
          </div>
          <div>
            <label htmlFor="feedback-comment" className="mb-1 block font-bold">
              چرا پیشنهاد آمادهٔ ارسال نبود؟{" "}
              <small className={muted}>اختیاری</small>
            </label>
            <textarea
              id="feedback-comment"
              className={`${field} min-h-[72px] resize-y`}
              value={comment ?? ""}
              onChange={(event) => onCommentChange?.(event.target.value)}
              maxLength={500}
              placeholder="اگر نکته‌ای دارید، کوتاه بنویسید…"
            />
          </div>
        </div>
      )}
      <button
        type="button"
        disabled={saveDisabled}
        className={`${button} justify-self-start`}
        onClick={onSaveFeedback}
      >
        ثبت فقط بازخورد
      </button>
    </div>
  );
}
