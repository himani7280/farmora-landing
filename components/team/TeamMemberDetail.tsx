import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { FiBriefcase, FiCheckCircle, FiBook } from "react-icons/fi";
import { FaQuoteLeft } from "react-icons/fa6";
import { teamMembers, ourTeamContent } from "@/data/data";
import { Button } from "@/components/ui";

const socials = [
  { label: "Facebook", href: "https://www.facebook.com", icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com", icon: FaInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: FaLinkedinIn },
];

export default function TeamMemberDetail({ slug }: { slug: string }) {
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) {
    return (
      <section className="py-24 text-center">
        <p className="text-2xl text-slate-500">{ourTeamContent.notFoundText || "Team member not found."}</p>
        <Button href="/our-team" size="lg" className="mt-6">
          {ourTeamContent.backLabel || "Back to Team"}
        </Button>
      </section>
    );
  }

  return (
    <section className="py-8 sm:py-12">
      <div className="w-full max-w-[1300px] mx-auto px-5">
        {/* Main card */}
        <div className="overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="grid lg:grid-cols-[380px_1fr]">
            {/* ---- Left: Photo + basics ---- */}
            <div className="relative flex flex-col items-center bg-gradient-to-b from-[#0b3b1f] to-[#0e4a27] px-8 py-12 text-white">
              {/* Decorative ring */}
              <div className="relative mb-6">
                <div className="absolute -inset-2 rounded-full border-4 border-[#c08a2e]/40" />
                <div className="relative h-52 w-52 overflow-hidden rounded-full border-4 border-[#c08a2e] shadow-xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                    sizes="208px"
                  />
                </div>
              </div>

              {/* Name & role */}
              <h1 className="text-center font-(family-name:--font-heading) text-3xl font-extrabold leading-tight text-white">
                {member.name}
              </h1>
              <span className="mt-2 rounded-full bg-[#c08a2e]/20 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#c08a2e]">
                {member.role}
              </span>

              {/* Divider */}
              <span className="my-6 block h-0.5 w-14 bg-[#c08a2e]/50" />

              {/* Stats */}
              <div className="flex w-full flex-col gap-4">
                <div className="group flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 transition hover:bg-white/15">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c08a2e]/20 text-[#c08a2e] transition-colors duration-200 group-hover:bg-[#c08a2e] group-hover:text-[#0b3b1f]">
                    <FiBriefcase className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/60">{ourTeamContent.experienceLabel || "Experience"}</p>
                    <p className="font-semibold">{member.experience}</p>
                  </div>
                </div>
                <div className="group flex items-start gap-3 rounded-xl bg-white/10 px-4 py-3 transition hover:bg-white/15">
                  <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#c08a2e]/20 text-[#c08a2e] transition-colors duration-200 group-hover:bg-[#c08a2e] group-hover:text-[#0b3b1f]">
                    <FiBook className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/60">{ourTeamContent.educationLabel || "Education"}</p>
                    <p className="text-sm font-semibold leading-5">{member.education}</p>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="mt-8 flex gap-3">
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:bg-[#c08a2e] hover:text-white hover:scale-110 shadow-xs"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* ---- Right: Details ---- */}
            <div className="px-8 py-12 sm:px-12">
              {/* Quote */}
              <div className="relative mb-10 rounded-2xl bg-[#e6efd5]/50 px-7 py-6">
                <FaQuoteLeft className="absolute -top-3 left-6 h-8 w-8 text-[#c08a2e]/40" />
                <p className="text-lg font-medium italic leading-7 text-[#0b3b1f]">
                  &ldquo;{member.quote}&rdquo;
                </p>
              </div>

              {/* About */}
              <div className="mb-10">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-0.5 w-8 bg-[#c08a2e]" />
                  <h2 className="font-(family-name:--font-body) text-xs font-semibold uppercase tracking-widest text-[#c08a2e]">
                    {ourTeamContent.aboutLabel || "About"}
                  </h2>
                </div>
                <p className="text-base leading-8 text-slate-600">{member.about}</p>
              </div>

              {/* Expertise */}
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-0.5 w-8 bg-[#c08a2e]" />
                  <h2 className="font-(family-name:--font-body) text-xs font-semibold uppercase tracking-widest text-[#c08a2e]">
                    {ourTeamContent.expertiseLabel || "Areas of Expertise"}
                  </h2>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {member.expertise.map((item) => (
                    <li
                      key={item}
                      className="group flex items-center gap-3 rounded-xl border border-[#e6efd5] bg-[#f8f7f1]/60 px-4 py-3 text-sm font-medium text-[#0b3b1f] shadow-xs transition-all duration-200 hover:border-[#0b3b1f]/20 hover:bg-[#e6efd5]/40"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2f7a2b]/10 text-[#2f7a2b] transition-colors group-hover:bg-[#2f7a2b] group-hover:text-white">
                        <FiCheckCircle className="h-4 w-4" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
