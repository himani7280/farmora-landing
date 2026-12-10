import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { contactContent } from "@/data/data";

const data = contactContent;

const icons: Record<string, React.ReactNode> = {
  address: <FiMapPin />,
  phone: <FiPhone />,
  email: <FiMail />,
};

export default function InfoCards() {
  const cards = data.info.filter((c) => c.key !== "follow");
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => {
        const isPhone = c.key === "phone";
        const isEmail = c.key === "email";
        const isAddress = c.key === "address";
        const primaryLine = "lines" in c && c.lines ? c.lines[0] : "";
        const href = isPhone
          ? `tel:${primaryLine.replace(/\s/g, "")}`
          : isEmail
          ? `mailto:${primaryLine}`
          : `https://maps.google.com/?q=${encodeURIComponent(primaryLine)}`;

        return (
          <a
            key={c.key}
            href={href}
            target={isAddress ? "_blank" : undefined}
            rel={isAddress ? "noopener noreferrer" : undefined}
            className="group cursor-pointer rounded-2xl border border-slate-100 bg-white p-3 sm:p-4 transition-all duration-300 hover:shadow-lg hover:border-[#e6efd5] hover:-translate-y-0.5 flex items-center gap-4 sm:gap-5"
          >
            <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-[#0b3b1f]/10 text-xl sm:text-[22px] text-[#0b3b1f] transition-all duration-300 group-hover:bg-[#0b3b1f] group-hover:text-white group-hover:scale-105 shadow-xs">
              {icons[c.key]}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-(family-name:--font-heading) text-lg sm:text-xl font-bold text-[#0b3b1f] transition-colors duration-300 group-hover:text-[#2f7a2b]">
                {c.title}
              </h3>
              {"lines" in c && c.lines && (
                <p className={`mt-0.5 text-sm leading-snug ${isAddress ? "text-slate-600" : "font-semibold text-[#0b3b1f] group-hover:text-[#2f7a2b]"}`}>
                  {c.lines.map((l) => (
                    <span key={l} className="block transition-colors">{l}</span>
                  ))}
                </p>
              )}
              {"note" in c && c.note && (
                <p className="mt-1 text-xs sm:text-sm text-slate-500">{c.note}</p>
              )}
            </div>
          </a>
        );
      })}
    </div>
  );
}
