import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  BatteryCharging,
  Check,
  Clock3,
  Gauge,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { getProducts } from "@/server/repositories/productRepository";
import { getVehicleSearchOptions } from "@/server/repositories/vehicleRepository";
import { VehicleSearch } from "@/components/vehicle-search";
import { FeaturedProductCard } from "@/components/product/featured-product-card";
import { HeroMotion } from "@/components/hero-motion";
import { ScrollReveal } from "@/components/scroll-reveal";
import type { Product } from "@/types/product";

const featuredSelections = [
  { brand: "GS", slug: "gs-100d31r" },
  { brand: "Đồng Nai", slug: "dong-nai-cmf-105d31l" },
  { brand: "Rocket", slug: "rocket-1000la" },
];

const heroBrands = [
  { brand: "GS", image: "gs-clean.png", className: "hero-tile-gs", detail: "Sẵn sàng khởi động" },
  { brand: "Rocket", image: "rocket-clean.png", className: "hero-tile-rocket", detail: "Vững bước đường dài" },
  { brand: "Đồng Nai", image: "dong-nai-clean.png", className: "hero-tile-dongnai", detail: "Gắn bó mỗi ngày" },
  { brand: "Solite", image: "solite-clean.png", className: "hero-tile-solite", detail: "" },
  { brand: "Europower", image: "europower-clean.png", className: "hero-tile-europower", detail: "" },
  { brand: "Prolite", image: "prolite-clean.png", className: "hero-tile-prolite", detail: "" },
];

const storeCommitments = [
  {
    icon: ShieldCheck,
    title: "Chính hãng đa thương hiệu",
    detail: "Phân phối các dòng ắc quy phổ biến như GS, Rocket, Đồng Nai, Solite, Europower và Prolite.",
  },
  {
    icon: Gauge,
    title: "Đối chiếu đúng thông số",
    detail: "Kiểm tra kỹ điện áp (V), dung lượng (Ah), dòng khởi động CCA và vị trí cọc bình theo từng dòng xe.",
  },
  {
    icon: Sparkles,
    title: "Bảo hành minh bạch",
    detail: "Thời hạn và điều kiện bảo hành được ghi nhận rõ theo từng mã sản phẩm và chính sách hãng.",
  },
  {
    icon: Clock3,
    title: "Tư vấn mỗi ngày",
    detail: "Hỗ trợ chọn bình qua điện thoại, Zalo hoặc trực tiếp tại 301 Cộng Hòa từ 7:00 – 17:00.",
  },
] as const;

function selectFeatured(products: Product[]) {
  const selected: Product[] = [];
  for (const { brand, slug } of featuredSelections) {
    const product =
      products.find((item) => item.slug === slug && item.brand === brand) ??
      products.find((item) => item.brand === brand && item.images.length > 0) ??
      products.find((item) => item.brand === brand);
    if (product) selected.push(product);
  }
  for (const product of products) {
    if (selected.length >= 3) break;
    if (!selected.some((item) => item.brand === product.brand)) selected.push(product);
  }
  return selected;
}

export default async function HomePage() {
  const [{ products, error }, vehicleOptions] = await Promise.all([
    getProducts(),
    getVehicleSearchOptions(),
  ]);
  const featured = selectFeatured(products);

  return (
    <ScrollReveal>
      <HeroMotion>
        <div className="store-hero-light" aria-hidden="true" />
        <div
          className="hero-ambient-orb -left-24 top-16 h-72 w-72 bg-[#f3cdc4]/45"
          aria-hidden="true"
        />
        <div
          className="hero-ambient-orb right-[8%] top-24 h-80 w-80 bg-[#e6d5cd]/40"
          style={{ animationDelay: "-5s" }}
          aria-hidden="true"
        />

        <div className="page-wrap store-hero-layout">
          <div className="store-hero-copy">
            <p className="store-hero-eyebrow" data-reveal="rise">
              <span className="pulse-dot" aria-hidden="true" />
              ẮC QUY THANH TUẤN · TÂN BÌNH
            </p>
            <h1 id="store-hero-title" data-reveal="rise" data-reveal-delay="70">
              Vững nguồn điện.
              <br />
              <span>Trọn hành trình.</span>
            </h1>
            <p className="store-hero-tagline" data-reveal="rise" data-reveal-delay="140">
              <Zap size={16} aria-hidden="true" /> Chọn đúng ắc quy. An tâm cầm lái.
            </p>
            <p className="store-hero-description" data-reveal="rise" data-reveal-delay="210">
              Đa dạng thương hiệu, nhiều lựa chọn cho ô tô và xe máy. Cùng Thanh Tuấn tìm đúng ắc quy
              phù hợp thông số cho chiếc xe của bạn.
            </p>
            <div className="store-hero-actions" data-reveal="rise" data-reveal-delay="280">
              <Link href="#san-pham-noi-bat" className="store-hero-primary">
                Khám phá sản phẩm <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <a href="tel:0914973978" className="store-hero-phone">
                <span className="store-hero-phone-icon">
                  <Phone size={16} aria-hidden="true" />
                </span>
                <span>0914 973 978</span>
              </a>
            </div>
            <div className="store-hero-assurances" data-reveal="rise" data-reveal-delay="350">
              <span>
                <ShieldCheck size={15} aria-hidden="true" /> Đúng hãng
              </span>
              <span>
                <BatteryCharging size={15} aria-hidden="true" /> Đúng thông số
              </span>
              <span>
                <Check size={15} aria-hidden="true" /> Rõ bảo hành
              </span>
            </div>
          </div>

          <div className="store-hero-showcase" data-reveal="right" data-reveal-delay="160">
            <div className="store-hero-mosaic">
              <span className="hero-mosaic-accent" aria-hidden="true">
                <Zap size={27} strokeWidth={1.7} />
              </span>
              {heroBrands.map(({ brand, image, className, detail }) => (
                <Link
                  key={brand}
                  href={"/san-pham?hang=" + encodeURIComponent(brand)}
                  className={"hero-brand-tile " + className}
                  aria-label={"Khám phá ắc quy " + brand}
                >
                  <span className="hero-tile-heading">
                    {brand}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                  <div className="hero-tile-image">
                    <Image
                      src={"/products/market-demo/" + image}
                      alt={"Ắc quy " + brand}
                      fill
                      sizes="(max-width: 767px) 50vw, 300px"
                      preload={brand === "GS"}
                      className="object-contain"
                    />
                  </div>
                  {detail && <span className="hero-tile-caption">{detail}</span>}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="page-wrap" data-reveal="rise" data-reveal-delay="240">
          <VehicleSearch {...vehicleOptions} />
        </div>

        <div className="page-wrap store-hero-bottom">
          <p>
            <MapPin size={15} className="text-[var(--forest)]" aria-hidden="true" /> 301 Cộng Hòa,
            Tân Bình, TP.HCM
          </p>
          <Link href="#san-pham-noi-bat">
            Cuộn để khám phá <ArrowDown size={15} aria-hidden="true" />
          </Link>
        </div>
      </HeroMotion>

      {/* Brand Strip Marquee */}
      <div
        className="brand-marquee overflow-hidden border-y border-[var(--home-line)] bg-[var(--home-surface)] py-3.5"
        aria-label="Thương hiệu phân phối"
      >
        <div className="brand-marquee-track items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10" aria-hidden={dup === 1}>
              {heroBrands.map(({ brand }) => (
                <Link
                  key={`${dup}-${brand}`}
                  href={"/san-pham?hang=" + encodeURIComponent(brand)}
                  tabIndex={dup === 1 ? -1 : undefined}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[var(--home-line)] bg-[var(--home-paper)] px-4 py-1.5 text-xs font-bold tracking-wide text-[var(--home-ink)] transition hover:border-[var(--forest)] hover:text-[var(--forest)]"
                >
                  <span className="size-1.5 rounded-full bg-[var(--forest)]" aria-hidden="true" />
                  Ắc quy {brand}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section
        id="san-pham-noi-bat"
        className="featured-collection scroll-mt-24 px-0 py-20 sm:py-24"
        aria-labelledby="featured-title"
      >
        <div className="page-wrap">
          <div className="mx-auto max-w-3xl text-center" data-reveal="rise">
            <p className="home-eyebrow">DANH MỤC SẢN PHẨM</p>
            <h2 id="featured-title" className="home-section-title mt-4">
              Sản phẩm tiêu biểu.
              <br />
              <span>An tâm lựa chọn.</span>
            </h2>
            <span className="home-title-rule" aria-hidden="true" />
            <p className="mx-auto mt-6 max-w-lg text-[15px] leading-7 text-[var(--home-muted)]">
              Một số mẫu ắc quy trong danh mục đa thương hiệu của Thanh Tuấn. Khám phá thêm để tìm
              lựa chọn phù hợp cho xe.
            </p>
          </div>
          {error ? (
            <p
              className="mt-12 rounded-2xl border border-[var(--home-line)] bg-white p-7 text-center text-sm leading-6 text-[var(--home-muted)]"
              role="status"
            >
              Danh mục đang tạm gián đoạn. Vui lòng tải lại trang hoặc gọi{" "}
              <a href="tel:0914973978" className="font-bold text-[var(--forest)] underline">
                0914 973 978
              </a>{" "}
              để được tư vấn.
            </p>
          ) : featured.length ? (
            <div
              className="mt-14 grid items-stretch gap-x-7 gap-y-12 md:grid-cols-3 lg:gap-x-9"
              data-featured-products
            >
              {featured.map((product, index) => (
                <FeaturedProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <p className="mt-12 rounded-2xl border border-[var(--home-line)] bg-white p-7 text-center text-sm text-[var(--home-muted)]">
              Sản phẩm đang được cập nhật. Liên hệ Thanh Tuấn để được hỗ trợ chọn ắc quy.
            </p>
          )}
          <div className="mt-14 flex justify-center" data-reveal="rise">
            <Link href="/san-pham" className="home-outline-button">
              Xem toàn bộ sản phẩm <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Commitments Bento Grid */}
      <section className="border-t border-[var(--home-line)] bg-[var(--home-surface)] py-16 sm:py-20" aria-labelledby="commitments-title">
        <div className="page-wrap">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end" data-reveal="rise">
            <div>
              <p className="home-eyebrow">CHỌN ĐÚNG NGAY TỪ ĐẦU</p>
              <h2 id="commitments-title" className="home-section-title mt-3">
                Rõ ràng thông số.
                <br />
                <span>Vững tâm sử dụng.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[var(--home-muted)]">
              Mỗi dòng xe cần đúng kích thước hộc bình, vị trí cọc và dung lượng phù hợp.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {storeCommitments.map(({ icon: Icon, title, detail }, idx) => (
              <article
                key={title}
                data-reveal="scale"
                data-reveal-delay={idx * 90}
                className="card-elevated flex flex-col p-6"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-[var(--brand-soft)] text-[var(--forest)]">
                  <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-tight">{title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-[var(--home-muted)]">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="bao-hanh"
        className="home-service-section scroll-mt-24 py-16 sm:py-24"
        aria-labelledby="service-title"
      >
        <div className="page-wrap grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div data-reveal="left">
            <p className="home-eyebrow">ĐỒNG HÀNH CÙNG BẠN SAU MUA</p>
            <h2 id="service-title" className="home-section-title mt-4">
              Bảo hành rõ ràng.
              <br />
              <span>An tâm sử dụng.</span>
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-7 text-[var(--home-muted)]">
              Khi bình có dấu hiệu bất thường, Thanh Tuấn cùng bạn đối chiếu thông tin và hướng dẫn
              các bước kiểm tra phù hợp.
            </p>
            <Link
              href="/bao-hanh"
              className="mt-7 inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[var(--forest)]/30 bg-[var(--home-surface)] px-5 text-sm font-bold text-[var(--forest)] shadow-2xs transition hover:border-[var(--forest)] hover:bg-[var(--forest)] hover:text-white"
            >
              Xem hướng dẫn bảo hành <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="space-y-4">
            {[
              [
                "01",
                "Thông tin theo từng bình",
                "Thời hạn và điều kiện được đối chiếu theo sản phẩm, thông tin mua hàng và chính sách của hãng.",
              ],
              [
                "02",
                "Hướng dẫn tiếp nhận",
                "Liên hệ trước với mã bình và mô tả tình trạng để cửa hàng hướng dẫn thông tin cần chuẩn bị.",
              ],
              [
                "03",
                "Trao đổi hướng xử lý",
                "Kết quả kiểm tra và phương án phù hợp được trao đổi trước khi tiến hành.",
              ],
            ].map(([number, title, detail]) => (
              <article
                key={number}
                data-reveal="rise"
                data-reveal-delay={Number(number) * 80}
                className="card-elevated flex items-start gap-5 p-6"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--brand-soft)] font-mono text-xs font-extrabold text-[var(--forest)]">
                  {number}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-extrabold tracking-tight sm:text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--home-muted)]">{detail}</p>
                </div>
                <ShieldCheck
                  className="ml-auto hidden shrink-0 text-[var(--forest)]/75 sm:block"
                  size={22}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </article>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
