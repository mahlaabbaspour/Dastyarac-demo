import { Avatar, Icon, card, inset, muted, shell } from "./TicketPrimitives";

export type TicketDetails = {
  number: string;
  title: string;
  subtitle: string;
  customer: string;
  answered?: boolean;
};

export function TicketHeader() {
  return (
    <>
      <header className="border-b border-[#d4dfeb] bg-white">
        <div
          className={`${shell} flex min-h-[60px] items-center justify-between gap-3`}
        >
          <div className="flex items-center gap-3 text-lg font-bold">
            <span className="grid size-8 place-items-center rounded-lg bg-[#215ac1] text-white">
              <Icon name="puzzle" />
            </span>
            پازلی <span aria-hidden="true" className="h-5 w-px bg-[#d4dfeb]" />
            <span className={muted}>مرکز پشتیبانی</span>
          </div>
          <span aria-label="پشتیبان">
            <Avatar initial="پ" />
          </span>
        </div>
      </header>
    </>
  );
}

export function TicketSummary({ ticket }: { ticket: TicketDetails }) {
  return (
    <>
      <nav
        aria-label="مسیر صفحه"
        className={`${muted} mb-3 flex items-center gap-2`}
      >
        پشتیبانی <Icon name="chevron" className="size-3" /> تیکت‌ها{" "}
        <Icon name="chevron" className="size-3" /> جزئیات تیکت
      </nav>
      <section
        aria-labelledby="ticket-title"
        className={`${card} mb-6 shadow-sm`}
      >
        <div
          className={`${inset} flex flex-wrap items-center justify-between gap-3 border-b border-[#d4dfeb] py-3`}
        >
          <div className="flex items-center gap-3">
            <bdi dir="ltr" className={muted}>
              #{ticket.number}
            </bdi>
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-bold ${ticket.answered ? "bg-[#e4f5ee] text-[#11634d]" : "bg-[#fff2d9] text-[#724911]"}`}
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-current"
              />
              {ticket.answered ? "پاسخ داده شد" : "در انتظار پاسخ"}
            </span>
          </div>
          <span className={muted}>دپارتمان پشتیبانی</span>
        </div>
        <div
          className={`${inset} flex flex-wrap items-center justify-between gap-3 py-4`}
        >
          <div>
            <h1
              id="ticket-title"
              className="text-base font-bold min-[601px]:text-lg"
            >
              {ticket.title}
            </h1>
            <p className={muted}>{ticket.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <Avatar initial={ticket.customer.slice(0, 1)} />
            <div>
              <strong>{ticket.customer}</strong>
              <p className={muted}>کاربر</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
