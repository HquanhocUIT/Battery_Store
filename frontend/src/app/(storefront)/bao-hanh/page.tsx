import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BatteryCharging,
  Camera,
  Check,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "Hỗ trợ bảo hành",
  description:
    "Hướng dẫn liên hệ bảo hành ắc quy tại Thanh Tuấn: thông tin cần chuẩn bị, các bước tiếp nhận và câu hỏi thường gặp.",
};

const preparations = [
  { icon: BatteryCharging, title: "Thông tin bình", detail: "Tên hãng, mã bình hoặc ảnh nhãn sản phẩm." },
  { icon: ReceiptText, title: "Thông tin mua hàng", detail: "Mã đơn, phiếu mua hàng hoặc số điện thoại đã đặt mua." },
  { icon: Camera, title: "Ảnh & mô tả tình trạng", detail: "Dấu hiệu bạn gặp phải và thời điểm bắt đầu xuất hiện." },
] as const;

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Liên hệ cửa hàng",
    detail:
      "Gọi điện hoặc nhắn Zalo kèm mã bình và tình trạng đang gặp. Thanh Tuấn sẽ hướng dẫn thông tin cần bổ sung.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Đối chiếu & kiểm tra",
    detail:
      "Cửa hàng đối chiếu thông tin mua hàng, thời hạn và chính sách của sản phẩm. Khi cần kiểm tra trực tiếp, bạn sẽ được hướng dẫn trước.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Trao đổi hướng xử lý",
    detail:
      "Kết quả kiểm tra và phương án phù hợp với chính sách áp dụng sẽ được trao đổi với bạn trước khi tiến hành.",
  },
] as const;

const questions = [
  {
    question: "Ắc quy được bảo hành bao lâu?",
    answer:
      "Thời hạn phụ thuộc vào thương hiệu, loại bình và chính sách của từng sản phẩm. Bạn có thể xem mục “Bảo hành” ở trang chi tiết sản phẩm. Nếu chưa có thời hạn cụ thể, hãy liên hệ Thanh Tuấn để xác nhận trước khi mua.",
  },
  {
    question: "Không còn phiếu mua hàng thì làm thế nào?",
    answer:
      "Bạn có thể gửi mã đơn, số điện thoại đã mua hàng hoặc thời điểm mua dự kiến để cửa hàng hỗ trợ đối chiếu. Việc tiếp nhận bảo hành sẽ được xác nhận sau khi kiểm tra thông tin và chính sách của sản phẩm.",
  },
  {
    question: "Tôi có cần mang bình đến cửa hàng ngay không?",
    answer:
      "Bạn nên liên hệ trước, gửi ảnh nhãn bình và mô tả tình trạng. Cửa hàng sẽ trao đổi xem có cần kiểm tra trực tiếp và hướng dẫn bạn chuẩn bị trước khi đến.",
  },
  {
    question: "Bình có được đổi mới ngay khi gặp vấn đề không?",
    answer:
      "Hình thức xử lý phụ thuộc vào kết quả kiểm tra và chính sách áp dụng cho sản phẩm. Cửa hàng sẽ trao đổi phương án cụ thể sau khi đối chiếu; không phải mọi trường hợp đều được đổi mới ngay.",
  },
  {
    question: "Khi nào tôi nhận được kết quả kiểm tra?",
    answer:
      "Thời gian phụ thuộc vào tình trạng bình và việc có cần chuyển hãng kiểm tra hay không. Khi tiếp nhận, cửa hàng sẽ trao đổi thời gian dự kiến và cập nhật theo tiến độ thực tế.",
  },
] as const;

export default function WarrantyPage() {
  return (
    <ScrollReveal className="warranty-page">
      <div className="page-wrap pb-14 pt-8 sm:pb-20 sm:pt-10">
        <nav aria-label="Đường dẫn" className="flex items-center gap-2 text-xs text-[var(--muted)]">
          <Link href="/" className="transition hover:text-[var(--forest)]">
            Trang chủ
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-[var(--ink)]">
            Bảo hành
          </span>
        </nav>

        <section
          className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-20"
          aria-labelledby="warranty-title"
        >
          <div className="warranty-intro" data-reveal="left">
            <p className="home-eyebrow">HỖ TRỢ SAU MUA · THANH TUẤN</p>
            <h1
              id="warranty-title"
              className="mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[56px]"
            >
              Bảo hành rõ ràng.
              <br />
              <span className="text-[var(--forest)]">An tâm sử dụng.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-7 text-[var(--muted)]">
              Ắc quy có dấu hiệu bất thường? Thanh Tuấn sẽ cùng bạn đối chiếu thông tin, kiểm tra
              tình trạng và tìm hướng xử lý phù hợp.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="tel:0914973978" className="warranty-primary">
                <Phone size={17} aria-hidden="true" />
                0914 973 978
              </a>
              <a
                href="https://zalo.me/0914973978"
                target="_blank"
                rel="noreferrer"
                className="warranty-secondary"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Nhắn Zalo
              </a>
            </div>
          </div>

          <aside
            className="warranty-preparation"
            data-reveal="right"
            data-reveal-delay="120"
            aria-labelledby="preparation-title"
          >
            <div className="flex items-center gap-3.5 border-b border-[var(--line)] pb-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--brand-soft)] text-[var(--forest)]">
                <FileText size={22} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.15em] text-[var(--muted)]">
                  TRƯỚC KHI LIÊN HỆ
                </p>
                <h2 id="preparation-title" className="mt-1 text-xl font-extrabold">
                  Chuẩn bị một chút, thuận tiện hơn.
                </h2>
              </div>
            </div>
            <ul className="mt-5 space-y-5">
              {preparations.map(({ icon: Icon, title, detail }) => (
                <li key={title} className="flex gap-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--canvas)] text-[var(--forest)] ring-1 ring-[var(--line)]">
                    <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </section>
      </div>

      <section
        className="border-y border-[var(--line)] bg-[var(--brand-secondary-soft)] py-14 sm:py-18"
        aria-labelledby="process-title"
      >
        <div className="page-wrap">
          <div
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
            data-reveal="rise"
          >
            <div>
              <p className="home-eyebrow">TỪ TIẾP NHẬN ĐẾN HƯỚNG XỬ LÝ</p>
              <h2 id="process-title" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Rõ ràng trong từng bước.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-[var(--muted)]">
              Liên hệ trước để cửa hàng hướng dẫn bạn thuận tiện hơn.
            </p>
          </div>
          <ol className="mt-9 grid gap-5 md:grid-cols-3">
            {steps.map(({ number, icon: Icon, title, detail }, index) => (
              <li
                key={number}
                data-reveal="scale"
                data-reveal-delay={index * 100}
                className="warranty-step"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-[var(--brand-soft)] px-2.5 py-1 font-mono text-xs font-extrabold text-[var(--forest)]">
                    {number}
                  </span>
                  <Icon size={23} strokeWidth={1.5} className="text-[var(--forest)]" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-extrabold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-wrap py-14 sm:py-20" aria-labelledby="coverage-title">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div data-reveal="left">
            <p className="home-eyebrow">THỜI HẠN & PHẠM VI</p>
            <h2 id="coverage-title" className="mt-3 text-3xl font-extrabold tracking-tight">
              Theo đúng bình.
              <br />
              Theo đúng chính sách.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
              Mỗi thương hiệu và loại ắc quy có điều kiện bảo hành riêng. Thông tin của sản phẩm và
              kết quả kiểm tra là cơ sở để xem xét từng trường hợp.
            </p>
            <Link
              href="/san-pham"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-sm font-bold text-[var(--forest)] transition hover:border-[var(--forest)] hover:bg-[var(--rose-soft)]"
            >
              Xem thông tin sản phẩm
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div
            data-reveal="right"
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)] sm:p-8"
          >
            <h3 className="text-lg font-extrabold">Những thông tin sẽ được đối chiếu</h3>
            <ul className="mt-5 space-y-4">
              {[
                [
                  "Thời hạn áp dụng",
                  "Theo thông tin sản phẩm, thời điểm mua và xác nhận của cửa hàng hoặc hãng.",
                ],
                ["Thông tin nhận dạng", "Mã bình, nhãn, số serial hoặc tem bảo hành nếu có."],
                [
                  "Tình trạng thực tế",
                  "Dấu hiệu gặp phải, lịch sử sử dụng và kết quả kiểm tra của sản phẩm.",
                ],
              ].map(([title, detail]) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[var(--brand-soft)] text-[var(--forest)]">
                    <Check size={14} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-2.5 border-t border-[var(--line)] pt-5 text-xs leading-6 text-[var(--muted)]">
              <Info size={16} className="mt-1 shrink-0 text-[var(--forest)]" aria-hidden="true" />
              <p>
                Việc tiếp nhận kiểm tra chưa đồng nghĩa với xác nhận được bảo hành. Cửa hàng sẽ trao
                đổi sau khi đối chiếu chính sách và tình trạng bình.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-wrap border-t border-[var(--line)] py-14 sm:py-16" aria-labelledby="faq-title">
        <div className="grid items-start gap-9 lg:grid-cols-[1fr_330px] lg:gap-14">
          <div data-reveal="rise">
            <p className="home-eyebrow">BẠN CÓ THỂ ĐANG THẮC MẮC</p>
            <h2 id="faq-title" className="mt-3 text-3xl font-extrabold tracking-tight">
              Hỏi nhanh về bảo hành.
            </h2>
            <div className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {questions.map(({ question, answer }, index) => (
                <details
                  key={question}
                  name="warranty-faq"
                  className="warranty-faq group"
                  open={index === 0}
                >
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 text-sm font-bold [&::-webkit-details-marker]:hidden">
                    <span>{question}</span>
                    <Plus
                      size={19}
                      className="shrink-0 text-[var(--forest)] transition-transform duration-300 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-2xl pb-6 pr-7 text-sm leading-7 text-[var(--muted)]">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <aside
            data-reveal="scale"
            data-reveal-delay="120"
            className="rounded-2xl border border-[var(--line)] bg-[var(--brand-soft)] p-6 shadow-[var(--shadow-sm)] lg:sticky lg:top-24"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-white text-[var(--forest)] shadow-2xs">
              <MapPin size={21} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-extrabold">Ghé Thanh Tuấn</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              301 Cộng Hòa, Tân Bình,
              <br />
              TP. Hồ Chí Minh
            </p>
            <Link
              href="/lien-he"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-[var(--forest)] shadow-2xs transition hover:-translate-y-0.5 hover:bg-[var(--forest)] hover:text-white"
            >
              Xem bản đồ cửa hàng
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>
    </ScrollReveal>
  );
}
