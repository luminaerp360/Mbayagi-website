export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  event: string;
  category: 'corporate' | 'weddings' | 'stage';
  categoryLabel: string;
  location: string;
  year: string;
  caption: string;
  wardrobeNote: string;
  bentoSpan: string;
  aspectClass: string;
}

export interface WhyChoosePillar {
  index: string;
  title: string;
  description: string;
}

export interface ServiceArea {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  subItems: string[];
  featuredPhoto: string;
}

export interface ScreenCredit {
  title: string;
  platformOrBrand: string;
  type: 'TV & Film' | 'Commercial';
  genreOrCampaign: string;
  highlight: string;
}

export interface RoadmapGoal {
  index: string;
  title: string;
  detail: string;
}

export const PROFILE_INFO = {
  name: 'Mbayagi Kevin',
  brandTitle: 'MBAYAGI KEVIN',
  tagline: 'The MC With Class, Energy and Style',
  roles: 'Professional Emcee · Screen & Commercial Actor',
  experienceYears: '9+',
  baseLocation: 'Kenya · Available Continentally',
  email: 'mbayagikevin08@gmail.com',
  phoneDisplay: '+254 703 177 333',
  phoneRaw: '+254703177333',
  whatsappNumber: '254703177333',
  socialHandle: '@mbayagi',
  emceePdfUrl: '/assets/aistudio/Emcee_Profile_dbc3767a.pdf',
  actorPdfUrl: '/assets/aistudio/Actor_s_Profile__1__fdad9231.pdf',
  emceeBio:
    'Mbayagi Kevin is a professional emcee with over nine years of experience hosting weddings, corporate functions, and special events across Kenya. Known for his charisma, adaptability, and commanding presence, Mbayagi brings unmatched energy, class, and style to every stage he steps on. His unique ability to connect with diverse audiences and keep events flowing seamlessly has made him a trusted host for both intimate gatherings and high-profile functions. With every microphone he holds, Mbayagi is committed to creating unforgettable moments.',
  vision:
    'To set the standard for exceptional event hosting by transforming ordinary moments into unforgettable experiences filled with energy, class, and style.',
  mission:
    'To deliver structured, professional, and high-impact event hosting that supports client objectives and ensures every moment lands with clarity and purpose.',
  actorBio:
    'Kevin Mbayagi is a Kenya-based actor with over nine years of experience across television and film. He is known for his emotionally grounded performances, strong screen presence, and ability to portray layered, psychologically complex characters. He brings authenticity, emotional depth, and versatility to roles across crime, drama, and long-form television, with a particular strength in portraying morally complex and character-driven stories.',
  education: {
    institution: 'Moi University',
    period: '2018 – 2022',
    focus: 'Communications, Public Speaking & Performing Arts Foundation',
  },
};

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    index: '01',
    title: 'Energy That Inspires',
    description:
      'I bring the perfect balance of enthusiasm and professionalism to keep your audience engaged from start to finish.',
  },
  {
    index: '02',
    title: 'Seamless Event Flow',
    description:
      'I guide every segment with precision, ensuring your event runs smoothly and on time.',
  },
  {
    index: '03',
    title: 'Audience Connection',
    description:
      'I read the room, spark interaction, and create memorable moments that leave guests talking long after the event.',
  },
  {
    index: '04',
    title: 'Brand Ambassador',
    description:
      'Your event is your story—I deliver it with clarity, style, and impact, representing your brand with integrity.',
  },
  {
    index: '05',
    title: 'Problem-Solver On Stage',
    description:
      'Unforeseen changes? I adapt instantly, keeping the vibe positive and the program on track.',
  },
  {
    index: '06',
    title: 'Collaborative Partner',
    description:
      'I work closely with your team, technical crew, and performers behind the scenes to make every detail flawless.',
  },
  {
    index: '07',
    title: 'Memorable Experiences',
    description:
      'My goal is simple—every event I host is unforgettable, meaningful, and filled with energy, class, and style.',
  },
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    index: '01',
    title: 'Corporate Events',
    subtitle: 'Executive Precision · Brand Alignment · Keynote Flow',
    description:
      'Structured, articulate hosting tailored to executive audiences, protocol-sensitive forums, and high-impact brand milestones.',
    subItems: [
      'Executive Breakfasts',
      'Gala & Networking Dinners',
      'Brand & Product Launches',
      'Conferences & Seminars',
    ],
    featuredPhoto: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.53__3__85da437c.jpeg',
  },
  {
    index: '02',
    title: 'Weddings & Celebrations',
    subtitle: 'Bespoke Elegance · Cultural Joy · Timeless Memories',
    description:
      'From grand red-carpet bridal entrances to joyful garden receptions and traditional ceremonies, orchestrating every transition with warmth and class.',
    subItems: [
      'Garden & Luxury Receptions',
      'Traditional Weddings & Ceremonies',
      'Bridal Party Choreography & Entrances',
      'Evening After-Party Hosting',
    ],
    featuredPhoto: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.54_aba96f86.jpeg',
  },
  {
    index: '03',
    title: 'End Year Parties & Galas',
    subtitle: 'High-Energy Celebration · Awards · Crowd Command',
    description:
      'Transforming annual corporate wrap-ups and championship galas into electric celebrations where teams feel recognized and energized.',
    subItems: [
      'Corporate End-of-Year Galas',
      'Staff Recognition & Awards Nights',
      'Concert & Championship Arenas',
      'VIP Client Appreciation Nights',
    ],
    featuredPhoto: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.55_f870a2a2.jpeg',
  },
  {
    index: '04',
    title: 'Team Building & Retreats',
    subtitle: 'Synergy · Leadership · Interactive Facilitation',
    description:
      'Dynamic outdoor and indoor facilitation designed to break silos, strengthen team communication, and leave lasting organizational morale.',
    subItems: [
      'Corporate Synergy Challenges',
      'Leadership & Communication Drills',
      'High-Energy Icebreakers',
      'Post-Retreat Debrief Moderation',
    ],
    featuredPhoto: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.53__2__989b7b52.jpeg',
  },
];

export const TRUSTED_CLIENTS: { name: string; sector: string }[] = [
  { name: 'Central Bank of Kenya', sector: 'Public Sector & Finance' },
  { name: "St Luke's Hospital", sector: 'Healthcare & Medical' },
  { name: 'Carrefour', sector: 'Retail & Consumer' },
  { name: 'EcoBank', sector: 'Pan-African Banking' },
  { name: 'Boma Inn', sector: 'Luxury Hospitality' },
  { name: 'Eka Hotel', sector: 'Premier Hospitality' },
  { name: 'Rupaz Fun and Fitness', sector: 'Wellness & Championship' },
  { name: 'Eldoret Hospital', sector: 'Healthcare Excellence' },
  { name: 'Airtel Kenya', sector: 'Telecommunications' },
  { name: 'Eldoret City Innovation Week', sector: 'Technology & Civic Summit' },
];

export const SCREEN_CREDITS: ScreenCredit[] = [
  {
    title: 'Reckless',
    platformOrBrand: 'Showmax',
    type: 'TV & Film',
    genreOrCampaign: 'Drama Series · Showmax Original',
    highlight: 'Emotionally grounded character portrayal in high-stakes television drama.',
  },
  {
    title: 'Salem',
    platformOrBrand: 'Showmax',
    type: 'TV & Film',
    genreOrCampaign: 'Long-Form Drama · Showmax',
    highlight: 'Layered performance exploring moral complexity and social tension.',
  },
  {
    title: 'Single Kiasi',
    platformOrBrand: 'Showmax',
    type: 'TV & Film',
    genreOrCampaign: 'Contemporary Drama Series · Showmax',
    highlight: 'Dynamic screen presence in one of Kenya’s flagship streaming dramas.',
  },
  {
    title: 'Kina',
    platformOrBrand: 'Showmax',
    type: 'TV & Film',
    genreOrCampaign: 'Prime Drama Series · Showmax',
    highlight: 'Compelling dramatic delivery alongside acclaimed Kenyan ensemble cast.',
  },
  {
    title: 'Swap',
    platformOrBrand: 'Film & Television',
    type: 'TV & Film',
    genreOrCampaign: 'Feature / Dramatic Narrative',
    highlight: 'Versatile character transformation driven by psychological nuance.',
  },
  {
    title: 'Anda Kava',
    platformOrBrand: 'Film & Television',
    type: 'TV & Film',
    genreOrCampaign: 'Crime & Undercover Drama',
    highlight: 'Gritty, authentic performance anchored in suspense and character depth.',
  },
  {
    title: 'Safaricom Mabingwa',
    platformOrBrand: 'Safaricom PLC',
    type: 'Commercial',
    genreOrCampaign: 'National Brand Campaign',
    highlight: 'High-visibility commercial lead connecting with millions of Kenyan households.',
  },
  {
    title: 'Britam @60',
    platformOrBrand: 'Britam Holdings',
    type: 'Commercial',
    genreOrCampaign: '60th Anniversary Milestone Campaign',
    highlight: 'Authoritative, warm brand storytelling celebrating six decades of heritage.',
  },
  {
    title: 'Betika',
    platformOrBrand: 'Betika Kenya',
    type: 'Commercial',
    genreOrCampaign: 'National Commercial Spot',
    highlight: 'Charismatic, high-energy screen performance with instant audience rapport.',
  },
  {
    title: 'Jubilee Insurance',
    platformOrBrand: 'Jubilee Holdings',
    type: 'Commercial',
    genreOrCampaign: 'Regional Insurance Campaign',
    highlight: 'Trusted, relatable portrayal reinforcing confidence and family protection.',
  },
];

export const ACTOR_SKILLS: string[] = [
  'Team Leadership & Training',
  'Speaking in Public',
  'Executive & Stage Communication',
  'Time Management & High Work Ethic',
  'Stage & Production Management',
  'Psychologically Complex Character Work',
];

export const FUTURE_PLANS: RoadmapGoal[] = [
  {
    index: '01',
    title: 'Expand My Corporate MC Portfolio',
    detail: 'Partnering with leading multinationals, financial institutions, and C-suite summits.',
  },
  {
    index: '02',
    title: 'Build a Continental Presence',
    detail: 'Hosting flagship conferences, award galas, and destination weddings across Africa.',
  },
  {
    index: '03',
    title: 'Launch Signature Event Experiences',
    detail: 'Curating bespoke live formats that blend theatrical storytelling with audience immersion.',
  },
  {
    index: '04',
    title: 'Strengthen My Digital Brand',
    detail: 'Sharing behind-the-scenes stage craft, showreels, and live event insights across platforms.',
  },
  {
    index: '05',
    title: 'Collaborate With Top Event Professionals',
    detail: 'Working alongside premier event planners, technical directors, and production houses.',
  },
  {
    index: '06',
    title: 'Invest in Professional Growth',
    detail: 'Continuous mastery of executive moderation, screen acting craft, and stage direction.',
  },
  {
    index: '07',
    title: 'Mentor and Inspire Upcoming MCs',
    detail: 'Training the next generation of stage hosts in vocal command, timing, and stage ethics.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'eciw-speaker-closeup',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.53__3__85da437c.jpeg',
    title: 'Commanding the Keynote Stage',
    event: 'Eldoret City Innovation Week 2025',
    category: 'corporate',
    categoryLabel: 'Corporate & Summits',
    location: 'Eldoret, Kenya',
    year: '2025',
    caption:
      'Moderating plenary sessions and engaging policy makers, founders, and delegates with clarity and executive poise.',
    wardrobeNote: 'Textured olive tailored blazer over crisp white tee',
    bentoSpan: 'md:col-span-2 md:row-span-2',
    aspectClass: 'aspect-[4/5] md:aspect-auto md:h-full',
  },
  {
    id: 'floral-arch-black-suit',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.54_aba96f86.jpeg',
    title: 'Signature Luxury Garden Reception',
    event: 'Bespoke Garden Wedding',
    category: 'weddings',
    categoryLabel: 'Weddings & Ceremonies',
    location: 'Kenya',
    year: '2025',
    caption:
      'Hands-free headset microphone precision during a luxury floral-arch garden reception, ensuring effortless movement and audience intimacy.',
    wardrobeNote: 'Black double-breasted peak-lapel suit with classic dark eyewear',
    bentoSpan: 'md:col-span-1 md:row-span-2',
    aspectClass: 'aspect-[4/5] md:aspect-auto md:h-full',
  },
  {
    id: 'stage-pov-crowd',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51__4__2555eed8.jpeg',
    title: 'From the Emcee’s Perspective',
    event: 'Full-Capacity Convention Hall',
    category: 'stage',
    categoryLabel: 'Stage & Arena',
    location: 'Kenya',
    year: '2025',
    caption:
      'First-person view from the main stage holding the Shure wireless microphone and program cue cards before a packed auditorium.',
    wardrobeNote: 'Live production stage POV',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'bodyfuel-championship-stage',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.52_0ff76826.jpeg',
    title: 'BodyFuel Championship Main Arena',
    event: 'BodyFuel Championship',
    category: 'stage',
    categoryLabel: 'Stage & Arena',
    location: 'Kenya',
    year: '2025',
    caption:
      'Anchoring the high-adrenaline BodyFuel Championship stage beneath towering LED visuals and arena lighting.',
    wardrobeNote: 'Custom sage-green tailored two-piece ensemble',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'cream-blazer-wedding',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.53_c93c63aa.jpeg',
    title: 'Timeless Sartorial Presence',
    event: 'VIP Garden Wedding Reception',
    category: 'weddings',
    categoryLabel: 'Weddings & Ceremonies',
    location: 'Kenya',
    year: '2025',
    caption:
      'Setting the visual and tonal standard before the main reception pavilion—where sartorial elegance meets warm hospitality.',
    wardrobeNote: 'Cream double-breasted blazer paired with jet-black tailored trousers',
    bentoSpan: 'md:col-span-1 md:row-span-2',
    aspectClass: 'aspect-[4/5] md:aspect-auto md:h-full',
  },
  {
    id: 'concert-beams-stage',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.55_f870a2a2.jpeg',
    title: 'Under the Arena Spotlights',
    event: 'Evening Gala & Concert Night',
    category: 'stage',
    categoryLabel: 'Stage & Arena',
    location: 'Kenya',
    year: '2025',
    caption:
      'Commanding a full-rig concert stage with crisp vocal projection and magnetic stage presence across thousands of attendees.',
    wardrobeNote: 'Emerald-charcoal evening suit under concert beam lighting',
    bentoSpan: 'md:col-span-2 md:row-span-1',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'eciw-hoodie-presentation',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.52__1__0e694972.jpeg',
    title: 'Brand & Partner Spotlight on Stage',
    event: 'Eldoret City Innovation Week 2025',
    category: 'corporate',
    categoryLabel: 'Corporate & Summits',
    location: 'Eldoret, Kenya',
    year: '2025',
    caption:
      'Creating warm, authentic brand presentation moments that highlight event sponsors and community milestones.',
    wardrobeNote: 'Navy-blue tailored suit with crisp white dress shirt',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'red-carpet-nehru-suit',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51__3__66811a99.jpeg',
    title: 'Red Carpet Arrival & Reception Flow',
    event: 'L & W Luxury Garden Wedding',
    category: 'weddings',
    categoryLabel: 'Weddings & Ceremonies',
    location: 'Kenya',
    year: '2025',
    caption:
      'Welcoming guests along the red carpet with effortless charm, humour, and impeccable program pacing.',
    wardrobeNote: 'Charcoal mandarin-collar suit on the red carpet',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'bridal-party-procession',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51__2__49809523.jpeg',
    title: 'Choreographing the Grand Entrance',
    event: 'Garden Wedding Procession',
    category: 'weddings',
    categoryLabel: 'Weddings & Ceremonies',
    location: 'Kenya',
    year: '2025',
    caption:
      'Guiding the bride, groom, and bridal party with synchronized rhythm and infectious celebratory energy.',
    wardrobeNote: 'Stone-beige double-breasted suit with dark contrast shirt',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'crowd-dance-engagement',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.53__2__989b7b52.jpeg',
    title: 'Unmatched Crowd Chemistry',
    event: 'Outdoor Cultural & Wedding Celebration',
    category: 'weddings',
    categoryLabel: 'Weddings & Ceremonies',
    location: 'Kenya',
    year: '2025',
    caption:
      'Stepping off the podium to lead the crowd in joyful dance—turning passive spectators into active participants.',
    wardrobeNote: 'White custom African-accent shirt with tailored black trousers',
    bentoSpan: 'md:col-span-2 md:row-span-1',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'chebet-langat-stage',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.52__2__d550bae5.jpeg',
    title: 'Poise at the Main Altar Stage',
    event: "Chebet & Lang'at Wedding Reception",
    category: 'weddings',
    categoryLabel: 'Weddings & Ceremonies',
    location: 'Kenya',
    year: '2025',
    caption:
      'Delivering heartfelt tributes and seamless transitions on the white reception stage.',
    wardrobeNote: 'Slate-blue and cream bespoke two-tone African senator suit',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'kitenge-red-cultural',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.54__1__93985df3.jpeg',
    title: 'Cultural Heritage & Festival Hosting',
    event: 'Kitenge Fashion & Cultural Showcase',
    category: 'corporate',
    categoryLabel: 'Corporate & Summits',
    location: 'Eldoret, Kenya',
    year: '2025',
    caption:
      'Honouring African heritage and contemporary craft with articulate script delivery and bold sartorial flair.',
    wardrobeNote: 'Crimson ensemble with intricate Kitenge collar and cuff detailing',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'aurelia-charles-monogram',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.53__1__403c0947.jpeg',
    title: 'Aurelia & Charles Signature Reception',
    event: 'Aurelia & Charles Wedding',
    category: 'weddings',
    categoryLabel: 'Weddings & Ceremonies',
    location: 'Kenya',
    year: '2025',
    caption:
      'Standing on the custom monogrammed reception aisle prior to welcoming the bridal procession.',
    wardrobeNote: 'Charcoal structured Nehru suit with navy leather loafers',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'aisle-dance-bride',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51__1__577f5473.jpeg',
    title: 'Joyful Aisle Procession',
    event: 'Traditional & Modern Fusion Ceremony',
    category: 'weddings',
    categoryLabel: 'Weddings & Ceremonies',
    location: 'Kenya',
    year: '2025',
    caption:
      'Bringing warmth and celebration to every step down the aisle alongside the bridal party.',
    wardrobeNote: 'Espresso-brown asymmetrical short-sleeve senator suit',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'stone-suit-portrait',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.51_b46679da.jpeg',
    title: 'The Host With Class & Style',
    event: 'Outdoor Wedding Celebration',
    category: 'weddings',
    categoryLabel: 'Weddings & Ceremonies',
    location: 'Kenya',
    year: '2025',
    caption:
      'Composed, approachable, and dressed to complement the couple’s visual story.',
    wardrobeNote: 'Stone-grey double-breasted suit with white open-collar shirt',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'celebration-chorus-guests',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.46.53__4__83db6813.jpeg',
    title: 'Moments That Linger Long After',
    event: 'Garden Reception Celebration',
    category: 'weddings',
    categoryLabel: 'Weddings & Ceremonies',
    location: 'Kenya',
    year: '2025',
    caption:
      'Hands raised in celebration—capturing the unmistakable joy of a well-orchestrated event.',
    wardrobeNote: 'Live audience celebration moment',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
];
