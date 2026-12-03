export const CLINIC_INFO = {
  brandName: 'Aesthera Clinic',
  shortName: 'Aesthera',
  tagline: 'Where Science Meets Beauty',
  subtitle: 'Advanced Skin & Hair Clinic',
  doctorName: 'Dr. Sowmya Vara',
  doctorCredentials: 'MBBS, FAM',
  doctorRole: 'Founder & Aesthetic Physician',
  founderQuote:
    'Aesthera — my vision, my passion, my journey. True radiance is born when clinical precision, transparent medical science, and calm individualized care come together.',
  addressLine1: '1st Floor, Mamatha Hospital Road',
  addressLine2: 'Above Jawa Showroom, Manikya Nagar Basti',
  cityLine: 'Papakabanda, Khammam, Telangana — 507002',
  hoursDisplay: 'Mon – Sun: 10:00 AM – 8:00 PM',
  openHour: 10,
  closeHour: 20,
  instagramHandle: '@aestheraclinickhammam',
  instagramUrl: 'https://www.instagram.com/aestheraclinickhammam/',
  threadsUrl: 'https://www.threads.com/@aestheraclinickhammam',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Aesthera+Aesthetic+Clinic+Mamatha+Hospital+Road+Khammam+507002',
  stats: {
    followers: '4,328+',
    posts: '159+',
    rating: '5.0 ★',
  },
};

export const TREATMENT_TABS = [
  {
    id: 'skin',
    label: 'SKIN & CLINICAL',
    subtitle: 'Medical dermatology, barrier restoration & corrective facials',
  },
  {
    id: 'laser',
    label: 'LASER & HAIR',
    subtitle: 'Precision light energy, trichology & aesthetic transformations',
  },
];

export const TREATMENTS = [
  // SKIN & CLINICAL
  {
    id: 'acne-scar-protocol',
    category: 'skin',
    name: 'Clinical Acne & Scar Protocol',
    lead: 'TARGETED INFLAMMATION & TEXTURE CONTROL',
    duration: '45 – 60 mins',
    sessionNote: 'Physician-customized protocol',
    previewImage:
      'https://images.unsplash.com/photo-1761718209708-9ab9ba1c7252?auto=format&fit=crop&w=900&q=80',
    summary:
      'Comprehensive medical treatment targeting active breakouts, clogged pores, back acne, and post-acne scarring without harsh stripping agents.',
    steps: [
      'Root-cause dermatological evaluation to classify acne grade, sebum balance, and hormonal or lifestyle triggers.',
      'Gentle medical comedone extraction paired with targeted salicylic or mandelic resurfacing peels.',
      'Barrier-supportive calming serums and prescription-grade home regimens—zero unsafe OTC steroids.',
    ],
    benefits: [
      'Calms active breakouts & reduces sebum congestion',
      'Prevents deep pitted scarring and post-inflammatory marks',
      'Safe for sensitive, acne-prone Indian skin types',
    ],
  },
  {
    id: 'melasma-pigmentation',
    category: 'skin',
    name: 'Melasma & Pigmentation Therapy',
    lead: 'CLINICAL CLARITY BEYOND FAIRNESS CREAMS',
    duration: '45 mins',
    sessionNote: 'Multi-session brightening care',
    previewImage:
      'https://images.unsplash.com/photo-1764694187667-f28a05a52c0e?auto=format&fit=crop&w=900&q=80',
    summary:
      'Evidence-based pigment modulation for stubborn melasma, perioral darkening around the mouth, sun spots, and uneven skin tone.',
    steps: [
      'Wood’s lamp / clinical depth assessment distinguishing epidermal from dermal pigment.',
      'Layered depigmenting peels and tranexamic / azelaic clinical infusions to suppress excess melanocyte activity.',
      'Strict photoprotection coaching and gentle maintenance actives tailored to Khammam’s climate.',
    ],
    benefits: [
      'Gradually lifts stubborn melasma & perioral darkness',
      'Repairs rebound pigmentation caused by steroid creams',
      'Even, luminous complexion without barrier thinning',
    ],
  },
  {
    id: 'medical-hydrafacial',
    category: 'skin',
    name: 'Medical HydraFacial & Glow Ritual',
    lead: 'DEEP HYDRATION, EXTRACTION & RADIANCE',
    duration: '60 mins',
    sessionNote: 'Zero downtime ritual',
    previewImage:
      'https://images.unsplash.com/photo-1782159981479-5e90597f284a?auto=format&fit=crop&w=900&q=80',
    summary:
      'Multi-step clinical hydro-dermabrasion combining gentle vortex exfoliation, painless pore cleansing, and antioxidant peptide infusion.',
    steps: [
      'Lymphatic prep and gentle lactic-acid exfoliation to loosen dead surface cells.',
      'Painless vacuum-assisted pore extraction removing blackheads and whiteheads around the T-zone.',
      'High-concentration hyaluronic, niacinamide, and peptide infusion sealed with soothing LED light.',
    ],
    benefits: [
      'Immediate glass-skin hydration with zero peeling or redness',
      'Clears blackheads, whiteheads & dullness in one session',
      'Ideal before weddings, celebrations, and monthly upkeep',
    ],
  },
  {
    id: 'barrier-repair',
    category: 'skin',
    name: 'Damaged Skin Barrier Repair',
    lead: 'RESTORING SENSITIVITY & NATURAL RESILIENCE',
    duration: '40 mins',
    sessionNote: 'Gentle restorative care',
    previewImage:
      'https://images.unsplash.com/photo-1608068811588-3a67006b7489?auto=format&fit=crop&w=900&q=80',
    summary:
      'Dedicated recovery care for red, stinging, over-exfoliated, or OTC-cream-damaged skin needing calm lipid replenishment.',
    steps: [
      'Audit of existing skincare products to eliminate hidden steroids, harsh scrubs, and DIY irritants.',
      'Ceramide, centella, and panthenol cryo-infusion to soothe micro-inflammation immediately.',
      'Simplified 3-step dermatologist-vetted daily routine to rebuild healthy stratum corneum function.',
    ],
    benefits: [
      'Calms redness, flaking, and burning sensitivity fast',
      'Rebuilds lipid moisture barrier naturally',
      'Prepares skin safely for future corrective procedures',
    ],
  },
  {
    id: 'chemical-peels',
    category: 'skin',
    name: 'Medical Chemical Peels',
    lead: 'CONTROLLED CELLULAR RENEWAL',
    duration: '30 – 40 mins',
    sessionNote: 'Custom acid formulations',
    previewImage:
      'https://images.unsplash.com/photo-1761718209793-cb6d348831e0?auto=format&fit=crop&w=900&q=80',
    summary:
      'Precision-buffered glycolic, salicylic, lactic, and yellow peels calibrated specifically for melanin-rich skin.',
    steps: [
      'Skin degreasing and sensitivity mapping prior to controlled medical peel application.',
      'Timed neutralization and soothing post-peel recovery mask.',
      'Detailed 7-day sun-care and moisturizer guidance from Dr. Sowmya Vara.',
    ],
    benefits: [
      'Refines uneven texture, tan, and fine surface lines',
      'Unclogs stubborn pores and softens acne marks',
      'Controlled clinical strength with predictable healing',
    ],
  },
  {
    id: 'pores-comedones',
    category: 'skin',
    name: 'Enlarged Pores & Comedone Care',
    lead: 'REFINED TEXTURE & SEBUM BALANCE',
    duration: '45 mins',
    sessionNote: 'Deep pore clarifying session',
    previewImage:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    summary:
      'Targeted pore-refining protocol blending medical-grade clay detoxification, ultrasonic cleansing, and collagen stimulation.',
    steps: [
      'Ultrasonic spatula decongestion to lift oxidized blackheads and whiteheads cleanly.',
      'Medical-grade detoxifying clay & BHA infusion to tighten pore appearance.',
      'Niacinamide + peptide finishing serum to regulate oil production.',
    ],
    benefits: [
      'Visibly minimizes enlarged pores and shiny T-zone',
      'Prevents recurring whiteheads and blackheads',
      'Leaves skin matte, smooth, and balanced',
    ],
  },
  {
    id: 'lip-rejuvenation',
    category: 'skin',
    name: 'Lip Pigmentation & Rejuvenation',
    lead: 'SOFTNESS, TONE & HYDRATION RESTORATION',
    duration: '35 mins',
    sessionNote: 'Specialized delicate-zone care',
    previewImage:
      'https://images.unsplash.com/photo-1512351660358-6bed42b7b842?auto=format&fit=crop&w=900&q=80',
    summary:
      'Gentle clinical brightening and deep hydration protocols for dark, sun-tanned, or chronically chapped lips.',
    steps: [
      'Evaluation of pigmentation triggers (sun exposure, matte lipsticks, dehydration, or smoking).',
      'Ultra-gentle lip-safe exfoliating peel or targeted Q-switch toning.',
      'Intensive peptide lip mask and SPF balm prescription.',
    ],
    benefits: [
      'Lightens patchy lip darkness gradually and safely',
      'Heals chronic dryness and vertical lip lines',
      'Restores natural rosy softness',
    ],
  },
  {
    id: 'anti-aging-wrinkles',
    category: 'skin',
    name: 'Anti-Aging & Fine Line Therapy',
    lead: 'COLLAGEN PRESERVATION & FIRMNESS',
    duration: '50 – 60 mins',
    sessionNote: 'Age-gracefully clinical plan',
    previewImage:
      'https://images.unsplash.com/photo-1643684391140-c5056cfd3436?auto=format&fit=crop&w=900&q=80',
    summary:
      'Preventative and corrective collagen-boosting rituals addressing fine lines, laxity, and photo-aging.',
    steps: [
      'Detailed facial elasticity and expression-line assessment.',
      'Radiofrequency tightening, peptide mesotherapy, or collagen-induction microneedling.',
      'Retinoid and antioxidant home blueprint for sustained firmness.',
    ],
    benefits: [
      'Softens crow’s feet, smile lines, and forehead creases',
      'Stimulates natural elastin and dermal density',
      'Refreshed, natural contour without overfilled look',
    ],
  },

  // LASER & HAIR
  {
    id: 'laser-hair-reduction',
    category: 'laser',
    name: 'Laser Hair Reduction',
    lead: 'SMOOTH, PAIN-MINIMIZED LONG-TERM FREEDOM',
    duration: '20 – 75 mins',
    sessionNote: 'Full body or targeted zones',
    previewImage:
      'https://images.unsplash.com/photo-1700760933574-9f0f4ea9aa3b?auto=format&fit=crop&w=900&q=80',
    summary:
      'Medical-grade diode / triple-wavelength laser hair reduction calibrated safely for Indian skin tones with cooling tip comfort.',
    steps: [
      'Hair thickness and skin phototype mapping to select optimal fluence and pulse duration.',
      'Contact-cooled laser passes targeting active hair follicles without harming surrounding skin.',
      'Soothing aloe-ceramide post-laser care and spaced follow-up scheduling.',
    ],
    benefits: [
      'Eliminates razor bumps, ingrown hair, and waxing shadow',
      'Safe across face, underarms, arms, legs, and bikini zones',
      'Progressive permanent hair reduction over 6–8 sessions',
    ],
  },
  {
    id: 'laser-tattoo-removal',
    category: 'laser',
    name: 'Laser Tattoo Removal',
    lead: 'PRECISION PIGMENT FRAGMENTATION',
    duration: '20 – 40 mins',
    sessionNote: 'Q-Switched clinical laser',
    previewImage:
      'https://images.unsplash.com/photo-1785861433534-8cd4c7b994fa?auto=format&fit=crop&w=900&q=80',
    summary:
      'Controlled Q-Switched laser wavelengths breaking down unwanted tattoo ink particles safely so your body clears them naturally.',
    steps: [
      'Assessment of ink depth, pigment colors, and tattoo age.',
      'Topical numbing followed by targeted nanosecond laser pulses.',
      'Sterile cooling dressing and scar-prevention aftercare protocol.',
    ],
    benefits: [
      'Fades professional and amateur tattoos progressively',
      'Minimizes risk of thermal scarring on darker skin',
      'Ideal for full removal or lightening before cover-ups',
    ],
  },
  {
    id: 'photo-rejuvenation',
    category: 'laser',
    name: 'Laser Toning & Photo Rejuvenation',
    lead: 'EVEN TONE, CLARITY & COLLAGEN GLOW',
    duration: '40 mins',
    sessionNote: 'Lunchtime laser facial',
    previewImage:
      'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=900&q=80',
    summary:
      'Non-ablative laser toning that shatters deep melanin clusters, tightens pores, and awakens luminous complexion.',
    steps: [
      'Gentle cleansing and protective eyewear placement.',
      'Uniform laser toning passes across face and neck to target diffuse dullness and sun damage.',
      'Calming hyaluronic sheet mask and broad-spectrum mineral SPF.',
    ],
    benefits: [
      'Instant bright, airbrushed clarity with zero downtime',
      'Targets stubborn sun tan and uneven tone',
      'Boosts subtle dermal collagen remodeling',
    ],
  },
  {
    id: 'hairfall-scalp-therapy',
    category: 'laser',
    name: 'Hairfall & Scalp Root Therapy',
    lead: 'MEDICAL TRICHOLOGY & FOLLICLE REVIVAL',
    duration: '45 mins',
    sessionNote: 'Root-cause hair diagnostics',
    previewImage:
      'https://images.unsplash.com/photo-1769029257460-7052dc5c1731?auto=format&fit=crop&w=900&q=80',
    summary:
      'Comprehensive diagnosis and medical management of telogen effluvium, pattern thinning, dandruff, and dry frizzy hair.',
    steps: [
      'Trichoscopy scalp scan and nutritional/hormonal trigger evaluation.',
      'Targeted scalp therapy combining peptide serums, dandruff control, and laser comb stimulation.',
      'Custom shampoos, hair serums, and medical nutrition guidance.',
    ],
    benefits: [
      'Addresses the real internal & scalp root causes of hairfall',
      'Calms flaky, itchy scalp and strengthens hair shafts',
      'Restores smoother texture to dry, frizz-prone hair',
    ],
  },
  {
    id: 'prp-gfc-hair',
    category: 'laser',
    name: 'PRP & GFC Hair Restoration',
    lead: 'AUTOLOGOUS GROWTH FACTOR REGENERATION',
    duration: '60 mins',
    sessionNote: 'Sterile clinical preparation',
    previewImage:
      'https://images.unsplash.com/photo-1560264641-1b5191cc63e2?auto=format&fit=crop&w=900&q=80',
    summary:
      'Concentrated autologous growth factors delivered precisely to thinning hair follicles to awaken dormant growth cycles.',
    steps: [
      'Aseptic blood draw and dual-spin / GFC concentration kit processing.',
      'Topical scalp numbing for maximum patient comfort.',
      'Micro-droplet scalp placement in thinning crown and hairline zones.',
    ],
    benefits: [
      'Reduces excessive shedding within initial sessions',
      'Thickens existing miniaturized hair strands',
      '100% biocompatible using your body’s own growth factors',
    ],
  },
  {
    id: 'eyebrow-correction',
    category: 'laser',
    name: 'Semi-Permanent Eyebrow Correction',
    lead: 'NATURAL ARCHITECTURAL BROW FRAMING',
    duration: '90 mins',
    sessionNote: 'Physician-supervised precision',
    previewImage:
      'https://images.unsplash.com/photo-1785860945533-918a531bcdeb?auto=format&fit=crop&w=900&q=80',
    summary:
      'Custom facial-proportion brow mapping and semi-permanent pigment artistry to restore sparse, asymmetrical, or over-plucked brows.',
    steps: [
      'Golden-ratio brow mapping tailored to your bone structure and natural hair direction.',
      'Sterile single-use micro-cartridges and dermatologically tested organic pigments.',
      'Healing balm kit and 4-week perfection touch-up consultation.',
    ],
    benefits: [
      'Creates soft, hair-like fullness that frames your eyes effortlessly',
      'Saves daily makeup time while staying natural',
      'Performed under strict clinical sterilization standards',
    ],
  },
  {
    id: 'skin-boosters',
    category: 'laser',
    name: 'Skin Boosters & Mesotherapy',
    lead: 'INTRADERMAL GLASS-SKIN HYDRATION',
    duration: '45 mins',
    sessionNote: 'Deep dermal hydration',
    previewImage:
      'https://images.unsplash.com/photo-1555820585-c5ae44394b79?auto=format&fit=crop&w=900&q=80',
    summary:
      'Micro-droplet hyaluronic acid and vitamin mesotherapy replenishing radiance from within the dermis for long-lasting bounce.',
    steps: [
      'Topical anesthetic prep and skin mapping.',
      'Precise micro-infusion of non-crosslinked hyaluronic skin boosters.',
      'Cooling peptide recovery mask with minimal 24-hour social downtime.',
    ],
    benefits: [
      'Deeply plumps fine dehydration lines across cheeks & under-eyes',
      'Delivers sustained luminosity that topical creams cannot reach',
      'Improves skin elasticity and smoothness over weeks',
    ],
  },
  {
    id: 'steroid-recovery',
    category: 'laser',
    name: 'Steroid-Damaged Skin Recovery',
    lead: 'SAFE WITHDRAWAL & PIGMENT HEALING',
    duration: '45 mins',
    sessionNote: 'Specialized corrective care',
    previewImage:
      'https://images.unsplash.com/photo-1748543669178-efd3de4e64e0?auto=format&fit=crop&w=900&q=80',
    summary:
      'Compassionate medical rehabilitation for skin thinned or sensitized by over-the-counter steroid, triple-combination, or fairness creams.',
    steps: [
      'Safe supervised tapering away from steroid dependency to avoid severe rebound flares.',
      'Barrier-soothing LED phototherapy and anti-inflammatory clinical care.',
      'Long-term non-steroidal brightening plan restoring healthy thickness.',
    ],
    benefits: [
      'Safely breaks the cycle of steroid-cream addiction',
      'Reduces broken capillaries, redness, and rebound darkening',
      'Rebuilds confidence with honest medical guidance',
    ],
  },
];

export const PILLARS = [
  {
    eyebrow: 'MEDICAL ETHICS',
    title: 'Evidence-Based Dermatology',
    description:
      'No unsafe OTC steroid creams, no unverified DIY shortcuts, and no risky salon fads. Every diagnosis and prescription at Aesthera Clinic is led personally by Dr. Sowmya Vara (MBBS, FAM) with complete transparency.',
    tag: 'SCIENCE BEFORE TRENDS',
  },
  {
    eyebrow: 'PRECISION TECH',
    title: 'Clinical Laser & Skin Systems',
    description:
      'From melanin-safe laser hair reduction and Q-switched tattoo removal to medical HydraFacials and trichology, our protocols pair global dermatological technology with warm personalized care.',
    tag: 'TAILORED FOR INDIAN SKIN',
  },
];
