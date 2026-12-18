export const ENROLL_URL = "https://nestuge.me/iamdakoru";

export interface CurriculumItem {
  number: string;
  title: string;
  description: string;
  icon:
    | "UserCheck"
    | "Sparkles"
    | "Film"
    | "Shirt"
    | "Video"
    | "Mic"
    | "Utensils"
    | "Layout"
    | "AudioLines";
}

export interface BonusItem {
  number: string;
  badge: string;
  title: string;
  description: string[];
}

export interface OpportunityItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: number;
  question: string;
  paragraphs: string[];
  bullets?: string[];
  closingParagraphs?: string[];
}

export const CORE_MODULES: CurriculumItem[] = [
  {
    number: "01",
    title: "Create Your Own AI Twin",
    description:
      "Discover how to create a realistic AI version of yourself that can appear in different scenes, outfits, environments and content without you having to physically show up every time.",
    icon: "UserCheck",
  },
  {
    number: "02",
    title: "Build Realistic AI Characters",
    description:
      "Create stunning digital personalities, realistic avatars and consistent characters you can use for storytelling, branding and content production.",
    icon: "Sparkles",
  },
  {
    number: "03",
    title: "Produce Cinematic AI Videos and Movies",
    description:
      "Go beyond ordinary AI clips. Discover how to create cinematic scenes, AI movies and animated stories that look like they belong on a screen, not just inside an AI tool.",
    icon: "Film",
  },
  {
    number: "04",
    title: "Create AI Fashion Campaigns",
    description:
      "Produce professional-looking fashion visuals, model campaigns and creative product content without organising an actual photoshoot.",
    icon: "Shirt",
  },
  {
    number: "05",
    title: "Create AI UGC Videos",
    description:
      "Discover how to produce user-generated-style promotional videos and product content that businesses and brands can use in their marketing.",
    icon: "Video",
  },
  {
    number: "06",
    title: "Create AI Podcast Videos",
    description:
      "Put together podcast-style video content with AI-generated hosts and visuals, opening up another format for your content creation.",
    icon: "Mic",
  },
  {
    number: "07",
    title: "Create AI Cooking Vlogs and GRWM Videos",
    description:
      "Explore entertaining lifestyle content formats, from cooking videos to “Get Ready With Me” content, using AI.",
    icon: "Utensils",
  },
  {
    number: "08",
    title: "Design Professional Flyers With AI",
    description:
      "Create eye-catching promotional designs and marketing visuals without needing to become a professional graphic designer first.",
    icon: "Layout",
  },
  {
    number: "09",
    title: "Clone Your Voice With AI",
    description:
      "Discover how AI voice cloning works and how to create voice content using your own digital voice.",
    icon: "AudioLines",
  },
];

export const BONUSES: BonusItem[] = [
  {
    number: "01",
    badge: "Bonus 1 • Module 10",
    title: "AI Monetization Training",
    description: [
      "Knowing how to create amazing AI content is one thing. Knowing how to explore ways of making money from those abilities is another.",
      "I will break down different ways to position your AI skills, offer creative services and explore potential income opportunities in the growing AI content market.",
    ],
  },
  {
    number: "02",
    badge: "Bonus 2 • Module 11",
    title: "UK TikTok Account Creation",
    description: [
      "Discover how to create a UK TikTok account, which helps you position for creator monetization, and explore another avenue for publishing your content, building an audience and reaching new viewers.",
    ],
  },
  {
    number: "03",
    badge: "Bonus 3 • Module 12",
    title: "300+ Ready-To-Use AI Prompts",
    description: [
      "You are getting access to over 300 ready-to-use AI prompts designed to help you generate ideas, explore different creative directions and make your content creation process faster and easier.",
    ],
  },
  {
    number: "04",
    badge: "Bonus 4 • Module 13",
    title: "Affiliate Marketing Training",
    description: [
      "Discover how affiliate marketing works, how to find products to promote, and how to earn commissions when people purchase through your affiliate links — and connect it with your AI content creation skills.",
    ],
  },
];

export const OPPORTUNITIES: OpportunityItem[] = [
  {
    number: "01",
    title: "Become an AI Content Creator",
    description:
      "Create captivating AI videos, digital characters, animations and visual stories for your own social media pages, personal brand or digital platforms.",
  },
  {
    number: "02",
    title: "Offer AI Content Creation Services",
    description:
      "Help businesses, entrepreneurs, creators and brands produce promotional videos, product visuals, fashion campaigns and other creative content.",
  },
  {
    number: "03",
    title: "Create Content for Brands",
    description:
      "Explore opportunities to produce AI-powered advertisements, UGC-style videos, product demonstrations and marketing visuals for businesses looking for fresh ways to promote their products.",
  },
  {
    number: "04",
    title: "Build Faceless Content Pages",
    description:
      "Create content around entertainment, storytelling, lifestyle, education, fashion and other niches using AI-generated characters, voices and visuals.",
  },
  {
    number: "05",
    title: "Explore AI-Powered Digital Businesses",
    description:
      "Combine your creativity with digital products, content services, affiliate marketing and other online business models.",
  },
  {
    number: "06",
    title: "Take Your Creative Ideas Further",
    description:
      "Stop being limited by the equipment you own, the locations you can access or your ability to appear in front of a camera. Explore ideas that previously seemed too expensive, complicated or difficult to produce.",
  },
];

export const TUTOR_PROFILE = {
  name: "Dakoru Briggs (DKB)",
  roles: ["AI Content Creator", "Digital Marketer", "Business Coach"],
  brands: ["Sofi Beauty Salon", "Raynum", "Apex Luxury Cars"],
  bioParagraphs: [
    "Behind The AI Mastery Experience is Dakoru Briggs, popularly known as DKB — an AI Content Creator, Digital Marketer and Business Coach passionate about the possibilities of artificial intelligence in modern content creation.",
    "Her work spans realistic AI images, cinematic videos, UGC advertisements, digital visuals and AI-powered fashion content, with experience working with businesses and brands including Sofi Beauty Salon, Raynum and Apex Luxury Cars.",
    "From beauty and lifestyle to luxury automotive content, DKB explores how AI-powered creativity can help brands develop compelling visual content and present their products and services in new ways.",
    "But beyond creating impressive visuals, she's passionate about making these creative possibilities accessible to everyday people. That's why she created DKB AI Academy and The AI Mastery Experience: to break down the processes, tools and techniques behind AI content creation into practical, beginner-friendly, pre-recorded lessons you can follow at your own pace using your smartphone.",
    "Now, she's bringing that knowledge into one learning experience, taking you from the basics of AI content creation to producing your own AI images, videos, characters, fashion content and much more.",
  ],
  goalQuote:
    "Her goal is simple: to help you move from watching what AI can do to discovering what you can create with it yourself.",
};

export const FAQS: FaqItem[] = [
  {
    id: 1,
    question: "1. I've never used AI before. Can I really learn all these things?",
    paragraphs: [
      "Absolutely!",
      "The “AI Revolution Experience” is designed with beginners in mind. You don't need to understand how AI works, have previous experience with AI tools or possess any special technical skills before joining.",
      "We'll take you through the creative processes step by step, showing you how to use the relevant tools and techniques to create different types of AI content.",
      "You don't have to know everything before you start. That's precisely why you're joining the training.",
    ],
  },
  {
    id: 2,
    question: "2. Can I really create all these things using just my smartphone?",
    paragraphs: [
      "Yes!",
      "The programme is designed to make AI content creation accessible to smartphone users. You can follow the lessons, access the relevant AI platforms and create different types of AI content directly from your phone.",
      "You don't need to buy an expensive computer or set up a professional production studio before getting started. Your smartphone is enough to begin learning and exploring what you can create.",
    ],
  },
  {
    id: 3,
    question: "3. What exactly will I be able to create after completing the training?",
    paragraphs: [
      "You'll learn how to create different forms of AI-powered visual and video content, including:",
    ],
    bullets: [
      "Your own realistic AI twin.",
      "Digital characters, avatars and character sheets.",
      "Realistic AI images.",
      "Cinematic AI videos and AI movies.",
      "AI cartoons and animations.",
      "AI podcast videos.",
      "AI cooking vlogs.",
      "Get Ready With Me (GRWM) videos.",
      "UGC-style videos.",
      "AI fashion content and campaigns.",
      "Professional flyers and thumbnails.",
      "AI voice-cloned content.",
    ],
    closingParagraphs: [
      "You'll also receive additional training in monetisation, affiliate marketing, UK TikTok account creation and professional AI video editing, alongside over 300 ready-to-use AI prompts.",
      "The goal is to help you develop a range of creative abilities rather than limit you to learning just one type of AI content creation, giving you versatile skills to explore.",
    ],
  },
  {
    id: 4,
    question: "4. Will I need to spend extra money on AI tools and subscriptions?",
    paragraphs: [
      "You don't need to purchase expensive AI tools before joining. We'll introduce you to the relevant platforms and show you how to use them.",
      "Many AI platforms offer free plans, free credits or features you can explore without an initial subscription. However, some advanced features and higher usage limits may require paid subscriptions or additional credits.",
      "We'll help you understand the tools involved so you can make informed decisions about what you actually need.",
    ],
  },
  {
    id: 5,
    question: "5. Can I actually use these skills to make money?",
    paragraphs: [
      "Yes, these skills can be applied in several ways that create potential income opportunities. For example, you could explore:",
    ],
    bullets: [
      "Creating AI promotional videos for businesses.",
      "Producing AI fashion campaigns for clothing brands.",
      "Offering AI image and video creation services.",
      "Creating UGC-style advertisements for products.",
      "Designing promotional flyers and marketing visuals.",
      "Building faceless content pages.",
      "Creating digital content for your own brand.",
      "Exploring affiliate marketing and other digital business opportunities.",
    ],
    closingParagraphs: [
      "You'll also receive additional monetisation training to help you understand different ways to approach these opportunities.",
      "However, learning the skills doesn't automatically guarantee income. Your results will depend on how you practise, develop your abilities, position your services and apply what you learn.",
    ],
  },
  {
    id: 6,
    question: "6. If this is the first batch, how do I know the training is worth paying for?",
    paragraphs: [
      "That's a fair question, and we'd rather answer it honestly than manufacture testimonials.",
      "DKB AI Academy is opening its doors for the first time. This means we don't have previous student testimonials or success stories to show you yet.",
      "What we can show you is the actual work and creations of your tutor, Dakoru Briggs (DKB), alongside the practical training and resources we've put together for this programme.",
      "We've also made the first-batch price significantly more accessible so you can experience the programme at its introductory price.",
      "We're committed to making this a worthwhile learning experience for our founding students, helping them understand the techniques, practise what they learn and develop their own creations. Any feedback or creations we feature in the future will be shared with their permission.",
    ],
  },
  {
    id: 7,
    question: "7. Are the lessons live or recorded? Can I learn at my own pace?",
    paragraphs: [
      "All lessons are pre-recorded.",
      "This means you don't have to rearrange your schedule to attend a live class or worry about missing a lesson because you're busy.",
      "Once you receive access, you can begin learning, follow the lessons at your own pace and revisit the materials whenever you need to refresh your knowledge or practise a particular technique. You can learn around your existing schedule.",
    ],
  },
  {
    id: 8,
    question: "8. Will I be learning alone, or will I have somewhere to ask questions?",
    paragraphs: [
      "You won't be left with just a collection of videos and no learning environment. You'll receive access to two private learning spaces:",
    ],
    bullets: [
      "Private Telegram Class Group: This is where the training lessons are organised and made available.",
      "Private WhatsApp Community: This provides a space to interact, ask questions and receive support as you go through the learning experience.",
    ],
    closingParagraphs: [
      "The idea is to give you a learning environment where you can engage with the programme and get help when you need clarification.",
    ],
  },
  {
    id: 9,
    question: "9. Will I have to keep paying to access the lessons and bonuses?",
    paragraphs: [
      "No. Your enrolment is a one-time payment.",
      "Once you pay, you'll receive lifetime access to the programme's training materials, along with the included bonuses and additional resources. You won't have to make monthly payments to keep accessing the lessons.",
      "Please note that lifetime access refers to the programme materials themselves, not unlimited third-party AI subscriptions — any separate charges imposed by third-party AI platforms or tools are independent of your enrolment.",
    ],
  },
  {
    id: 10,
    question: "10. Why is the programme ₦9,999 when its regular price is ₦59,000?",
    paragraphs: [
      "Because this is the first official launch of DKB AI Academy, we're giving our founding students a special introductory price.",
      "We want people to have the opportunity to access the training, learn the skills, start creating and experience the programme without having to make the full regular investment.",
      "That's why we're making the complete AI Mastery Experience available for just ₦9,999 instead of ₦59,000. It's our way of making the first batch accessible and welcoming the people who will be part of the academy's beginning.",
      "The introductory price may change as the academy moves beyond its first batch.",
    ],
  },
];
