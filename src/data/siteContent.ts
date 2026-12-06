/**
 * ============================================================================
 * BRIGHTONAIN — EDITABLE SITE CONTENT
 * ============================================================================
 * Edit any text, contact links, video URLs, testimonials, or FAQs here.
 * All sections across the website read directly from this file.
 */

export type ServiceId =
  | 'Social Media Videos (Reels, TikTok, Shorts)'
  | 'YouTube Video Editing'
  | 'Business Adverts & Promo Videos'
  | 'Wedding & Event Videos'
  | 'AI Videos';

export type PortfolioCategory =
  | 'All'
  | 'Social Media'
  | 'YouTube'
  | 'Adverts'
  | 'Weddings'
  | 'AI Videos';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  duration: string;
  clientType: string;
  thumbnail?: string;
  visualType?: 'ai-reel' | 'vertical-creator';
  /**
   * Paste your YouTube (e.g. "https://www.youtube.com/watch?v=...")
   * or Google Drive share link (e.g. "https://drive.google.com/file/d/.../view")
   * here when ready.
   */
  videoUrl: string;
  notes: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  caption: string;
  previewImage: string;
  videoUrl: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandPrefix: 'Bright',
  brandSuffix: 'onain',
  tagline: 'Illuminating brands through video.',
  ownerName: 'Oladele Bright',
  location: 'Nigeria',
  copyright: '© 2026 Brightonain. All rights reserved.',

  // ==========================================================================
  // CONTACT DETAILS — Replace these placeholders with your real links
  // ==========================================================================
  contact: {
    email: 'oladeleolamidebright@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/oladele-bright-70366b338/',
    instagramUrl: 'https://www.instagram.com/oladele_bright.o/',
    whatsappDisplay: '+234 704 713 8240',
    whatsappUrl: 'https://wa.me/2347047138240',
  },

  navLinks: [
    {label: 'Work', href: '#work'},
    {label: 'Services', href: '#services'},
    {label: 'Process', href: '#process'},
    {label: 'About', href: '#about'},
    {label: 'FAQ', href: '#faq'},
    {label: 'Contact', href: '#contact'},
  ],

  hero: {
    headline: 'I Illuminate Brands Through Video',
    subline:
      "I'm Oladele Bright, a video editor for creators, founders and businesses. I turn raw clips into sharp, scroll-stopping stories that keep people watching.",
    primaryCta: "Let's Work Together",
    secondaryCta: 'View My Work',
    backdropImage: '/src/assets/images/hero_editing_suite_1796504752762.jpg',
  },

  services: [
    {
      id: 'social-media',
      icon: 'Smartphone' as const,
      title: 'Social Media Videos (Reels, TikTok, Shorts)',
      description:
        'Snappy hooks, dynamic captions, and beat-synced pacing built to hold attention from frame one.',
    },
    {
      id: 'youtube',
      icon: 'Youtube' as const,
      title: 'YouTube Video Editing',
      description:
        'Story-driven long-form cuts with clean B-roll, motion callouts, and retention-focused flow.',
    },
    {
      id: 'adverts',
      icon: 'Megaphone' as const,
      title: 'Business Adverts & Promo Videos',
      description:
        'Conversion-ready product commercials and brand promos crafted to turn viewers into buyers.',
    },
    {
      id: 'weddings',
      icon: 'Heart' as const,
      title: 'Wedding & Event Videos',
      description:
        'Warm, timeless highlight films and full-day recaps that preserve every emotional moment.',
    },
    {
      id: 'ai-videos',
      icon: 'Sparkles' as const,
      title: 'AI Videos',
      description:
        'Modern AI-assisted visuals, voiceovers, and stylized storytelling tailored for forward-thinking brands.',
    },
  ],

  portfolioCategories: [
    'All',
    'Social Media',
    'YouTube',
    'Adverts',
  ] as PortfolioCategory[],

  // Replace `videoUrl` with your YouTube or Google Drive links anytime.
  portfolioItems: [
    {
      id: 'work-1',
      title: 'Commercial Talking Head Video',
      category: 'Adverts',
      duration: 'YouTube Short',
      clientType: 'Commercial · Talking Head',
      thumbnail: 'https://img.youtube.com/vi/WASONmX27fo/hqdefault.jpg',
      videoUrl: 'https://youtube.com/shorts/WASONmX27fo',
      notes: 'Commercial talking head edit.',
    },
    {
      id: 'work-2',
      title: 'Motion Graphics',
      category: 'Social Media',
      duration: 'YouTube Short',
      clientType: 'Motion Design · Short-Form',
      thumbnail: 'https://img.youtube.com/vi/ALTf6DErRwY/hqdefault.jpg',
      videoUrl: 'https://youtube.com/shorts/ALTf6DErRwY',
      notes: 'Motion graphics edit.',
    },
    {
      id: 'work-3',
      title: 'Podcast Video Edit',
      category: 'YouTube',
      duration: 'YouTube Video',
      clientType: 'Podcast · Long-Form 16:9',
      thumbnail: 'https://img.youtube.com/vi/70PYXKrJKsA/hqdefault.jpg',
      videoUrl: 'https://youtu.be/70PYXKrJKsA',
      notes: 'Podcast video edit.',
    },
  ] as PortfolioItem[],

  beforeAfter: [
    {
      id: 'ba-1',
      title: 'Talking Head: Before & After',
      caption:
        'Watch the raw talking-head footage and the finished edit, and see the difference.',
      previewImage: 'https://img.youtube.com/vi/FS5GJqxBsgc/hqdefault.jpg',
      videoUrl: 'https://youtube.com/shorts/FS5GJqxBsgc',
    },
  ] as BeforeAfterItem[],

  processSteps: [
    {
      step: '01',
      title: 'Send your footage and brief',
      description:
        'Share your raw clips via Google Drive or WeTransfer along with your goal, reference style, and platform.',
    },
    {
      step: '02',
      title: 'I edit it',
      description:
        'I assemble the story, cut dead air, add motion graphics, mix clean audio, and apply cinematic color grading.',
    },
    {
      step: '03',
      title: 'You review and request changes',
      description:
        'Watch the private review link and send timestamped feedback so every frame matches your vision.',
    },
    {
      step: '04',
      title: 'Get your final video',
      description:
        'Receive your polished, export-ready video files formatted for YouTube, Instagram, TikTok, or broadcast.',
    },
  ],

  // TODO: These are placeholders. Replace each one with real feedback from a real client
  // (a short message or screenshot) before publishing the site.
  testimonials: [
    {
      id: 'test-1',
      quote: 'Client testimonial goes here',
      name: 'Client Name 1',
      role: 'Content Creator · Placeholder',
    },
    {
      id: 'test-2',
      quote: 'Client testimonial goes here',
      name: 'Client Name 2',
      role: 'Business Founder · Placeholder',
    },
    {
      id: 'test-3',
      quote: 'Client testimonial goes here',
      name: 'Client Name 3',
      role: 'Event Client · Placeholder',
    },
  ] as TestimonialItem[],

  about: {
    // Replace this path with your uploaded portrait photo whenever you're ready.
    photoUrl: '/assets/aistudio/brightonian_picture_f1e0d563_f1e0d563.jpg',
    heading: 'Meet Oladele Bright',
    bio: "I'm Oladele Bright, the editor behind Brightonain. I turn raw footage into videos that make brands stand out.",
    secondaryBio:
      'Based in Nigeria and working with creators, businesses, and event storytellers worldwide, I focus on clean rhythm, emotional clarity, and edits that earn every second of viewer attention.',
    tools: ['CapCut'],
  },

  faqs: [
    {
      id: 'faq-1',
      question: 'How long does an edit take?',
      answer:
        'Short-form videos (Reels, TikTok, Shorts) typically take 24–48 hours. Long-form YouTube edits, business adverts, and wedding films usually take 3–7 days depending on footage length and complexity.',
    },
    {
      id: 'faq-2',
      question: 'How many revisions are included?',
      answer:
        'Every project includes 2 rounds of revisions so we can fine-tune pacing, captions, music, or color until you are completely satisfied.',
    },
    {
      id: 'faq-3',
      question: 'What do I need to send you?',
      answer:
        'Just upload your raw footage, logo or brand assets (if any), and a short note or sample link showing the style you want via Google Drive, Dropbox, or WeTransfer.',
    },
    {
      id: 'faq-4',
      question: 'What video formats do you deliver?',
      answer:
        'Final videos are delivered in crisp MP4 (H.264/H.265) at 1080p or 4K, tailored to your target aspect ratio—9:16 vertical for Reels/TikTok/Shorts, 16:9 widescreen for YouTube, or 1:1/4:5 for ads.',
    },
    {
      id: 'faq-5',
      question: 'How do I pay?',
      answer:
        'Projects are confirmed with an upfront deposit and the balance upon final approval. Payments are accepted conveniently via local bank transfer in Nigeria or international transfer options discussed during your quote.',
    },
  ] as FaqItem[],

  serviceOptions: [
    'Social Media Videos (Reels, TikTok, Shorts)',
    'YouTube Video Editing',
    'Business Adverts & Promo Videos',
    'Wedding & Event Videos',
    'AI Videos',
  ] as ServiceId[],
};
