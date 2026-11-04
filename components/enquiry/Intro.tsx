import { LuLeaf, LuSprout, LuHandshake, LuMessageSquareMore } from "react-icons/lu";
import { enquiryContent } from "@/data/data";

const data = enquiryContent;

const icons: Record<string, React.ReactNode> = {
  leaf: <LuLeaf />, sprout: <LuSprout />, handshake: <LuHandshake />, chat: <LuMessageSquareMore />,
};

export default function Intro() {
  const i = data.intro;
  return (
    <div className="-translate-x-[26px] opacity-0 transition-[opacity,translate,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:opacity-100 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none [&.is-revealed]:opacity-100 [&.is-revealed]:translate-x-0 flex flex-col justify-between h-full">
      <p className="flex items-center gap-4 font-(family-name:--font-body) text-sm font-medium uppercase text-[#c08a2e]">
        <span className="h-[3px] w-9 bg-[#c08a2e]" />{i.eyebrow}
      </p>
      <h2 className="mt-5 font-(family-name:--font-heading) text-5xl font-extrabold leading-[1.15] sm:text-6xl lg:text-[54px]">
        {i.titleLine1}
        <span className="block text-[#c08a2e]">{i.titleAccent}</span>
      </h2>
      <span className="mt-5 block h-[3px] w-14 bg-[#c08a2e]" />
      <p className="mt-5 text-lg leading-8 text-slate-600">{i.text}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {i.cards.map((c) => (
          <div key={c.title} className="group flex gap-4 rounded-xl border border-slate-100 p-5 transition-all duration-300 hover:border-[#e6efd5] hover:shadow-md cursor-pointer">
            <span className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-full bg-[#0b3b1f]/10 text-3xl text-[#0b3b1f] transition-all duration-300 group-hover:bg-[#0b3b1f] group-hover:text-white group-hover:scale-105 shadow-xs">
              {icons[c.icon]}
            </span>
            <div>
              <h3 className="font-(family-name:--font-heading) text-lg font-extrabold text-[#0b3b1f] transition-colors duration-200 group-hover:text-[#2f7a2b]">{c.title}</h3>
              <p className="mt-1 text-[15px] leading-6 text-slate-500">{c.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
