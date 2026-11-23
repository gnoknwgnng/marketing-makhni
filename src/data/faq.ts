// Frequently asked questions, shared by the FAQ blocks on the Home, Services and
// Portfolio pages.

export type FaqItem = { id: string; num: string; question: string; answer: string; open: boolean };

const QA: [string, string][] = [
    [
        "What does Marketing Makhni do?",
        "We are a full-service marketing and PR agency. We help brands figure out their flavour, make it sharper and serve it to the people who will actually care — through brand identity, creative production, websites, social media and ads, creator and PR campaigns, and marketplace growth.",
    ],
    [
        "Who do you work with?",
        "Startups, D2C brands, founders, established businesses and public initiatives — from Silk Tea and Headshot to the Government of Uttarakhand. We work with clients across India and in the Middle East.",
    ],
    [
        "Can you make my brand go viral?",
        "Honestly? Viral is luck; relatable is strategy. We build content that people want to watch, share and save, and that brings DMs and leads — not just views. If you want 10K followers in 10 days, we are probably not the right fit.",
    ],
    [
        "Do you do everything in-house?",
        "Yes. Strategy, design, writing, video, motion, 3D and web development are all done by our own team in Noida, so the work stays consistent from the first idea to the final post.",
    ],
    [
        "How do we get started?",
        "Book a free consultation through the contact page, email contact@marketingmakhni.com or DM us “MAKHNI” on LinkedIn or Instagram. We start by listening to what you are building and what is really getting in the way.",
    ],
];

export const FAQ_ITEMS: FaqItem[] = QA.map(([question, answer], i) => ({
    id: `faq-${i + 1}`,
    num: String(i + 1),
    question,
    answer,
    open: i === 0,
}));
