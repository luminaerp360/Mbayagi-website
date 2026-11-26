import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
  Eye,
  FileText,
  Calendar,
  MapPin,
  Users,
} from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface BookingSectionProps {
  prefilledCategory?: string;
  prefilledNote?: string;
}

const BOOKING_TYPES = [
  'Corporate Event / Conference',
  'Wedding & Reception Hosting',
  'End Year Party / Gala Dinner',
  'Team Building Facilitation',
  'TV / Film Casting Inquiry',
  'Commercial & Brand Campaign',
];

export const BookingSection: React.FC<BookingSectionProps> = ({
  prefilledCategory,
  prefilledNote,
}) => {
  const [bookingType, setBookingType] = useState(BOOKING_TYPES[0]);
  const [clientName, setClientName] = useState('');
  const [organization, setOrganization] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('Nairobi / Eldoret, Kenya');
  const [guestCount, setGuestCount] = useState('150 – 300 Guests');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [submittedPreview, setSubmittedPreview] = useState(false);

  useEffect(() => {
    if (prefilledCategory) {
      setBookingType(prefilledCategory);
    }
    if (prefilledNote) {
      setNotes(prefilledNote);
    }
  }, [prefilledCategory, prefilledNote]);

  const formattedBrief = [
    `Hello Mbayagi Kevin,`,
    ``,
    `I would like to inquire about booking you for an upcoming engagement:`,
    `• Engagement Type: ${bookingType}`,
    `• Contact Name: ${clientName || 'To be confirmed'}`,
    organization ? `• Organization / Production: ${organization}` : null,
    clientContact ? `• Reply Contact: ${clientContact}` : null,
    `• Proposed Date: ${eventDate || 'Flexible / TBD'}`,
    `• Location / Venue: ${eventLocation || 'Kenya'}`,
    `• Audience / Scale: ${guestCount}`,
    notes ? `• Event / Role Brief: ${notes}` : null,
    ``,
    `Looking forward to discussing availability and rates.`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://wa.me/${PROFILE_INFO.whatsappNumber}?text=${encodeURIComponent(
    formattedBrief
  )}`;

  const mailtoUrl = `mailto:${PROFILE_INFO.email}?subject=${encodeURIComponent(
    `Booking Inquiry: ${bookingType} — ${clientName || organization || 'New Client'}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const handleCopyBrief = () => {
    navigator.clipboard?.writeText(formattedBrief);
    setCopied(true);
    setSubmittedPreview(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="py-14 md:py-20 bg-[#FCFBF7] text-[#141413]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Colored Banner Header */}
        <div className="rounded-3xl bg-gradient-to-br from-[#6B1520] via-[#4E1018] to-[#231115] text-white p-8 md:p-12 mb-12 border border-[#84222E]/40 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#F2C478] tracking-wide mb-3">
                <span>Direct Booking & Representation</span>
                <span aria-hidden="true">·</span>
                <span>Response Within 24 Hours</span>
                <span aria-hidden="true">·</span>
                <span>Kenya & Across Africa</span>
              </div>
              <h1 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4">
                Let’s Create Memories, Shall We?
              </h1>
              <p className="text-base text-[#F3E9E2]/90 leading-relaxed max-w-2xl">
                Whether you are planning a high-level corporate summit, an unforgettable wedding
                reception, a team-building retreat, or casting for television, film, and commercial
                campaigns, configure your brief below for direct engagement.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
                <span className="text-xs text-[#F2C478] block mb-1">Direct Availability Line</span>
                <span className="font-mono text-lg font-semibold text-white tabular-nums">
                  {PROFILE_INFO.phoneDisplay}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
                <span className="text-xs text-[#F2C478] block mb-1">Official Booking Desk</span>
                <span className="font-mono text-sm font-medium text-white break-all">
                  {PROFILE_INFO.email}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Step Booking Process Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-2xl bg-[#F7F3EA] border border-[#E5DEC9]">
            <span className="font-mono text-xs font-semibold text-[#7A1C24] block mb-2">
              01. CONFIGURE BRIEF
            </span>
            <h3 className="font-serif text-lg font-semibold text-[#141413] mb-1">
              Share Event or Casting Details
            </h3>
            <p className="text-xs text-[#57524A] leading-relaxed">
              Select your engagement category, date, venue, and audience scale so we can tailor a
              precise package.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F3EA] border border-[#E5DEC9]">
            <span className="font-mono text-xs font-semibold text-[#B87D24] block mb-2">
              02. ALIGNMENT & CONSULTATION
            </span>
            <h3 className="font-serif text-lg font-semibold text-[#141413] mb-1">
              Program Flow & Script Briefing
            </h3>
            <p className="text-xs text-[#57524A] leading-relaxed">
              We align on run-of-show timing, protocol, dress code, or character breakdowns ahead of
              your date.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F3EA] border border-[#E5DEC9]">
            <span className="font-mono text-xs font-semibold text-[#1B4D3E] block mb-2">
              03. UNFORGETTABLE EXECUTION
            </span>
            <h3 className="font-serif text-lg font-semibold text-[#141413] mb-1">
              Class, Energy & Style on Stage
            </h3>
            <p className="text-xs text-[#57524A] leading-relaxed">
              Seamless collaboration with your planning team, technical crew, and guests from start
              to finish.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Card, Press Kits & Portrait */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E5DEC9] rounded-2xl overflow-hidden shadow-xs">
              <div className="aspect-[16/10] relative overflow-hidden bg-[#181615]">
                <ResilientImage
                  src="/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51_b46679da.jpeg"
                  alt="Mbayagi Kevin — Professional Emcee and Actor"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <p className="text-xs text-[#F2C478] font-medium mb-1">
                    {PROFILE_INFO.tagline}
                  </p>
                  <p className="font-serif text-xl font-semibold text-white">
                    {PROFILE_INFO.name}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="space-y-3 text-sm">
                  <a
                    href={`tel:${PROFILE_INFO.phoneRaw}`}
                    className="flex items-center justify-between py-3 px-4 rounded-xl bg-[#FCFBF7] border border-[#E5DEC9] hover:border-[#7A1C24] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#7A1C24]" />
                      <div>
                        <span className="text-xs text-[#6E6A63] block">Direct Phone & WhatsApp</span>
                        <span className="font-mono tabular-nums font-semibold text-[#141413]">
                          {PROFILE_INFO.phoneDisplay}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#8C867B] group-hover:text-[#7A1C24] transition-colors" />
                  </a>

                  <a
                    href={`mailto:${PROFILE_INFO.email}`}
                    className="flex items-center justify-between py-3 px-4 rounded-xl bg-[#FCFBF7] border border-[#E5DEC9] hover:border-[#7A1C24] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#7A1C24]" />
                      <div>
                        <span className="text-xs text-[#6E6A63] block">Official Booking Email</span>
                        <span className="font-mono text-xs md:text-sm font-medium text-[#141413]">
                          {PROFILE_INFO.email}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#8C867B] group-hover:text-[#7A1C24] transition-colors" />
                  </a>
                </div>

                {/* Social Handle */}
                <div className="pt-4 border-t border-[#ECE7D9] flex items-center justify-between text-xs text-[#6E6A63]">
                  <span>Social Channels (FB · IG · X · TikTok · LinkedIn)</span>
                  <span className="font-mono text-[#7A1C24] font-semibold">
                    {PROFILE_INFO.socialHandle}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Booking & Casting Brief Builder */}
          <div className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-2xl p-6 md:p-8 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-6 mb-6 border-b border-[#ECE7D9]">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#141413]">
                  Event & Casting Inquiry Configurator
                </h2>
                <p className="text-xs text-[#6E6A63] mt-0.5">
                  Select your event category and details to generate an instant booking brief.
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-[#7A1C24] tabular-nums">
                Direct Dispatch
              </span>
            </div>

            {/* Engagement Type Selector (Interactive Buttons) */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-[#3B3833] mb-2.5">
                Select Engagement Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {BOOKING_TYPES.map((type) => {
                  const active = bookingType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setBookingType(type)}
                      className={`py-2.5 px-3 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer truncate ${
                        active
                          ? 'bg-[#7A1C24] text-white border border-[#7A1C24] shadow-xs'
                          : 'bg-[#FCFBF7] text-[#45423D] border border-[#E5DEC9] hover:border-[#C7B99B] hover:text-[#141413]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Form Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-semibold text-[#3B3833] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Sarah Wanjiku"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCFBF7] border border-[#DED7C4] text-sm text-[#141413] placeholder-[#8C867B] focus:outline-none focus:border-[#7A1C24]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-org"
                  className="block text-xs font-semibold text-[#3B3833] mb-1.5"
                >
                  Organization / Couple / Production House
                </label>
                <input
                  id="booking-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="e.g. EcoBank Kenya / Showmax Casting"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCFBF7] border border-[#DED7C4] text-sm text-[#141413] placeholder-[#8C867B] focus:outline-none focus:border-[#7A1C24]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-semibold text-[#3B3833] mb-1.5"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#7A1C24]" />
                    <span>Event / Shoot Date</span>
                  </span>
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCFBF7] border border-[#DED7C4] text-sm text-[#141413] font-mono tabular-nums focus:outline-none focus:border-[#7A1C24]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-location"
                  className="block text-xs font-semibold text-[#3B3833] mb-1.5"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#7A1C24]" />
                    <span>City / Venue</span>
                  </span>
                </label>
                <input
                  id="booking-location"
                  type="text"
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  placeholder="e.g. Eka Hotel, Eldoret"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCFBF7] border border-[#DED7C4] text-sm text-[#141413] placeholder-[#8C867B] focus:outline-none focus:border-[#7A1C24]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-scale"
                  className="block text-xs font-semibold text-[#3B3833] mb-1.5"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#7A1C24]" />
                    <span>Expected Scale</span>
                  </span>
                </label>
                <select
                  id="booking-scale"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCFBF7] border border-[#DED7C4] text-sm text-[#141413] focus:outline-none focus:border-[#7A1C24]"
                >
                  <option value="Intimate (Under 100 Guests)">Intimate (Under 100 Guests)</option>
                  <option value="150 – 300 Guests">150 – 300 Guests</option>
                  <option value="300 – 800 Guests">300 – 800 Guests</option>
                  <option value="800+ Arena / Summit">800+ Arena / Summit</option>
                  <option value="Screen / Commercial Production">Screen / Commercial Production</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label
                htmlFor="booking-contact"
                className="block text-xs font-semibold text-[#3B3833] mb-1.5"
              >
                Your Phone Number or Email Address
              </label>
              <input
                id="booking-contact"
                type="text"
                value={clientContact}
                onChange={(e) => setClientContact(e.target.value)}
                placeholder="e.g. +254 712 345 678 or sarah@company.co.ke"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCFBF7] border border-[#DED7C4] text-sm text-[#141413] placeholder-[#8C867B] focus:outline-none focus:border-[#7A1C24]"
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="booking-notes"
                className="block text-xs font-semibold text-[#3B3833] mb-1.5"
              >
                Program Flow, Theme, or Role Brief
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share key program segments, dress code, or character notes..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCFBF7] border border-[#DED7C4] text-sm text-[#141413] placeholder-[#8C867B] focus:outline-none focus:border-[#7A1C24]"
              />
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSubmittedPreview(true)}
                className="px-5 py-3 rounded-lg bg-[#7A1C24] hover:bg-[#5E141B] text-white text-xs font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-xs"
              >
                <span>Send Inquiry via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={mailtoUrl}
                onClick={() => setSubmittedPreview(true)}
                className="px-5 py-3 rounded-lg bg-[#1B4D3E] hover:bg-[#143B30] text-white text-xs font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-xs"
              >
                <Mail className="w-4 h-4 text-[#F2C478]" />
                <span>Send via Email Client</span>
              </a>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="px-4 py-3 rounded-lg bg-[#F7F3EA] hover:bg-[#EDE6D6] border border-[#DED7C4] text-[#141413] text-xs font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#1B4D3E]" />
                    <span>Brief Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#7A1C24]" />
                    <span>Copy Formatted Brief</span>
                  </>
                )}
              </button>
            </div>

            {submittedPreview && (
              <div className="mt-5 p-4 rounded-xl bg-[#FCFBF7] border border-[#E5DEC9]">
                <div className="flex items-center justify-between text-xs font-semibold text-[#7A1C24] mb-2">
                  <span>Ready-to-Send Brief Preview</span>
                  <span className="font-mono">{PROFILE_INFO.phoneDisplay}</span>
                </div>
                <pre className="text-xs text-[#45423D] font-mono whitespace-pre-wrap leading-relaxed">
                  {formattedBrief}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
