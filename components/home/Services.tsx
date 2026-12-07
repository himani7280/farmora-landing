import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/common/SectionTitle";
import { Icon } from "@/components/common/icons";
import { homeContent, serviceHrefByTitle } from "@/data/data";
import { Button, Card } from "@/components/ui";

export default function Services({ showHeading = true }: { showHeading?: boolean }) {
  const s = homeContent.services;
  return (
    <section className="pt-6 pb-2 sm:pt-8 sm:pb-3 lg:pt-10 lg:pb-4">
      <div className="w-full max-w-[1300px] mx-auto px-5">
        {showHeading && <SectionTitle stacked eyebrow={s.eyebrow} title={s.title} accent={s.accent} text={s.text} />}
        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {s.items.map((item) => {
            const href = serviceHrefByTitle(item.title);
            return (
              <Card key={item.title} className="group flex flex-col overflow-hidden">
                <Link href={href} className="relative block h-32 overflow-hidden sm:h-36 lg:h-40" aria-label={item.title}>
                  <Image src={item.image} alt={item.title} fill quality={90} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </Link>
                <div className="relative flex flex-1 flex-col px-6 pb-4 pt-10 text-center">
                  <Link href={href} className="absolute -top-8 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-[#c08a2e] bg-[#0b3b1f] text-white transition-all duration-300 group-hover:bg-[#c08a2e] group-hover:text-[#0b3b1f] group-hover:scale-105 shadow-md" aria-label={item.title}>
                    <Icon name={item.icon} className="h-7 w-7" />
                  </Link>
                  <Link href={href}>
                    <h3 className="text-2xl transition-colors duration-200 group-hover:text-[#0b3b1f]">{item.title}</h3>
                  </Link>
                  <p className="mt-2 flex-1 text-[15.5px] leading-[1.5] text-slate-600">{item.text}</p>
                  <Button href={href} size="md" className="mt-4 mx-auto">
                    {s.learnMoreLabel || "Learn More"}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
