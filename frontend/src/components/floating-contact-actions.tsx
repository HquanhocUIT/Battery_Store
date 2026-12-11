import { MessageCircle, Phone } from "lucide-react";

const phoneNumber = "0914973978";

export function FloatingContactActions() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6" aria-label="Liên hệ nhanh">
      <a
        href={`tel:${phoneNumber}`}
        aria-label="Gọi tư vấn 0914 973 978"
        className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)]/95 px-4 text-xs font-bold text-[var(--ink)] shadow-[0_10px_28px_rgba(44,34,34,0.12)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[var(--forest)] hover:text-[var(--forest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)]"
      >
        <Phone size={15} className="text-[var(--forest)] transition-transform duration-200 group-hover:-rotate-12" aria-hidden="true" />
        <span className="hidden sm:inline">0914 973 978</span>
        <span className="sm:hidden">Gọi</span>
      </a>
      <a
        href={`https://zalo.me/${phoneNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Nhắn tin qua Zalo"
        className="group relative inline-flex min-h-11 items-center gap-2.5 rounded-full bg-gradient-to-r from-[var(--contact-accent)] to-[var(--forest-deep)] px-4 text-sm font-bold text-[var(--contact-ink)] shadow-[0_12px_28px_var(--contact-shadow)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--contact-accent)]"
      >
        <span className="relative flex size-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
          <span className="relative inline-flex size-2 rounded-full bg-white" />
        </span>
        <MessageCircle size={17} strokeWidth={2.1} aria-hidden="true" />
        <span>Chat Zalo</span>
      </a>
    </div>
  );
}
