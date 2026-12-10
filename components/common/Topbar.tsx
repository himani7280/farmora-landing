import Image from "next/image";
import { FiMail, FiPhone } from "react-icons/fi";
import { siteContent as site } from "@/data/data";
import { SocialIcons } from "@/components/ui";

export default function Topbar() {
  return (
    <div className="relative z-40 hidden w-full overflow-hidden bg-[#fcf6e8] sm:block">
      {/* Left leaf */}
      <Image
        src="/images/common/leaf-left.webp"
        alt=""
        width={92}
        height={78}
        priority
        className="pointer-events-none absolute left-0 top-0 h-8 sm:h-11 md:h-13 lg:h-[58px] w-auto object-contain object-left-top select-none"
      />
      {/* Right leaf */}
      <Image
        src="/images/common/leaf-right.webp"
        alt=""
        width={83}
        height={96}
        priority
        className="pointer-events-none absolute right-0 top-0 h-9 sm:h-12 md:h-14 lg:h-[62px] w-auto object-contain object-right-top select-none"
      />
      <div className="w-full max-w-[1300px] mx-auto relative flex h-11 sm:h-12 md:h-13 lg:h-14 items-center justify-center min-[426px]:justify-between font-(family-name:--font-body) text-xs text-[#0b3b1f] sm:text-sm px-4 min-[426px]:pl-14 sm:pl-16 md:pl-20 lg:pl-24 min-[426px]:pr-12 sm:pr-14 md:pr-16 lg:pr-20">
        {/* Contact info */}
        <div className="hidden min-[426px]:flex items-center gap-2.5 sm:gap-4 md:gap-5 shrink-0">
          {/* Email */}
          <a
            href={`mailto:${site.email}`}
            aria-label={`Email ${site.email}`}
            className="group flex items-center gap-1.5 sm:gap-2 transition hover:text-[#2f7a2b] shrink-0"
          >
            <span className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-[#0b3b1f]/10 text-[#0b3b1f] transition-all duration-200 group-hover:bg-[#2f7a2b] group-hover:text-white group-hover:scale-105">
              <FiMail className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <span className="whitespace-nowrap font-medium text-xs sm:text-[13px] md:text-sm">{site.email}</span>
          </a>

          {/* Separator */}
          <span className="block h-3.5 sm:h-4 w-px bg-[#0b3b1f]/25 shrink-0" />

          {/* Phone */}
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            aria-label={`Call ${site.phone}`}
            className="group flex items-center gap-1.5 sm:gap-2 transition hover:text-[#2f7a2b] shrink-0"
          >
            <span className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-[#0b3b1f]/10 text-[#0b3b1f] transition-all duration-200 group-hover:bg-[#2f7a2b] group-hover:text-white group-hover:scale-105">
              <FiPhone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <span className="whitespace-nowrap font-semibold text-xs sm:text-[13px] md:text-sm">{site.phone}</span>
          </a>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="hidden min-[426px]:block h-3.5 sm:h-4 w-px bg-[#0b3b1f]/25 shrink-0" />
          <SocialIcons size="sm" className="gap-1.5 sm:gap-2 md:gap-2.5" />
        </div>
      </div>
    </div>
  );
}

