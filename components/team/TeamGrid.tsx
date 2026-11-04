"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import SectionTitle from "@/components/common/SectionTitle";
import { teamMembers, ourTeamContent } from "@/data/data";
import { Button } from "@/components/ui";

const socials = [
  { label: "Facebook", href: "https://www.facebook.com", icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com", icon: FaInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: FaLinkedinIn },
];

function TeamCard({ member }: { member: (typeof teamMembers)[0] }) {
  return (
    <div className="translate-y-[22px] opacity-0 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:opacity-100 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none [&.is-revealed]:opacity-100 [&.is-revealed]:translate-y-0 group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl active:scale-[0.98] active:duration-150">
      {/* Photo */}
      <div className="relative shrink-0 overflow-hidden" style={{ height: 300 }}>
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b3b1f]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Social icons slide up on hover */}
        <div className="absolute bottom-0 left-0 right-0 flex translate-y-full items-center justify-center gap-3 pb-5 transition-transform duration-500 group-hover:translate-y-0">
          {socials.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0b3b1f] shadow transition-all duration-300 hover:bg-[#c08a2e] hover:text-white hover:scale-110"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-6">
        {/* Gold bar accent */}
        <span className="mb-3 block h-0.5 w-10 bg-[#c08a2e] transition-all duration-300 group-hover:w-16" />
        <Link href={`/our-team/${member.slug}`}>
          <h3 className="text-xl font-bold text-[#0b3b1f] transition-colors duration-200 hover:text-[#2f7a2b]">{member.name}</h3>
        </Link>
        <p className="mt-0.5 font-(family-name:--font-body) text-xs font-semibold uppercase tracking-widest text-[#c08a2e]">
          {member.role}
        </p>
        <p className="mt-3 text-sm leading-6 text-slate-500">{member.bio}</p>

        {/* View Profile Button */}
        <div className="mt-auto pt-5">
          <Button href={`/our-team/${member.slug}`} size="sm">
            {ourTeamContent.viewLabel || "View Profile"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function TeamGrid() {
  return (
    <section className="py-8 sm:py-12">
      <div className="w-full max-w-[1300px] mx-auto px-5">
        {/* Section heading */}
        <div className="mb-14">
          <SectionTitle
            eyebrow={ourTeamContent.eyebrow}
            title={ourTeamContent.title}
            accent={ourTeamContent.accent}
            text={ourTeamContent.text}
          />
        </div>

        {/* Cards grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((m) => (
            <TeamCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
