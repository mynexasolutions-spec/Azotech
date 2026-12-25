"use client";

import React, { useState } from "react";
import { User, Mail, Phone, MessageSquare, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/data/company";

export function BannerRfqForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const mailtoSubject = encodeURIComponent(
      `Quick RFQ from ${name || "Industrial Buyer"} - Azotech Alloys`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nMobile: ${mobile}\n\nRequirement:\n${message}`
    );

    return (
      <div className="rounded-2xl bg-white/95 p-6 text-center space-y-3 shadow-lg">
        <div className="mx-auto h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center">
          <CheckCircle2 className="h-5 w-5 text-emerald-700" />
        </div>
        <h3 className="text-base font-extrabold text-[#0F2B4D]">
          Requirement Ready for Dispatch
        </h3>
        <p className="text-xs text-[#475569]">
          Thank you, <span className="font-bold text-[#0F2B4D]">{name}</span>. Click below to send
          your details directly to {COMPANY.contact.primaryEmail}.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={`mailto:${COMPANY.contact.primaryEmail}?cc=${COMPANY.contact.secondaryEmail}&subject=${mailtoSubject}&body=${mailtoBody}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Send via Email</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-4 py-2 rounded-full text-xs font-semibold text-[#0F2B4D] border border-[#CBD5E1] hover:bg-[#F4F7FB]"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
      {/* Left 3 Compact Inputs */}
      <div className="sm:col-span-5 flex flex-col justify-between gap-2.5">
        <div className="relative">
          <User className="h-4 w-4 text-[#C8922B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            aria-label="Your Name"
            className="w-full rounded-xl bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#0F2B4D] placeholder:text-[#64748B] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#E5B44B]"
          />
        </div>
        <div className="relative">
          <Mail className="h-4 w-4 text-[#C8922B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your Email"
            aria-label="Your Email"
            className="w-full rounded-xl bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#0F2B4D] placeholder:text-[#64748B] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#E5B44B]"
          />
        </div>
        <div className="relative">
          <Phone className="h-4 w-4 text-[#C8922B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Your Mobile"
            aria-label="Your Mobile"
            className="w-full rounded-xl bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#0F2B4D] placeholder:text-[#64748B] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#E5B44B]"
          />
        </div>
      </div>

      {/* Right Textarea + Gold Pill Submit Button */}
      <div className="sm:col-span-7 flex flex-col justify-between gap-2.5">
        <div className="relative flex-1">
          <MessageSquare className="h-4 w-4 text-[#C8922B] absolute left-3.5 top-3" />
          <textarea
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your Requirement / Message"
            aria-label="Your Requirement or Message"
            className="w-full h-full min-h-[92px] rounded-xl bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#0F2B4D] placeholder:text-[#64748B] shadow-xs resize-none focus:outline-none focus:ring-2 focus:ring-[#E5B44B]"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full py-3 px-6 text-sm font-extrabold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-[0_6px_20px_rgba(225,173,59,0.35)] hover:brightness-105 transition-all cursor-pointer"
        >
          Send Your Requirement
        </button>
      </div>
    </form>
  );
}
