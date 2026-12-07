import Image from "next/image";
import SectionTitle from "@/components/common/SectionTitle";
import { Icon } from "@/components/common/icons";
import { homeContent } from "@/data/data";

type Point = { icon: string; title: string; text: string };

function Column({ points }: { points: Point[] }) {
  return (
    <div className="flex flex-col justify-between gap-5 sm:gap-8 lg:gap-0">
      {points.map((p) => (
        <div
          key={p.title}
          className="group flex items-center gap-4 lg:py-6 cursor-pointer active:scale-[0.98] transition-transform duration-150"
        >
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#0b3b1f]/10 text-[#0b3b1f] transition-all duration-300 group-hover:bg-[#0b3b1f] group-hover:text-white group-hover:scale-105 shadow-xs">
            <Icon name={p.icon} className="h-7 w-7" />
          </span>
          <div>
            <h3 className="text-xl font-bold text-[#0b3b1f] transition-colors duration-200 group-hover:text-[#2f7a2b]">
              {p.title}
            </h3>
            <p className="mt-1 text-[15.5px] leading-[1.55] text-slate-600">{p.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function WhyChoose() {
  const w = homeContent.why;
  return (
    <section className="py-6 sm:py-8 lg:py-10">
      <div className="w-full max-w-[1300px] mx-auto px-5">
        <SectionTitle pill eyebrow={w.eyebrow} title={w.title} accent={w.accent} text={w.text} />
        <div className="mt-6 grid items-stretch gap-6 sm:mt-8 sm:gap-8 lg:gap-10 lg:grid-cols-[1fr_362px_1fr]">
          <div className="-translate-x-[26px] opacity-0 transition-[opacity,translate,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:opacity-100 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none [&.is-revealed]:opacity-100 [&.is-revealed]:translate-x-0 h-full flex flex-col justify-between">
            <Column points={w.left} />
          </div>
          <div className="scale-[0.96] translate-y-[14px] opacity-0 transition-[opacity,translate,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:opacity-100 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none [&.is-revealed]:opacity-100 [&.is-revealed]:scale-100 [&.is-revealed]:translate-y-0 relative order-first mx-auto w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[362px] lg:order-none flex flex-col justify-center">
            <Image
              src={w.image}
              alt={(w as any).imageAlt || "Young plant growing from fertile soil"}
              width={362}
              height={445}
              className="[mask-image:linear-gradient(to_right,transparent,#000_16%,#000_84%,transparent)] h-auto w-full mix-blend-multiply transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="translate-x-[26px] opacity-0 transition-[opacity,translate,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:opacity-100 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none [&.is-revealed]:opacity-100 [&.is-revealed]:translate-x-0 h-full flex flex-col justify-between">
            <Column points={w.right} />
          </div>
        </div>
      </div>
    </section>
  );
}
