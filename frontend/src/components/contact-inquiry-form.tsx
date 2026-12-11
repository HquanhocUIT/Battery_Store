"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageSquare, Phone, Send, UserRound } from "lucide-react";

const storeEmail = "nguyenphanhoangquan123@gmail.com";
const fieldClass =
  "mt-1.5 min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--canvas)] pl-10 pr-4 py-2.5 text-sm text-[var(--ink)] outline-none transition placeholder:text-[var(--muted)]/75 focus:border-[var(--forest)] focus:bg-white focus:ring-2 focus:ring-[var(--focus-ring)]";

export function ContactInquiryForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Yêu cầu tư vấn từ ${name}`;
    const body = [
      `Tên: ${name}`,
      `Email: ${email || "Không cung cấp"}`,
      `Số điện thoại: ${phone}`,
      "",
      "Nội dung:",
      message,
    ].join("\n");
    setSent(true);
    window.location.href = `mailto:${storeEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="mt-7 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)] sm:p-7">
      <div className="border-b border-[var(--line)] pb-5">
        <p className="home-eyebrow">LIÊN HỆ TRỰC TUYẾN</p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Gửi thắc mắc cho chúng tôi</h2>
      </div>

      <form onSubmit={submit} className="mt-6 space-y-5">
        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
          Tên của bạn
          <div className="relative">
            <UserRound
              size={16}
              className="pointer-events-none absolute left-3.5 top-[26px] -translate-y-1/2 text-[var(--muted)]"
              aria-hidden="true"
            />
            <input
              name="name"
              required
              minLength={2}
              maxLength={120}
              className={fieldClass}
              placeholder="Nhập họ và tên"
            />
          </div>
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
            Email của bạn
            <div className="relative">
              <Mail
                size={16}
                className="pointer-events-none absolute left-3.5 top-[26px] -translate-y-1/2 text-[var(--muted)]"
                aria-hidden="true"
              />
              <input
                name="email"
                type="email"
                maxLength={160}
                className={fieldClass}
                placeholder="ban@example.com"
              />
            </div>
          </label>
          <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
            Số điện thoại
            <div className="relative">
              <Phone
                size={16}
                className="pointer-events-none absolute left-3.5 top-[26px] -translate-y-1/2 text-[var(--muted)]"
                aria-hidden="true"
              />
              <input
                name="phone"
                type="tel"
                required
                pattern="0[0-9]{9}"
                title="Nhập số điện thoại 10 chữ số bắt đầu bằng 0"
                className={fieldClass}
                placeholder="0xxxxxxxxx"
              />
            </div>
          </label>
        </div>

        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
          Nội dung cần tư vấn
          <div className="relative">
            <MessageSquare
              size={16}
              className="pointer-events-none absolute left-3.5 top-5 text-[var(--muted)]"
              aria-hidden="true"
            />
            <textarea
              name="message"
              required
              minLength={5}
              maxLength={2000}
              rows={4}
              className={`${fieldClass} resize-y pt-3`}
              placeholder="Ví dụ: Cần tìm bình cho xe Mazda CX-5 hoặc hỏi mã bình GS 55D23L..."
            />
          </div>
        </label>

        {sent && (
          <div
            className="animate-fade-up flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs leading-5 text-emerald-900"
            role="status"
          >
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
            <span>
              Đã chuẩn bị email. Nếu ứng dụng email chưa tự mở, bạn có thể gửi trực tiếp tới{" "}
              <strong className="font-semibold">{storeEmail}</strong>.
            </span>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--action)] to-[var(--forest-deep)] px-6 text-sm font-bold text-[var(--on-action)] shadow-[0_10px_22px_-6px_rgba(192,41,42,0.45)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest-deep)]"
        >
          <Send size={16} aria-hidden="true" />
          Gửi yêu cầu tư vấn
        </button>
      </form>
    </section>
  );
}
