import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/common/SectionTitle";
import { homeContent } from "@/data/data";
import { Button, Card } from "@/components/ui";

export default function Blogs() {
  const b = homeContent.blogs;
  return (
    <section className="pt-6 pb-2 sm:pt-8 sm:pb-3 lg:pt-10 lg:pb-3">
      <div className="w-full max-w-[1300px] mx-auto px-5">
        <SectionTitle pill eyebrow={b.eyebrow} title={b.title} accent={b.accent} text={b.text} />
        <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {b.items.map((item) => (
            <Card
              key={item.title}
              className="group flex flex-col overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-2 hover:shadow-[0_20px_40px_-12px_rgba(11,59,31,0.18)] hover:border-[#0b3b1f]/25 will-change-transform"
            >
              <Link href={item.href} className="relative block aspect-[368/175] overflow-hidden" aria-label={item.title}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-108"
                />
                <div className="absolute left-[3.4%] top-[5.5%] flex h-[33%] w-[20.5%] flex-col items-center justify-center rounded-xl border border-slate-100 bg-white/95 text-center shadow transition-all duration-300 ease-out group-hover:scale-105 group-hover:bg-white group-hover:shadow-md">
                  <span className="block text-xl font-bold leading-none text-[#0b3b1f]">{item.day}</span>
                  <span className="block text-[10px] font-semibold uppercase text-slate-500">{item.month}</span>
                </div>
              </Link>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <span className="w-fit rounded-full border border-[#0b3b1f]/20 bg-[#0b3b1f]/5 px-4 py-1 font-(family-name:--font-body) text-[11px] font-semibold uppercase tracking-wider text-[#0b3b1f] transition-all duration-300 ease-out group-hover:border-[#0b3b1f] group-hover:bg-[#0b3b1f] group-hover:text-white">
                  {item.tag}
                </span>
                <Link href={item.href}>
                  <h3 className="mt-4 text-xl font-bold leading-snug text-slate-900 transition-colors duration-300 ease-out group-hover:text-[#0b3b1f] line-clamp-2">
                    {item.title}
                  </h3>
                </Link>
                <p className="mt-2.5 flex-1 text-[15.5px] leading-[1.55] text-slate-600 line-clamp-3">{item.text}</p>
                <Button href={item.href} size="md" className="mt-5 self-start transition-all duration-300 ease-out group-hover:shadow-lg">
                  {(b as any).readMoreLabel || "Read More"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
