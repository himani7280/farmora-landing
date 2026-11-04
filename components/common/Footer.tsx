import Image from "next/image";
import Link from "next/link";
import { FiChevronRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { services, serviceHref, siteContent as header, footerContent as footer } from "@/data/data";
import { SocialIcons, footerSocials } from "@/components/ui";

function LinkList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="text-2xl">{title}</h4>
      <span className="mb-6 mt-3 block h-0.5 w-10 bg-[#c08a2e]" />
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group flex items-center gap-2.5 text-[15px] text-slate-700 transition-all duration-200 hover:translate-x-1 hover:text-[#2f7a2b]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0b3b1f]/5 text-[#c08a2e] transition-colors duration-200 group-hover:bg-[#c08a2e] group-hover:text-white">
                <FiChevronRight className="h-3.5 w-3.5" />
              </span>
              <span>{l.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactRow({
  icon: Icon,
  lines,
  href,
}: {
  icon: typeof FiMail;
  lines: string[];
  href?: string;
}) {
  const content = (
    <>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0b3b1f]/10 text-[#0b3b1f] transition-all duration-300 group-hover:bg-[#0b3b1f] group-hover:text-white group-hover:scale-105 shadow-xs">
        <Icon className="h-5 w-5" />
      </span>
      <span className="text-[15px] leading-6 text-[#0b3b1f] transition-colors duration-300 group-hover:text-[#2f7a2b]">
        {lines.map((l) => (
          <span key={l} className="block break-words">{l}</span>
        ))}
      </span>
    </>
  );

  return (
    <li className="group">
      {href ? (
        <a href={href} className="flex cursor-pointer items-center gap-4">
          {content}
        </a>
      ) : (
        <div className="flex cursor-pointer items-center gap-4">
          {content}
        </div>
      )}
    </li>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="w-full max-w-[1300px] mx-auto px-5 grid gap-10 py-10 sm:py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] lg:gap-0 lg:[&>*]:px-8 lg:[&>*:first-child]:pl-0 lg:[&>*:last-child]:pr-0 lg:[&>*:not(:first-child)]:border-l lg:[&>*:not(:first-child)]:border-[#e6efd5]">
        <div>
          <Image
            src="/images/common/logo.webp"
            alt={header.name}
            width={332}
            height={80}
            className="mb-6 h-11 sm:h-14 md:h-16 lg:h-[68px] w-auto object-contain mix-blend-multiply -ml-1 sm:-ml-1.5"
          />
          <p className="max-w-sm text-[16px] leading-7 text-slate-600">{footer.about}</p>
          <SocialIcons items={footerSocials} size="lg" variant="dark" className="mt-6" />
        </div>
        <LinkList title={(footer as any).quickLinksTitle || "Quick Links"} links={footer.quickLinks.filter((l) => l.href !== "/testimonials")} />
        <LinkList title={(footer as any).servicesTitle || "Our Services"} links={services.map((s) => ({ label: s.title, href: serviceHref(s.slug) }))} />
        <div>
          <h4 className="text-2xl">{(footer as any).contactTitle || "Contact Info"}</h4>
          <span className="mb-6 mt-3 block h-0.5 w-10 bg-[#c08a2e]" />
          <ul className="space-y-5">
            <ContactRow icon={FiMapPin} lines={[header.address]} href={`https://maps.google.com/?q=${encodeURIComponent(header.address)}`} />
            <ContactRow icon={FiPhone} lines={[header.phone]} href={`tel:${header.phone.replace(/\s/g, "")}`} />
            <ContactRow icon={FiMail} lines={[header.email]} href={`mailto:${header.email}`} />
          </ul>
        </div>
      </div>
      <div className="border-t-[3px] border-[#c08a2e] bg-[#07341f]">
        <div className="w-full max-w-[1300px] mx-auto px-5 flex flex-col items-center justify-between gap-3 py-4 text-center sm:flex-row sm:gap-6 sm:py-5 sm:text-left font-(family-name:--font-body) text-xs sm:text-sm text-white">
          <span className="leading-relaxed">{footer.copyright} {(footer as any).poweredBy || ""}</span>
          <div className="flex shrink-0 items-center gap-4">
            <Link href="/thank-you" className="whitespace-nowrap transition hover:text-[#c08a2e]">
              {(footer as any).thankYouLabel || "Thank You"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
