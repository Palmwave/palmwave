"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { waLink } from "@/lib/config";

const field =
  "w-full rounded-xl border border-deep/15 bg-white px-4 py-3 text-sm text-deep outline-none placeholder:text-graphite/40 focus:border-palm";

export default function RosterForm() {
  const [f, setF] = useState({
    name: "",
    email: "",
    role: "Developer",
    skills: "",
    link: "",
    availability: "Part-time",
    about: "",
  });
  const set =
    (k: keyof typeof f) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) =>
      setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Palmwave Talent Roster Application\nName: ${f.name}\nEmail: ${f.email}\nRole: ${f.role}\nSkills: ${f.skills}\nPortfolio: ${f.link}\nAvailability: ${f.availability}\nAbout: ${f.about}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={submit}
      className="grid gap-4 rounded-2xl border border-deep/10 bg-mist p-6 sm:grid-cols-2 sm:p-8"
    >
      <input
        required
        placeholder="Full name"
        value={f.name}
        onChange={set("name")}
        className={field}
      />
      <input
        required
        type="email"
        placeholder="Email"
        value={f.email}
        onChange={set("email")}
        className={field}
      />
      <select value={f.role} onChange={set("role")} className={field}>
        <option>Developer</option>
        <option>Marketer / Social Strategy</option>
        <option>Brand & UI Designer</option>
        <option>Connector / Partner</option>
      </select>
      <select
        value={f.availability}
        onChange={set("availability")}
        className={field}
      >
        <option>Part-time</option>
        <option>Full-time</option>
        <option>Project-based</option>
      </select>
      <input
        placeholder="Key skills (e.g. Next.js, n8n, Brand Strategy, Reels)"
        value={f.skills}
        onChange={set("skills")}
        className={`${field} sm:col-span-2`}
      />
      <input
        placeholder="Portfolio / LinkedIn / GitHub URL"
        value={f.link}
        onChange={set("link")}
        className={`${field} sm:col-span-2`}
      />
      <textarea
        rows={4}
        placeholder="Tell me about you and what you'd like to build"
        value={f.about}
        onChange={set("about")}
        className={`${field} sm:col-span-2`}
      />
      <button className="inline-flex items-center justify-center gap-2 rounded-full bg-deep px-7 py-3.5 font-display text-sm font-medium text-white transition hover:bg-deep/90 sm:col-span-2 sm:justify-self-start">
        <Send className="h-4 w-4 text-palm" /> Apply via WhatsApp
      </button>
    </form>
  );
}
