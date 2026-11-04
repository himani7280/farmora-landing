import Link from "next/link";
import { bannerContent } from "@/data/data";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export default function PageBanner({
  title,
  breadcrumbs,
}: {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
}) {
  const items: BreadcrumbItem[] =
    breadcrumbs && breadcrumbs.length > 0
      ? breadcrumbs
      : [
          { label: "Home", href: "/" },
          { label: title },
        ];

  const bgImage = (bannerContent as any).backgroundImage || "/images/common/banner.webp";

  return (
    <section
      id="page-banner"
      className="relative flex h-[210px] items-center justify-center bg-cover bg-center sm:h-[270px] lg:h-[310px]"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="bg-[rgba(34,94,38,0.38)] absolute inset-0" />
      <div className="translate-y-[18px] opacity-0 transition-[opacity,translate,scale] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:opacity-100 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none [&.is-revealed]:opacity-100 [&.is-revealed]:translate-y-0 relative text-center text-white px-4">
        <p className="text-sm font-medium sm:text-base lg:text-[17px]">
          {items.map((item, index) => (
            <span key={index}>
              {index > 0 && <span className="mx-2 text-white/80">{"//"}</span>}
              {item.href && index < items.length - 1 ? (
                <Link href={item.href} className="hover:text-[#e8b95a] transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className={index === items.length - 1 ? "text-[#e8b95a]" : ""}>{item.label}</span>
              )}
            </span>
          ))}
        </p>
        <h1 className="mt-2 font-(family-name:--font-heading) text-3xl font-extrabold text-white drop-shadow-md sm:text-4xl md:text-5xl lg:text-[54px] leading-tight tracking-tight">
          {title}
        </h1>
      </div>
    </section>
  );
}
