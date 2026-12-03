import { Icon, field, ghost, inset, muted, primary } from "./TicketPrimitives";

export type InternalNote = {
  id: string;
  author: string;
  text: string;
  timestamp: string;
  dateTime?: string;
};
export type NotesView = {
  items: readonly InternalNote[];
  open?: boolean;
  text?: string;
  saveDisabled?: boolean;
  status?: string;
  onClose?: () => void
};

export function InternalNotes({
  items,
  open,
  text,
  saveDisabled = true,
  status,
  onClose
}: NotesView) {
  return (
    <>
      {open && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-20 bg-slate-900/40"
        />
      )}
      <dialog
        id="notes-panel"
        open={open}
        aria-labelledby="notes-title"
        aria-describedby="notes-privacy"
        className="fixed inset-y-0 left-0 right-auto z-30 m-0 h-dvh max-h-none w-full max-w-[440px] overflow-hidden border-0 border-e border-[#d4dfeb] bg-white p-0 text-[#16283d] open:grid open:grid-rows-[auto_minmax(0,1fr)_auto] max-[500px]:overflow-y-auto"
      >
        <header
          className={`${inset} flex items-center justify-between gap-3 border-b border-[#d4dfeb] py-3`}
        >
          <div>
            <h2
              id="notes-title"
              className="text-base font-bold min-[601px]:text-lg"
            >
              یادداشت‌های داخلی
            </h2>
            <p
              id="notes-privacy"
              className={`${muted} flex items-center gap-1`}
            >
              <Icon name="lock" className="size-4" />
              فقط برای تیم پشتیبانی
            </p>
          </div>
          <button type="button" className={ghost} onClose={() => setOpenNotes(false)}>
            بستن
          </button>
        </header>
        <ol
          aria-label="یادداشت‌های این تیکت"
          tabIndex={0}
          className={`${inset} m-0 list-none divide-y divide-[#d4dfeb] overflow-y-auto overscroll-contain [scrollbar-gutter:stable]`}
        >
          {items.map((note) => (
            <li key={note.id} className="py-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <strong>{note.author}</strong>
                <time
                  dateTime={note.dateTime}
                  className="text-xs text-[#4b5f76]"
                >
                  {note.timestamp}
                </time>
              </div>
              <p className="mt-1 whitespace-pre-wrap [overflow-wrap:anywhere]">
                {note.text}
              </p>
            </li>
          ))}
        </ol>
        <div
          className={`${inset} grid gap-2 border-t border-[#d4dfeb] bg-[#f8fafd] py-3`}
        >
          <label htmlFor="internal-note-text" className="font-bold">
            یادداشت جدید
          </label>
          <textarea
            id="internal-note-text"
            className={`${field} max-h-[22dvh] min-h-16 resize-y`}
            defaultValue={text}
            placeholder="یادداشت خود را بنویسید…"
            maxLength={1000}
            required
          />
          <button
            type="button"
            className={`${primary} justify-self-start`}
            disabled={saveDisabled}
          >
            ثبت یادداشت
          </button>
          {status && (
            <p role="status" className={muted}>
              {status}
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}
