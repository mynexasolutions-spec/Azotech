"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, Mail, Phone, FileText, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/company";
import { PRODUCTS } from "@/data/products";

interface QuickRfqFormProps {
  defaultProduct?: string;
  compact?: boolean;
  extended?: boolean;
}

const QUICK_ALLOYS = [
  "Inconel 600/601/602CA/625/718",
  "SS 304 / 316L / 310S",
  "Duplex 2205 / 2507",
  "Hastelloy C276 / Monel",
  "Titanium / SMO 254",
  "ASTM A193 B7 / A105 / Carbon Steel",
];

export function QuickRfqForm({
  defaultProduct = "",
  compact = false,
  extended = false,
}: QuickRfqFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [productCategory, setProductCategory] = useState(defaultProduct || "");
  const [material, setMaterial] = useState("");
  const [timeline, setTimeline] = useState("Standard Project Supply");
  const [certification, setCertification] = useState("EN 10204 3.1 MTC");
  const [requirement, setRequirement] = useState(
    defaultProduct ? `Inquiry regarding: ${defaultProduct}\nSpecifications / Grades / Sizes: ` : ""
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const mailtoSubject = encodeURIComponent(
      `RFQ from ${name || "Industrial Buyer"}${company ? ` (${company})` : ""} - Azotech Alloys`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nMobile: ${phone}${
        location ? `\nDestination / City: ${location}` : ""
      }${productCategory ? `\nProduct Line: ${productCategory}` : ""}\nMaterial / Grade: ${material}${
        extended ? `\nDelivery Timeline: ${timeline}\nCertification: ${certification}` : ""
      }\n\nRequirement:\n${requirement}`
    );

    return (
      <div className="rounded-3xl bg-white border border-[#DBE3EE] p-8 sm:p-10 shadow-sm text-center space-y-5">
        <div className="mx-auto h-14 w-14 rounded-full bg-[#EEF6EE] border border-emerald-200 flex items-center justify-center">
          <CheckCircle2 className="h-7 w-7 text-emerald-700" />
        </div>
        <h3 className="text-2xl font-extrabold text-[#0F2B4D]">Enquiry Summary Prepared</h3>
        <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
          Thank you, <span className="font-bold text-[#0F2B4D]">{name}</span>. Your technical
          specification is formatted for our sales &amp; metallurgy desk. Click below to send it
          directly via email or call us for urgent dispatch.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={`mailto:${COMPANY.contact.primaryEmail}?cc=${COMPANY.contact.secondaryEmail}&subject=${mailtoSubject}&body=${mailtoBody}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-md"
          >
            <Mail className="h-4 w-4" />
            <span>Open Email to {COMPANY.contact.primaryEmail}</span>
          </a>
          <a
            href={COMPANY.contact.phoneHref}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-[#0F2B4D] bg-[#F2F6FB] border border-[#DBE3EE] hover:bg-[#E7EEF7]"
          >
            <Phone className="h-4 w-4 text-[#C8922B]" />
            <span>{COMPANY.contact.phone}</span>
          </a>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs font-semibold text-[#64748B] hover:text-[#0F2B4D] underline underline-offset-4 cursor-pointer"
        >
          Submit another specification
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-[#DBE3EE] overflow-hidden shadow-[0_14px_40px_rgba(15,43,77,0.07)]"
    >
      {/* Top Form Header Strip */}
      <div className="bg-gradient-to-r from-[#F4F7FB] via-white to-[#FDF8EE] border-b border-[#DBE3EE] px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-[#FDF5E2] border border-[#F0DCAB] flex items-center justify-center shrink-0">
            <FileText className="h-5 w-5 text-[#C8922B]" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F2B4D]">
              Technical RFQ &amp; Specification Form
            </h2>
            <p className="text-xs text-[#64748B]">
              Direct response from Azotech India Pvt. Ltd. Engineering &amp; Export Sales
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DBE3EE] text-xs font-bold text-[#0F2B4D]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#C8922B]" />
          <span>100% Confidential</span>
        </span>
      </div>

      <div className="p-6 sm:p-8 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2B4D] mb-1.5">
              Your Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rajesh Sharma"
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFD] px-4 py-3 text-sm text-[#0F2B4D] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#0F2B4D] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2B4D] mb-1.5">
              Company / EPC Name
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Organization name"
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFD] px-4 py-3 text-sm text-[#0F2B4D] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#0F2B4D] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2B4D] mb-1.5">
              Work Email *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="procurement@company.com"
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFD] px-4 py-3 text-sm text-[#0F2B4D] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#0F2B4D] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2B4D] mb-1.5">
              Mobile / WhatsApp *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFD] px-4 py-3 text-sm text-[#0F2B4D] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#0F2B4D] focus:outline-none"
            />
          </div>
        </div>

        {extended && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2B4D] mb-1.5">
                Primary Product Line
              </label>
              <select
                value={productCategory}
                onChange={(e) => setProductCategory(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFD] px-4 py-3 text-sm text-[#0F2B4D] focus:bg-white focus:border-[#0F2B4D] focus:outline-none"
              >
                <option value="">Select Product Line (or Multiple)</option>
                {PRODUCTS.map((p) => (
                  <option key={p.slug} value={p.name}>
                    {p.name}
                  </option>
                ))}
                <option value="Process Equipment & Custom Fabrication">
                  Process Equipment &amp; Custom Fabrication
                </option>
                <option value="Multi-Item Project BOM">Multi-Item Project BOM</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2B4D] mb-1.5">
                City / Delivery Country
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Mumbai / Jamnagar / Saudi Arabia / UAE"
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFD] px-4 py-3 text-sm text-[#0F2B4D] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#0F2B4D] focus:outline-none"
              />
            </div>
          </div>
        )}

        {!compact && (
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2B4D]">
              Material Grade / Standard
            </label>
            <input
              type="text"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              placeholder="e.g. Inconel 625, SS 316L, ASTM A193 B7, ASME B16.5 Class 300"
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFD] px-4 py-3 text-sm text-[#0F2B4D] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#0F2B4D] focus:outline-none"
            />
            {extended && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_ALLOYS.map((grade) => (
                  <button
                    key={grade}
                    type="button"
                    onClick={() =>
                      setMaterial((prev) =>
                        prev ? (prev.includes(grade) ? prev : `${prev}, ${grade}`) : grade
                      )
                    }
                    className="px-2.5 py-1 rounded-full bg-[#F4F7FB] border border-[#DBE3EE] text-xs font-semibold text-[#0F2B4D] hover:border-[#C8922B] hover:bg-[#FDF8EC] transition-colors cursor-pointer"
                  >
                    + {grade}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {extended && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2B4D] mb-1.5">
                Delivery Requirement
              </label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFD] px-4 py-3 text-sm text-[#0F2B4D] focus:bg-white focus:border-[#0F2B4D] focus:outline-none"
              >
                <option value="Urgent / Plant Shutdown">Urgent / Plant Shutdown</option>
                <option value="Ex-Stock Immediate Dispatch">Ex-Stock Immediate Dispatch</option>
                <option value="Standard Project Supply">Standard Project Supply</option>
                <option value="Custom Drawing Fabrication">Custom Drawing Fabrication</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2B4D] mb-1.5">
                Inspection &amp; Certification
              </label>
              <select
                value={certification}
                onChange={(e) => setCertification(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFD] px-4 py-3 text-sm text-[#0F2B4D] focus:bg-white focus:border-[#0F2B4D] focus:outline-none"
              >
                <option value="EN 10204 3.1 MTC">EN 10204 3.1 MTC + PMI</option>
                <option value="EN 10204 3.2 MTC">EN 10204 3.2 MTC</option>
                <option value="Third-Party Inspection (TPI)">Third-Party Inspection (TPI - BV/TUV/SGS)</option>
                <option value="ASME / NACE MR0175 Compliance">ASME / NACE MR0175 Compliance</option>
              </select>
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2B4D] mb-1.5">
            Your Requirement / BOM / Drawing Notes *
          </label>
          <textarea
            required
            rows={extended ? 5 : compact ? 3 : 4}
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            placeholder="Share product name, grade, size/schedule, pressure class (150#–2500#), quantity, coating, or drawing reference..."
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFD] px-4 py-3 text-sm text-[#0F2B4D] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#0F2B4D] focus:outline-none"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#EEF2F7]">
          <span className="text-xs text-[#64748B]">
            Direct desk: <strong className="text-[#0F2B4D]">{COMPANY.contact.primaryEmail}</strong>{" "}
            • <strong className="text-[#0F2B4D]">{COMPANY.contact.phone}</strong>
          </span>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-extrabold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-[0_6px_18px_rgba(200,146,43,0.32)] hover:brightness-105 transition-all cursor-pointer"
          >
            <Send className="h-4 w-4" />
            <span>Send Your Requirement</span>
          </button>
        </div>
      </div>
    </form>
  );
}
