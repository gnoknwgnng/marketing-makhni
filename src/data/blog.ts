// Blog posts, adapted from what the founders and the Marketing Makhni page
// share on LinkedIn. Each post gets its own page at /blogs/:slug.

export type BlogBlock =
    | { type: "p"; text: string }
    | { type: "h"; text: string }
    | { type: "list"; items: string[] }
    | { type: "quote"; text: string };

export type BlogCategory = "brand" | "content" | "founder" | "culture";

export type BlogPost = {
    slug: string;
    title: string;
    excerpt: string;
    category: BlogCategory;
    author: string;
    /** ISO date, used for sorting; shown as "23 Nov 2026". */
    date: string;
    image: string;
    imageAlt: string;
    body: BlogBlock[];
};

export const BLOG_CATEGORIES: { id: BlogCategory; label: string }[] = [
    { id: "brand", label: "Brand strategy" },
    { id: "content", label: "Content & social" },
    { id: "founder", label: "Founder notes" },
    { id: "culture", label: "Team & culture" },
];

export const AUTHORS: Record<string, { role: string; image: string; linkedin: string }> = {
    "Samir Passi": {
        role: "Founder, Marketing Makhni",
        image: "/assets/imgs/team/samir-passi.jpg",
        linkedin: "https://www.linkedin.com/in/samir-passi-b7041622a/",
    },
    "Kanan Gangwar": {
        role: "Co-Founder, Marketing Makhni",
        image: "/assets/imgs/team/kanan-gangwar.jpg",
        linkedin: "https://www.linkedin.com/in/kanangangwar/",
    },
    "Team Marketing Makhni": {
        role: "The Makhni kitchen",
        image: "/assets/imgs/MM square.png",
        linkedin: "https://www.linkedin.com/company/marketing-makhni/",
    },
};

const POSTS: BlogPost[] = [
    {
        slug: "brands-that-sell-identity",
        title: "Brands that sell identity never go out of fashion",
        excerpt: "Nike entering Formula 1 and a ₹18,000 hoodie from DZ Commune teach the same lesson: people buy who they want to be.",
        category: "brand",
        author: "Team Marketing Makhni",
        date: "2026-11-22",
        image: "/assets/imgs/brand/hero-maze.webp",
        imageAlt: "Marketing Makhni maze artwork",
        body: [
            { type: "p", text: "Puma was comfortable. Nike is a culture. From 2027, Nike becomes Formula 1's official partner and official apparel and uniform supplier. F1 staff around the world will wear co-branded Nike kit, and fans get footwear, apparel and race-weekend experiences." },
            { type: "p", text: "Why is this big? F1 didn't sell a logo, and Nike didn't sell a shoe. They sold identity — one that works on the track and on the street." },
            { type: "h", text: "The same playbook, at a smaller scale" },
            { type: "p", text: "Disha Patani's new label, DZ Commune, sells ₹4,000 tees and ₹18,000 hoodies. It could have launched at ₹999 and gone viral. It chose premium instead. Three lessons any founder can take from it:" },
            {
                type: "list",
                items: [
                    "Sell identity, not products. Gen Z doesn't buy clothes, it buys personality.",
                    "Price is positioning. Cheap gets you sales; premium gets you a brand.",
                    "Launch like culture, not like an ad. A music track and a new look made people stop scrolling — no “Shop Now” poster needed.",
                ],
            },
            { type: "quote", text: "If your launch doesn't make people talk, it won't make them buy." },
            { type: "p", text: "Even a name can do this work. H.I.M. (Handsome Indian Man) turned a familiar pronoun into a brand people remember. Sometimes the first thing people remember about a brand isn't what it sells — it's what it calls itself." },
        ],
    },
    {
        slug: "good-design-is-understood-fast",
        title: "Good design is not what looks good. It's what is understood fast.",
        excerpt: "Our designer made a perfect post. Samir asked him to delete it — and our revisions went from five to one.",
        category: "content",
        author: "Samir Passi",
        date: "2026-11-09",
        image: "/assets/imgs/blog/clarity.webp",
        imageAlt: "A note clipped to paper reading “Clarity: more reels, less real”",
        body: [
            { type: "p", text: "My designer made a perfect post. Clean, premium, everything. He said, “Sir, this one is final. It's perfect.” I told him to delete it." },
            { type: "p", text: "I asked one question: if someone sees this for three seconds, what will they understand? He had no answer." },
            { type: "p", text: "We all make this mistake. We try to make the work beautiful. But the audience doesn't care about beauty — they care about being clear." },
            { type: "h", text: "One line before every design" },
            { type: "p", text: "Now at Marketing Makhni, before any design, we write one line on paper: what is the point of this post? If we can't write it in one line, we don't design it." },
            { type: "p", text: "Since then our revisions have gone from five to one." },
            { type: "quote", text: "Good design is not what looks good. Good design is what is understood fast." },
            { type: "p", text: "Have you ever approved a beautiful post that said nothing?" },
        ],
    },
    {
        slug: "first-entrepreneur-in-the-family",
        title: "I'm the first entrepreneur in my family",
        excerpt: "No business background, no roadmap, no placement offer. Why Samir skipped Plan B to build Marketing Makhni from scratch.",
        category: "founder",
        author: "Samir Passi",
        date: "2026-11-02",
        image: "/assets/imgs/blog/samir-passi.webp",
        imageAlt: "Samir Passi, founder of Marketing Makhni",
        body: [
            { type: "p", text: "No one in my family has ever done business. Everyone around me had a job — safe, secure, respectable. The classic Indian dream: study hard, get a degree, get placed." },
            { type: "p", text: "I never even sat in my college placements. Not because I was confident, but because I knew that if I had a Plan B, I'd never go all in on Plan A." },
            { type: "p", text: "My batchmates were posting “Thrilled to announce I got placed at XYZ”. Relatives had one question: “Sharma ji ke bete ka toh package lag gaya, tumhara kab lagega?” Honestly, they weren't wrong to ask. I had no income, no offer letter and no backup plan." },
            { type: "h", text: "The hoodie brand that failed first" },
            { type: "p", text: "My first business was a massive failure. In my second year of college, two friends and I started a hoodie brand. We spent everything on samples — best quality, lowest price — and assumed a good product would sell itself. It didn't. No financial plan, no understanding of the market." },
            {
                type: "list",
                items: [
                    "If you spend more than you make, it's not a business.",
                    "Without understanding your market, even the best product fails.",
                    "Idea is nothing. Execution is everything.",
                ],
            },
            { type: "quote", text: "Backup kills hunger. And I wanted to stay hungry." },
            { type: "p", text: "Today I'm building Marketing Makhni from scratch, one day at a time. If you're the first one in your family to choose a different path — it's scary, it's lonely, “log kya kahenge” is real. But it's worth it." },
        ],
    },
    {
        slug: "free-dhaniya-loyalty-programme",
        title: "Free dhaniya is not free. It's a loyalty programme.",
        excerpt: "Makhni Bites: what the sabzi wala and the pani puri bhaiya know about retention that most brands don't.",
        category: "brand",
        author: "Team Marketing Makhni",
        date: "2026-11-01",
        image: "/assets/imgs/brand/creative-blocks.webp",
        imageAlt: "A hand holding blocks of creative tools",
        body: [
            { type: "p", text: "Ever noticed how your sabzi wala never says no to free dhaniya? You buy ₹40 of vegetables and he throws in coriander worth maybe ₹2. No loyalty card. No “download our app to unlock this offer”. No points. And somehow, you keep going back." },
            { type: "p", text: "That little bunch costs him ₹2, but it buys him something far more valuable: your next visit. And that next visit slowly turns into loyalty." },
            { type: "h", text: "The one free puri" },
            { type: "p", text: "Six pani puris for ₹30 — and then one free sukha puri at the end. He knows it costs him ₹2. You know it too. But you walk away feeling like his VIP customer. You don't remember the six you paid for. You remember the one you got for free." },
            { type: "quote", text: "The best brands spend lakhs to make you feel like a VIP. Panipuri bhaiya does it with masala and a smile." },
            { type: "h", text: "What this means for your brand" },
            {
                type: "list",
                items: [
                    "Customer loyalty isn't always about how much you spend. It's about how you make people feel.",
                    "A small gesture that becomes an expectation, and then a pleasant experience, is the beginning of a habit.",
                    "Don't just give customers a reason to buy. Give them a reason to come back.",
                ],
            },
            { type: "p", text: "So, what's your brand's free dhaniya?" },
        ],
    },
    {
        slug: "viral-is-luck-relatable-is-strategy",
        title: "Viral is luck. Relatable is strategy.",
        excerpt: "A client asked us to make him go viral. We made him get clients instead — two inbound leads from three honest posts.",
        category: "content",
        author: "Samir Passi",
        date: "2026-10-22",
        image: "/assets/imgs/blog/makhni-sticker.webp",
        imageAlt: "A Marketing Makhni sticker on a pole",
        body: [
            { type: "p", text: "Client: “Make it go viral.” We did the opposite. No trending audio. No “5 secrets to grow your business”." },
            {
                type: "list",
                items: ["Three posts from his actual founder journey", "Zero jargon", "One honest meme about startup life"],
            },
            { type: "p", text: "The result? Not two million views. Two inbound leads — and he closed one. In his words: “Viral toh nahi hua, par client aa gaya.”" },
            { type: "h", text: "That's the whole Marketing Makhni philosophy" },
            { type: "p", text: "We don't make you viral. We make you relatable — and relatable brings business. People don't share content; they share feelings. If your content has no dil, no algorithm will save it." },
            { type: "p", text: "It's also why we filter clients. We are not for you if you want 10K followers in 10 days, viral reel tricks or a copy of your competitor's page. We are for you if you want the ten right people to actually understand your brand — and content that brings DMs, not just likes." },
            { type: "quote", text: "We don't do shortcuts. We do flavour." },
        ],
    },
    {
        slug: "the-cafe-that-sold-no-wifi",
        title: "The café that sold “No Wi-Fi” — and won",
        excerpt: "A rusted board in Landour turned out to be the best marketing Samir saw all year.",
        category: "brand",
        author: "Samir Passi",
        date: "2026-10-20",
        image: "/assets/imgs/blog/no-wifi-cafe.webp",
        imageAlt: "A café board: We do not have Wi-Fi, talk to each other, pretend it's 1895",
        body: [
            { type: "p", text: "The café showed me this board: “We do not have Wi-Fi… Talk to each other. Pretend it's 1895.” For five seconds, I was annoyed. No Wi-Fi in 2026?" },
            { type: "p", text: "Then I looked around. No one was on a laptop. No one was faking a meeting. Two uncles were fighting over the last bun maska. A couple was actually talking. A kid was eating chocolate with both hands — no iPad." },
            { type: "p", text: "So I talked to the person next to me. Turns out he had also come for Landour Bakehouse's famous cheesecake. We ended up sharing it. Best conversation I'd had in months." },
            { type: "h", text: "They didn't sell coffee. They sold disconnection." },
            { type: "p", text: "Every other café sells “free high-speed Wi-Fi” so you'll stay three hours on one coffee. This one said: come, eat, talk, leave. Full house, zero ad spend, 100% vibe." },
            { type: "quote", text: "In a market full of “more features”, sometimes your best feature is saying “we don't have it”." },
        ],
    },
    {
        slug: "honest-monday-meetings",
        title: "Teams don't need another tracker. They need more honesty.",
        excerpt: "Every task said “in progress”. Nothing was moving. One simple rule fixed our Monday meetings.",
        category: "culture",
        author: "Samir Passi",
        date: "2026-10-19",
        image: "/assets/imgs/blog/monday-meeting.webp",
        imageAlt: "A golden retriever at a laptop taking notes",
        body: [
            { type: "p", text: "Our Monday meetings looked exactly like this dog. Notebook open. Pen in hand. Laptop open. Face full of sincerity." },
            { type: "p", text: "Every task was “in progress”, “on track” or “almost done”. We all nodded. No one said, “I'm actually stuck.” The tracker was updated — but the work wasn't moving." },
            { type: "h", text: "One rule" },
            { type: "p", text: "Along with updating the tracker, everyone now has to say one honest line:" },
            { type: "list", items: ["“I'm stuck here.”", "“I need help with this.”", "“I think this approach is wrong.”"] },
            { type: "p", text: "No fancy management funda. Just honest communication. It's the same culture we try to build everywhere at Marketing Makhni — fun when we can be fun, serious when we need to be, and a team that treats each other like family, even after people move on." },
            { type: "quote", text: "Clients pay us, but respect keeps us." },
        ],
    },
    {
        slug: "uttarakhand-yuva-vidyarthi-manthan",
        title: "2,67,744 entries: our campaign for the Government of Uttarakhand",
        excerpt: "How we led the social strategy and campaign film for the Mukhyamantri Yuva Vidyarthi Manthan — and what it taught us about scale.",
        category: "founder",
        author: "Kanan Gangwar",
        date: "2026-09-28",
        image: "/assets/imgs/brand/partnership-handshake.webp",
        imageAlt: "Two people reaching to shake hands across two platforms",
        body: [
            { type: "p", text: "Some projects end when you deliver them. Some stay with you a little longer. This is one of those." },
            { type: "p", text: "When we started Marketing Makhni, we were thinking about campaigns, content and brands, and trying to build something of our own. We weren't thinking about whether we'd one day be trusted with work that would reach hundreds of thousands of young people." },
            { type: "h", text: "The brief" },
            { type: "p", text: "The Government of Uttarakhand gave us the end-to-end strategy for a first-of-its-kind initiative: the Mukhyamantri Yuva Vidyarthi Manthan, built only for the youth. Students across the state wrote essays on development topics set by the government. The challenge was clear — massive reach, not just across Uttarakhand but across the country." },
            { type: "p", text: "We had worked on a small government project before that never saw the finish line, so a project of this scale was a real test." },
            { type: "h", text: "What happened" },
            {
                type: "list",
                items: [
                    "We drove the complete social media strategy.",
                    "We produced the campaign brand film and screened it at the event.",
                    "More than 2,67,744 entries came in.",
                    "140 students were selected, and their ideas are being taken into the state's policy and development plans.",
                ],
            },
            { type: "quote", text: "Communication isn't always about getting attention. Sometimes it's about giving people a reason to take part in something bigger than themselves." },
            { type: "p", text: "Looking back, I'm proud not just of the project but of everything it took to get here — the small projects, the uncertain beginnings, the crazy deadlines and the constant figuring things out. And we're still only getting started." },
        ],
    },
];

export const BLOG_POSTS: BlogPost[] = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

export const blogLink = (post: BlogPost) => `/blogs/${post.slug}`;

export const findPost = (slug: string | undefined) => BLOG_POSTS.find((post) => post.slug === slug);

export const categoryName = (id: BlogCategory) => BLOG_CATEGORIES.find((c) => c.id === id)?.label ?? id;

export const formatDate = (iso: string) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const authorProfile = (name: string) => AUTHORS[name]?.linkedin ?? AUTHORS["Team Marketing Makhni"].linkedin;
