import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactInquiryForm } from "@/components/contact-inquiry-form";
import { ScrollReveal } from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: "Liên hệ Ắc Quy Thanh Tuấn tại 301 Cộng Hòa, Tân Bình, TP.HCM.",
};

const phoneNumber = "0914973978";
const mapQuery = encodeURIComponent("301 Cộng Hòa, Tân Bình, TP.HCM");
const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15676.479450349723!2d106.6335253!3d10.8021308!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175294f9e0e34c1%3A0xfa231422f5976233!2zMzAxIEPhu5luZyBIw7JhLCBUw6JuIELDrG5oLCBI4buTIENow60gTWluaCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1790225276641!5m2!1svi!2s";

export default function ContactPage() {
  return (
    <ScrollReveal>
      <div className="page-wrap py-8 sm:py-12">
        <nav className="flex items-center gap-2 text-xs text-[var(--muted)]" aria-label="Đường dẫn trang">
          <Link href="/" className="transition hover:text-[var(--forest)]">
            Trang chủ
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span className="font-semibold text-[var(--ink)]">Liên hệ</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
          <section className="lg:sticky lg:top-24">
            <div data-reveal="rise">
              <p className="home-eyebrow">ẮC QUY THANH TUẤN · TÂN BÌNH</p>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.14]">
                Thông tin liên hệ
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-[var(--muted)]">
                Cần chọn bình, kiểm tra thông số hoặc hỏi tình trạng hàng? Gọi điện hoặc nhắn Zalo,
                cửa hàng sẽ hỗ trợ bạn chọn đúng bình cho xe.
              </p>
            </div>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2" data-reveal="rise" data-reveal-delay="100">
              <div className="card-elevated flex gap-3.5 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--rose-soft)] text-[var(--forest)]">
                  <MapPin size={19} aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm font-bold">Địa chỉ</dt>
                  <dd className="mt-1 text-sm leading-6 text-[var(--muted)]">
                    301 Cộng Hòa, Tân Bình, TP.HCM
                  </dd>
                </div>
              </div>

              <div className="card-elevated flex gap-3.5 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--rose-soft)] text-[var(--forest)]">
                  <Clock3 size={19} aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm font-bold">Thời gian hỗ trợ</dt>
                  <dd className="mt-1 text-sm leading-6 text-[var(--muted)]">
                    <span className="block">T2 – CN: 7:00 – 17:00</span>
                  </dd>
                </div>
              </div>

              <div className="card-elevated flex gap-3.5 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--rose-soft)] text-[var(--forest)]">
                  <Phone size={19} aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm font-bold">Điện thoại</dt>
                  <dd className="mt-1 text-sm leading-6">
                    <a
                      href={`tel:${phoneNumber}`}
                      className="font-bold text-[var(--forest)] hover:underline"
                    >
                      0914 973 978
                    </a>
                  </dd>
                </div>
              </div>

              <div className="card-elevated flex gap-3.5 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--rose-soft)] text-[var(--forest)]">
                  <MessageCircle size={19} aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm font-bold">Zalo</dt>
                  <dd className="mt-1 text-sm leading-6">
                    <a
                      href={`https://zalo.me/${phoneNumber}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-[var(--forest)] hover:underline"
                    >
                      Nhắn tin qua Zalo
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div
              data-reveal="rise"
              data-reveal-delay="180"
              className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--brand-secondary-soft)] p-6 text-[var(--ink)]"
            >
              <h2 className="text-lg font-extrabold">Cần tư vấn nhanh?</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Gửi mã bình hoặc tên dòng xe, cửa hàng sẽ đối chiếu kích thước và cọc bình phù hợp.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`tel:${phoneNumber}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[var(--action)] to-[var(--forest-deep)] px-5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:brightness-105"
                >
                  <Phone size={16} aria-hidden="true" /> Gọi cửa hàng
                </a>
                <a
                  href={`https://zalo.me/${phoneNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-white px-5 text-sm font-bold text-[var(--forest)] transition hover:-translate-y-0.5 hover:border-[var(--forest)] hover:bg-[var(--rose-soft)]"
                >
                  <MessageCircle size={16} aria-hidden="true" /> Nhắn Zalo
                </a>
              </div>
            </div>
          </section>

          <div data-reveal="rise" data-reveal-delay="120">
            <section className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-card)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] p-5 sm:p-6">
                <h2 className="text-xl font-extrabold">Tìm cửa hàng</h2>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--canvas)] px-4 text-xs font-bold text-[var(--forest)] transition hover:border-[var(--forest)] hover:bg-[var(--rose-soft)]"
                >
                  Mở Google Maps <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="Bản đồ vị trí Ắc Quy Thanh Tuấn"
                src={mapEmbedUrl}
                className="h-[340px] w-full border-0 sm:h-[420px]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </section>
            <ContactInquiryForm />
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
