import { FaLeaf } from "react-icons/fa6";
import Float from "@/components/common/Float";

type EyebrowProps = {
  text: string;
  align?: "center" | "left";
};

export function Eyebrow({ text, align = "center" }: EyebrowProps) {
  const center = align === "center";
  return (
    <div className={`flex items-center gap-2 sm:gap-3 ${center ? "justify-center" : "justify-center lg:justify-start"}`}>
      <span className={`h-[1px] w-6 shrink-0 bg-[#c08a2e] sm:w-11 ${center ? "" : "lg:hidden"}`} />
      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#0b3b1f]/20 bg-white/60 px-4 py-1.5 shadow-xs transition-transform duration-300 hover:scale-105 sm:px-5 sm:py-2">
        <Float>
          <FaLeaf className="text-[#0b3b1f] text-sm" />
        </Float>
        <span className="font-(family-name:--font-body) text-[0.8rem] font-medium tracking-[0.16em] uppercase text-[#0b3b1f] whitespace-nowrap">{text}</span>
      </span>
      <span className="h-[1px] w-6 shrink-0 bg-[#c08a2e] sm:w-11" />
    </div>
  );
}

type Props = {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  align?: "center" | "left";
  pill?: boolean;
  stacked?: boolean;
  size?: "lg" | "md";
};

export default function SectionTitle({ eyebrow, title, accent, text, align = "center", stacked = false }: Props) {
  const center = align === "center";
  return (
    <div className={`translate-y-[22px] opacity-0 transition-[opacity,translate,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:opacity-100 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none [&.is-revealed]:opacity-100 [&.is-revealed]:translate-y-0 ${center ? "mx-auto max-w-[1000px] text-center" : "mx-auto max-w-[640px] text-center lg:mx-0 lg:text-left"}`}>
      <Eyebrow text={eyebrow} align={align} />
      <h2 className="mt-5 font-(family-name:--font-heading) text-3xl leading-[1.08] sm:text-4xl lg:text-[54px]">
        {title}
        {accent && (
          <>
            {" "}
            <span className={`text-[#c08a2e] font-(family-name:--font-heading) ${stacked ? "block" : ""}`}>{accent}</span>
          </>
        )}
      </h2>
      {text && <p className={`mt-4 text-base leading-7 text-slate-600 sm:text-[17px] ${center ? "mx-auto max-w-[740px]" : ""}`}>{text}</p>}
    </div>
  );
}
