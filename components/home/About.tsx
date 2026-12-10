import Image from "next/image";
import { FiPhone } from "react-icons/fi";
import SectionTitle from "@/components/common/SectionTitle";
import { Icon } from "@/components/common/icons";
import { homeContent, siteContent } from "@/data/data";
import { Button } from "@/components/ui";

export default function About() {
  const a = homeContent.about;
  const site = siteContent;
  return (
    <section className="py-6 sm:py-8 lg:py-10">
      <div className="w-full max-w-[1300px] mx-auto px-5 grid items-center gap-7 sm:gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="-translate-x-[26px] opacity-0 transition-[opacity,translate,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:opacity-100 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none [&.is-revealed]:opacity-100 [&.is-revealed]:translate-x-0 flex flex-col justify-center">
          <div>
            <SectionTitle stacked align="left" eyebrow={a.eyebrow} title={a.title} accent={a.accent} />
            <p className="mx-auto mt-4 max-w-xl text-center text-base leading-7 text-slate-600 sm:text-[17px] lg:mx-0 lg:text-left">{a.text}</p>
          </div>
          <div className="my-6 grid gap-4.5 sm:grid-cols-2">
            {a.features.map((f) => (
              <div key={f.title} className="group flex items-center gap-4 cursor-pointer active:scale-[0.98] transition-transform duration-150">
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[#0b3b1f]/10 text-[#0b3b1f] transition-all duration-300 group-hover:bg-[#0b3b1f] group-hover:text-white group-hover:scale-105 shadow-xs">
                  <Icon name={f.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-[15.5px] font-bold text-[#0b3b1f] transition-colors duration-200 group-hover:text-[#2f7a2b]">{f.title}</h3>
                  <p className="text-sm text-slate-500">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Button href={a.button.href} size="lg">
              {a.button.label}
            </Button>
            <span className="hidden h-10 w-px bg-slate-300 sm:block" />
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="group flex items-center gap-3 active:scale-95 transition-transform duration-150">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e8b95a] text-[#0b3b1f] transition-all duration-300 group-hover:bg-[#0b3b1f] group-hover:text-white group-hover:scale-105 shadow-xs">
                <FiPhone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm text-slate-500">{a.callLabel}</span>
                <span className="block font-(family-name:--font-body) text-xl font-bold text-[#0b3b1f] transition-colors duration-200 group-hover:text-[#2f7a2b]">{site.phone}</span>
              </span>
            </a>
          </div>
        </div>

        <div className="translate-x-[26px] opacity-0 transition-[opacity,translate,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:opacity-100 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none [&.is-revealed]:opacity-100 [&.is-revealed]:translate-x-0 flex items-center justify-center lg:justify-end">
          <div className="relative mx-auto lg:mr-0 w-full max-w-[480px] sm:max-w-[560px] lg:max-w-[640px] xl:max-w-[680px]">
            <div className="relative aspect-square w-full">
              <div className="absolute left-0 top-0 h-[60%] w-[80%] overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src="/images/home/about-woman-hd.webp"
                  alt={(a as any).imageAlt || "Farmora organic farmer in the field"}
                  fill
                  sizes="(min-width:1024px) 560px, 80vw"
                  className="object-cover object-[35%_50%]"
                  priority
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[50%] w-[56%] overflow-hidden rounded-2xl shadow-xl ring-4 ring-white">
                <Image
                  src="/images/home/about-farmer-hd.webp"
                  alt="Farmer harvesting fresh organic produce"
                  fill
                  sizes="(min-width:1024px) 400px, 60vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
