import type { ReactNode } from "react";
import {
  Icon,
  button,
  card,
  field,
  inset,
  muted,
  primary,
} from "./primitives";

export type ReplyView = {
  text?: string;
  sent?: boolean;
  confirmation?: string;
  sendDisabled?: boolean;
  onOpenNotes?: () => void;
  onTextChange?: (text: string) => void;
  onSend?: () => void;
};

export function ReplyComposer({
  text,
  sent,
  confirmation = "پاسخ در گفتگوی تیکت ثبت شد.",
  sendDisabled = true,
  children,
  onOpenNotes,
  onTextChange,
  onSend,
}: ReplyView & { children?: ReactNode }) {
  return (
    <section aria-labelledby="reply-title" className={card}>
      <header
        className={`${inset} flex flex-wrap items-center justify-between gap-3 rounded-t-xl border-b border-[#d4dfeb] bg-[#f8fafd] py-3`}
      >
        <div className="flex items-center gap-3">
          <Icon name="reply" className="size-4" />
          <h2
            id="reply-title"
            className="text-base font-bold min-[601px]:text-lg"
          >
            پاسخ
          </h2>
        </div>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-controls="notes-panel"
          className={button}
          onClick={onOpenNotes}
        >
          <Icon name="lock" className="size-4" />
          یادداشت‌های داخلی
        </button>
      </header>
      {children && <div className={`${inset} pt-4`}>{children}</div>}
      <div className={`${inset} grid gap-4 py-4`}>
        {sent ? (
          <p
            role="status"
            className="rounded-lg bg-[#e9f6f0] px-4 py-3 font-bold text-[#11634d] [overflow-wrap:anywhere]"
          >
            {confirmation}
          </p>
        ) : (
          <>
            <label htmlFor="reply-text" className="font-bold">
              متن پاسخ به کاربر
            </label>
            <textarea
              id="reply-text"
              className={`${field} min-h-[104px] resize-y`}
              placeholder="پاسخ خود را بنویسید…"
              aria-describedby="reply-hint"
              value={text ?? ""}
              onChange={(event) => onTextChange?.(event.target.value)}
              required
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p id="reply-hint" className={muted}>
                فقط متن این کادر برای کاربر نمایش داده می‌شود.
              </p>
              <button
                type="button"
                className={`${primary} w-full min-[601px]:w-auto`}
                disabled={sendDisabled}
                onClick={onSend}
              >
                <Icon name="send" />
                ارسال به کاربر
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
