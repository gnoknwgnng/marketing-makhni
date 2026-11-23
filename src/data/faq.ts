// Frequently asked questions. FAQ_ITEMS is the general set (Home and About);
// SERVICES_FAQ is the set shown on the Services page. Answers stick to
// docs/company-research.md: no pricing, timelines or promised results.

import { CONTACT_EMAIL } from "@/data/site";

export type FaqItem = { id: string; num: string; question: string; answer: string; open: boolean };

const toItems = (qa: [string, string][], prefix: string): FaqItem[] =>
    qa.map(([question, answer], i) => ({
        id: `${prefix}-${i + 1}`,
        num: String(i + 1),
        question,
        answer,
        open: i === 0,
    }));

const GENERAL_QA: [string, string][] = [
    [
        "What does Marketing Makhni do?",
        "We are a full-service marketing and PR agency, founded in 2024. We help brands figure out their flavour, make it sharper and serve it to the people who will actually care, through brand identity and packaging, creative production, websites, social media and ads, events, PR and founder LinkedIn.",
    ],
    [
        "Who do you work with?",
        "Founders who are just starting out, D2C brands, event sponsors and public programmes. We have served 60+ brands since 2024. We did brand work for Inclusif, Silk Tea, Headshot, Pressely and Trip Trip. We ran creatives and on-ground operations for Panthera (Alcoverse), title sponsor at the Great Indian Beer Fest, Delhi. For the Government of Uttarakhand's Mukhyamantri Yuva Vidyarthi Manthan, we led the social media strategy and made the campaign film. We only work with founders who respect marketing as much as they respect their product.",
    ],
    [
        "Can you make my brand go viral?",
        "Honestly? Viral is luck. Relatable is strategy. We make content people want to save, share and talk about, and we track clicks, saves, shares and conversations, not just likes. Our advice to every brand: don't try to be viral, try to be trusted.",
    ],
    [
        "Do you do everything in-house?",
        "Strategy, research, writing, design and motion are done by our own team. For some reels and brand films we also work with trusted freelance video editors.",
    ],
    [
        "How do we get started?",
        `Book a free consultation through the contact page, email ${CONTACT_EMAIL} or DM us “MAKHNI”. We start by listening to what you are building and what is really getting in the way.`,
    ],
];

const SERVICES_QA: [string, string][] = [
    [
        "Which service should I start with?",
        "Usually with clarity. Most brands don't have a marketing problem. They have a clarity problem. So we listen first, research your market, competitors and audience, and then tell you which dish to cook first. Sometimes it's a sharper brand; sometimes it's social media or ads.",
    ],
    [
        "Can I pick just one service?",
        "Of course. Pressely came to us only for its logo, identity and packaging, and Headshot for its branding. Others want the full plate: Trip Trip went from logo to landing page to lead generation. Order à la carte or the whole thali.",
    ],
    [
        "Who works on my brand?",
        "Our own team of strategists, researchers, writers and designers, the people we call our chefs. The people doing the work often lead the client meetings too, with leadership backing them. For some reels and brand films we also bring in freelance video editors.",
    ],
    [
        "How do you measure what works?",
        "We look at clicks, saves, shares, conversations and leads, not just likes. Then we follow our loop: Plan. Create. Analyse. Improve. Repeat. If we don't believe a post will work, we don't post it.",
    ],
    [
        "Do you work with early-stage founders?",
        "Yes. Backing entrepreneurs who are just starting out was our focus from the early days. We only ask that you respect marketing as much as you respect your product.",
    ],
];

export const FAQ_ITEMS: FaqItem[] = toItems(GENERAL_QA, "faq");

export const SERVICES_FAQ: FaqItem[] = toItems(SERVICES_QA, "services-faq");
