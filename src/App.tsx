import TicketReview from "./components/TicketReview";
import type { TicketDetails } from "./components/TicketHeader";
import type { TicketMessage } from "./components/TicketConversation";
import type { InternalNote } from "./components/InternalNotes";

// داده‌های نمونه و ثابت — بعداً منطق و state در همین‌جا پیاده‌سازی می‌شود.

const ticket: TicketDetails = {
  number: "۲۳۲۲۴۳",
  title: "ارسال اعلان اپلیکیشن",
  subtitle: "اپلیکیشن نمونه",
  customer: "نگار احمدی",
};

const history: readonly TicketMessage[] = [
  {
    id: "m1",
    author: "نگار احمدی",
    role: "customer",
    timestamp: "دیروز · ۹:۱۰",
    text: "سلام. اعلان‌های اپلیکیشن روی گوشی اندرویدی من نمایش داده نمی‌شوند.",
  },
  {
    id: "m2",
    author: "عاطفه علی‌پور",
    role: "support",
    timestamp: "دیروز · ۹:۲۸",
    text: "سلام. این مشکل برای همهٔ اعلان‌ها پیش می‌آید یا فقط برای اعلان‌های آزمایشی؟",
  },
  {
    id: "m3",
    author: "نگار احمدی",
    role: "customer",
    timestamp: "امروز · ۱۰:۰۵",
    text: "بله، تنظیمات اعلان نسخه اندروید را همین هفته تغییر دادم.",
  },
  {
    id: "m4",
    author: "عاطفه علی‌پور",
    role: "support",
    timestamp: "امروز · ۱۰:۲۰",
    text: "لطفاً تنظیمات اعلان نسخه اندروید را یک بار ذخیره کنید و یک اعلان آزمایشی بفرستید.",
  },
];

const latest: TicketMessage = {
  id: "m5",
  author: "نگار احمدی",
  role: "customer",
  timestamp: "امروز · ۱۱:۳۰",
  text: "سلام. تنظیمات اعلان را انجام دادم، اما اعلان آزمایشی روی گوشی نمی‌آید. باید نسخه جدید نصب کنم؟",
};

const suggestionText =
  "سلام نگار عزیز، اگر پس از تغییر تنظیمات اعلان هنوز نسخهٔ تازه اپ را نصب نکرده‌اید، ابتدا آن را نصب کنید. سپس مجوز اعلان را در تنظیمات گوشی بررسی کنید و یک اعلان آزمایشی بفرستید. اگر اعلان نرسید، مدل گوشی و نسخه اندروید را برای ما بفرستید.";

const notes: readonly InternalNote[] = [
  {
    id: "n1",
    author: "سارا کریمی",
    timestamp: "۶ آذر ۱۴۰۵، ۱۰:۱۵",
    text: "کاربر تنظیمات اعلان را انجام داده است. ابتدا نسخهٔ نصب‌شده را بررسی کنیم.",
  },
  {
    id: "n2",
    author: "عاطفه علی‌پور",
    timestamp: "۷ آذر ۱۴۰۵، ۱۱:۲۰",
    text: "اگر مشکل ادامه داشت، مدل گوشی و نسخه اندروید را از کاربر بگیریم.",
  },
];

function App() {
  return (
    <TicketReview
      ticket={ticket}
      history={history}
      latest={latest}
      messageCount="۱۳ پیام"
      suggestion={{ text: suggestionText, stage: "draft" }}
      notes={{ items: notes, open: false }}
    />
  );
}

export default App;
