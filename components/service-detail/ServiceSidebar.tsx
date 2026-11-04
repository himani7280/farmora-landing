import Image from "next/image";
import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import { serviceDetailContent, services, serviceHref } from "@/data/data";
import { Card } from "@/components/ui";

const data = serviceDetailContent;

export default function ServiceSidebar({ activeSlug }: { activeSlug?: string }) {
  const { sidebar } = data;
  return (
    <aside className="space-y-8 lg:sticky lg:top-[160px] lg:self-start">
      <Card hoverEffect={false} className="overflow-hidden shadow-md">
        <h3 className="bg-[#0b3b1f] px-6 py-5 font-(family-name:--font-heading) text-2xl font-bold text-white">{sidebar.title}</h3>
        <ul className="p-2 space-y-1">
          {services.map((s) => {
            const on = s.slug === activeSlug;
            return (
              <li key={s.slug}>
                <Link
                  href={serviceHref(s.slug)}
                  className={`group flex items-center gap-4 rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-[#0b3b1f]/5 ${on ? "bg-[#0b3b1f]/10" : ""}`}
                >
                  <Image src={s.image} alt={s.title} width={90} height={82} className="h-[82px] w-[90px] shrink-0 rounded-lg object-cover" />
                  <span className="flex-1 font-(family-name:--font-body) text-[15px] font-bold leading-6 text-[#0b3b1f] transition-colors group-hover:text-[#2f7a2b]">{s.title}</span>
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:bg-[#0b3b1f] group-hover:text-white group-hover:scale-105 shadow-xs ${on ? "border-[#0b3b1f] bg-[#0b3b1f] text-white" : "border-slate-300 text-[#0b3b1f]"}`}>
                    <FiChevronRight />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Card>
    </aside>
  );
}
