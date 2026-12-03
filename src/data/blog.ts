// Blog posts, adapted from what the founders and the Marketing Makhni page
// share on LinkedIn. Each post gets its own page at /blogs/:slug.
// Company facts in these posts must match docs/company-research.md.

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
    /** ISO date, used for sorting. Shown as "23 Nov 2026" only when SHOW_POST_DATES is true. */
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
    "Mayank Dhulia": {
        role: "Co-Founder, Marketing Makhni",
        image: "/assets/imgs/team/mayank-dhulia.jpg",
        linkedin: "https://www.linkedin.com/in/mayank-dhulia/",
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
        slug: "the-cafe-that-sold-no-wifi",
        title: "The café that sold “No Wi-Fi” — and won",
        excerpt: "A rusted board in Landour turned out to be the best marketing Samir saw all year.",
        category: "brand",
        author: "Samir Passi",
        date: "2026-10-20",
        image: "/assets/imgs/blog/no-wifi-cafe.webp",
        imageAlt: "A café board: We do not have Wi-Fi, talk to each other, pretend it's 1895",
        body: [
            { type: "p", text: "This board greeted me at the café: “We do not have Wi-Fi… Talk to each other. Pretend it's 1895.” For five seconds, I was annoyed. No Wi-Fi in 2026?" },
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
            { type: "p", text: "No fancy management funda. Just honest communication. It's the same culture we try to build everywhere at Marketing Makhni — fun when we can be fun, serious when we need to be, and people who treat each other like family, even after people move on." },
            { type: "quote", text: "Clients pay us, but respect keeps us." },
        ],
    },
    {
        slug: "brands-that-sell-identity",
        title: "Brands that sell identity never go out of fashion",
        excerpt: "Nike and Formula 1 teach a lesson every founder can use: people don't buy products, they buy who they want to be.",
        category: "brand",
        author: "Team Marketing Makhni",
        date: "2026-11-22",
        image: "/assets/imgs/blog/idea-logo.webp",
        imageAlt: "Marketing Makhni maze artwork",
        body: [
            { type: "p", text: "When Nike and Formula 1 come together, nobody is really selling a shoe. And nobody is really selling a logo. They're selling an identity, one that works on the track and on the street." },
            { type: "p", text: "That's why brands like this never go out of fashion. People don't wear the product. They wear what it says about them." },
            { type: "h", text: "The same playbook, at a smaller scale" },
            { type: "p", text: "You don't need an F1 budget to sell identity. Three lessons any founder can take from it:" },
            {
                type: "list",
                items: [
                    "Sell identity, not products. Gen Z doesn't buy clothes, it buys personality.",
                    "Price is positioning. Cheap gets you sales; premium gets you a brand.",
                    "Launch like culture, not like an ad. Give people something to talk about before you give them a “Shop Now” button.",
                ],
            },
            { type: "quote", text: "If your launch doesn't make people talk, it won't make them buy." },
            { type: "p", text: "Even a name can do this work. H.I.M. turned a familiar pronoun into a brand name people remember. Sometimes the first thing people remember about a brand isn't what it sells. It's what it calls itself." },
        ],
    },
    {
        slug: "good-design-is-understood-fast",
        title: "Good design is not what looks good. It's what is understood fast.",
        excerpt: "Our designer made a perfect post. Samir asked him to delete it, and it changed how we design.",
        category: "content",
        author: "Samir Passi",
        date: "2026-11-09",
        image: "/assets/imgs/blog/lightbulb-hand.webp",
        imageAlt: "A note clipped to paper reading “Clarity: more reels, less real”",
        body: [
            { type: "p", text: "My designer made a perfect post. Clean, premium, everything. He said, “Sir, this one is final. It's perfect.” I told him to delete it." },
            { type: "p", text: "I asked one question: if someone sees this for three seconds, what will they understand? He had no answer." },
            { type: "p", text: "We all make this mistake. We try to make the work beautiful. But the audience doesn't care about beauty. They care about being clear." },
            { type: "h", text: "One line before every design" },
            { type: "p", text: "Now at Marketing Makhni, before any design, we write one line on paper: what is the point of this post? If we can't write it in one line, we don't design it." },
            { type: "p", text: "Since then our revisions have dropped sharply." },
            { type: "quote", text: "Good design is not what looks good. Good design is what is understood fast." },
            { type: "p", text: "Have you ever approved a beautiful post that said nothing?" },
        ],
    },
    {
        slug: "free-dhaniya-loyalty-programme",
        title: "Makhni Bites Ep 02: Free dhaniya is not free. It's a loyalty programme.",
        excerpt: "What the sabzi wala and the pani puri bhaiya know about retention that most brands don't.",
        category: "brand",
        author: "Team Marketing Makhni",
        date: "2026-11-01",
        image: "/assets/imgs/blog/flaming-skillet.webp",
        imageAlt: "A hand holding blocks of creative tools",
        body: [
            { type: "p", text: "Ever noticed how your sabzi wala never says no to free dhaniya? You buy ₹40 of vegetables and he throws in coriander worth maybe ₹2. No loyalty card. No “download our app to unlock this offer”. No points. And somehow, you keep going back." },
            { type: "p", text: "That little bunch costs him ₹2, but it buys him something far more valuable: your next visit. And that next visit slowly turns into loyalty." },
            { type: "h", text: "The one free puri" },
            { type: "p", text: "Six pani puris for ₹30, and then one free sukha puri at the end. He knows it costs him ₹2. You know it too. But you walk away feeling like his VIP customer. You don't remember the six you paid for. You remember the one you got for free." },
            { type: "quote", text: "The best brands spend lakhs to make you feel like a VIP. Pani puri bhaiya does it with masala and a smile." },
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
        slug: "good-better-best-pricing",
        title: "Makhni Bites Ep 01: Why the wedding photographer gives you three packages",
        excerpt: "Good, Better, Best. The pricing trick every shaadi season runs on, and why your brand should borrow it.",
        category: "brand",
        author: "Team Marketing Makhni",
        // Sort key only (keeps Ep 01 before Ep 02). Dates are hidden until the real LinkedIn dates are added.
        date: "2026-10-30",
        image: "/assets/imgs/blog/coin-stack-collage.webp",
        imageAlt: "Chess pieces on a board, Marketing Makhni strategy artwork",
        body: [
            { type: "p", text: "Ask a wedding photographer for a quote and you rarely get one number. You get three packages. A basic one. A middle one with a little more. And a premium one with everything." },
            { type: "p", text: "That's Good-Better-Best pricing. It looks like a menu. It's actually a strategy." },
            { type: "h", text: "What the three packages are really doing" },
            {
                type: "list",
                items: [
                    "The question changes from “Should we book him?” to “Which package should we book?”",
                    "The premium package makes the middle one feel reasonable, even generous.",
                    "The basic package keeps the door open for smaller budgets, so nobody walks away empty-handed.",
                ],
            },
            { type: "quote", text: "Don't give customers a price. Give them a choice." },
            { type: "h", text: "What this means for your brand" },
            { type: "p", text: "One price asks for a yes or a no. Three options start a conversation. Whether you sell services, software or chai, think about what your good, better and best look like, and what each one says about you." },
            { type: "p", text: "So, how many plates are on your menu?" },
        ],
    },
    {
        slug: "viral-is-luck-relatable-is-strategy",
        title: "Viral is luck. Relatable is strategy.",
        excerpt: "A client asked us to make him go viral. We made him relatable instead.",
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
            { type: "p", text: "The result? Not two million views. Inbound leads from people who actually got him." },
            { type: "h", text: "That's the whole Marketing Makhni philosophy" },
            { type: "p", text: "We don't make you viral. We make you relatable, and relatable brings business. People don't share content; they share feelings. If your content has no dil, no algorithm will save it." },
            { type: "p", text: "It's also why we filter clients. We are not for you if you want a mountain of followers overnight, viral reel tricks or a copy of your competitor's page. We are for you if you want the right people to actually understand your brand, and content that brings DMs, not just likes." },
            { type: "quote", text: "We don't do shortcuts. We do flavour." },
        ],
    },
    {
        slug: "uttarakhand-yuva-vidyarthi-manthan",
        title: "What the Mukhyamantri Yuva Vidyarthi Manthan taught us",
        excerpt: "We led the social media strategy and produced the campaign film for the Government of Uttarakhand's Mukhyamantri Yuva Vidyarthi Manthan. Here's what it taught us.",
        category: "founder",
        author: "Team Marketing Makhni",
        date: "2026-09-28",
        image: "/assets/imgs/brand/partnership-handshake.webp",
        imageAlt: "Two people reaching to shake hands across two platforms",
        body: [
            { type: "p", text: "Some projects end when you deliver them. Some stay with you a little longer. This is one of those." },
            { type: "p", text: "When we started Marketing Makhni, we were thinking about campaigns, content and brands, and trying to build something of our own. A state government programme for students wasn't on our menu yet." },
            { type: "h", text: "The brief" },
            { type: "p", text: "The Mukhyamantri Yuva Vidyarthi Manthan is the Government of Uttarakhand's programme for Class 11 and 12 students, built around one question: “What should my Uttarakhand of dreams be like?” The communication brief was clear: reach students across Uttarakhand, and take the conversation across the country." },
            { type: "p", text: "We had worked on a small government project before that never saw the finish line, so a brief of this size was a real test." },
            { type: "h", text: "What we did" },
            {
                type: "list",
                items: [
                    "We led the social media strategy for the campaign.",
                    "We produced the campaign film, which was screened at the event.",
                ],
            },
            { type: "h", text: "The programme" },
            { type: "p", text: "The programme drew 2,67,744 student entries, and 140 students were selected for a dialogue in Dehradun. Those entries belong to the students who sat down and wrote about their state. We're proud our work was part of the conversation around it." },
            { type: "quote", text: "Communication isn't always about getting attention. Sometimes it's about giving people a reason to take part in something bigger than themselves." },
            { type: "p", text: "Looking back, we're proud not just of the project but of everything it took to get here: the small projects, the uncertain beginnings, the crazy deadlines and all the figuring-out along the way. And we're still only getting started." },
        ],
    },
    {
        slug: "one-step-garba-strategy",
        title: "Your algorithm didn't kill your reach. Your one-step Garba strategy did.",
        excerpt: "Every Navratri has that one dancer who learns a single step from a reel and repeats it for three hours. Most brands post the same way.",
        category: "content",
        author: "Team Marketing Makhni",
        date: "2026-10-18",
        image: "/assets/imgs/blog/fintech-hands-collage.webp",
        imageAlt: "A team on ladders fitting together a giant red puzzle",
        body: [
            { type: "p", text: "You know that one person at Garba. They learn ONE step from a reel. Then they do it for three hours straight. Full confidence. Zero variation." },
            { type: "p", text: "We love their energy. But that's also how most brands show up on social media right now. Same hook. Same format. Same “viral” audio on loop. Week after week, the feed does the same step, and then everyone blames the algorithm when reach drops." },
            { type: "h", text: "Growing brands know when to change the step" },
            { type: "p", text: "The brands that actually grow don't do one step better. They read the floor and change the step at the right moment:" },
            {
                type: "list",
                items: [
                    "When to slow down and tell a story.",
                    "When to go loud and get seen.",
                    "When to pause and let people come to you.",
                ],
            },
            { type: "quote", text: "That is not content. That is choreography." },
            { type: "h", text: "How we build the full routine" },
            { type: "p", text: "At Marketing Makhni, we don't hand you one move and wish you luck. We build the whole choreography, and we keep rehearsing it:" },
            { type: "list", items: ["Plan.", "Create.", "Analyse.", "Improve.", "Repeat."] },
            { type: "p", text: "That loop is the difference between a brand that dances all night and a brand that runs out of steps by 10 PM. Some posts are there to entertain, some to explain, some simply to stay in people's minds. Together they make a routine, and a routine is what people remember." },
            { type: "p", text: "We don't do half plates. Only full brand vibes." },
            { type: "p", text: "So be honest: is your brand stuck on one step? Which content format do you think you're overusing right now?" },
        ],
    },
    {
        slug: "be-vijay-not-the-police",
        title: "2nd October ko kahan the aap? Be Vijay, not the police.",
        excerpt: "Drishyam's satsang story is the best lesson in brand recall we know. Performance gets today's sale. A story gets remembered for years.",
        category: "brand",
        author: "Team Marketing Makhni",
        date: "2026-10-25",
        image: "/assets/imgs/blog/binoculars-red.webp",
        imageAlt: "A deep red backdrop with soft folds of light",
        body: [
            { type: "p", text: "“2nd October ko kahan the aap?” (Where were you on 2nd October?)" },
            { type: "p", text: "Satsang. Pav bhaji. A film. If you've watched Drishyam, you can probably finish the answer yourself." },
            { type: "p", text: "It was a lie that an entire village remembered as truth, for years. Because Vijay didn't sell a fact. He sold a story. And honestly, that's exactly what we do in marketing." },
            { type: "h", text: "The two types of marketers" },
            {
                type: "list",
                items: [
                    "The police. “Leads kahan hai? Sale kyu nahi aaya?” (Where are the leads? Why hasn't the sale come in?) Always chasing proof, always asking for today's number.",
                    "Vijay. He understood that the real game is recall. If you can make people remember your story, you don't need to chase them. They come to you.",
                ],
            },
            { type: "p", text: "Both have their place in the kitchen. But they cook very different dishes." },
            { type: "quote", text: "Performance marketing will get you today's sale. But that satsang story? That will get you remembered for years." },
            { type: "h", text: "Recall is the long game" },
            { type: "p", text: "Most brands are busy being the police. Every post asks for a click, every campaign is judged by the end of the week, and nothing is built to be remembered. The story gets cut because it doesn't show up in tomorrow's report." },
            { type: "p", text: "The brands we still remember did the opposite. Think of the ads you can still hum years later, without anyone asking you to." },
            { type: "p", text: "So keep running the numbers. But give people a story worth repeating too. Be Vijay." },
            { type: "p", text: "Which brand did this satsang thing perfectly for you?" },
        ],
    },
    {
        slug: "everyone-has-a-diwali-offer",
        title: "Everyone has a Diwali offer. What's different in yours?",
        excerpt: "An imagined chat between Jethalal and Bapuji, and a feed full of “50% OFF”. Why the dhamaka never comes from the discount.",
        category: "brand",
        author: "Team Marketing Makhni",
        date: "2026-11-08",
        image: "/assets/imgs/blog/pot-imagination.webp",
        imageAlt: "A hand holding blocks of creative tools",
        body: [
            { type: "p", text: "Picture Jethalal running in, all excited: “Bapuji, I put a Diwali offer!”" },
            { type: "p", text: "And Bapuji, not even looking up: “Everyone did. What is different in yours?”" },
            { type: "p", text: "Exactly. Every festive season, the feed turns into one long shout: “50% OFF! 50% OFF!” And because everyone is shouting the same thing, no one is listening anymore." },
            { type: "quote", text: "Dhamaka doesn't come from the offer. It comes from the idea." },
            { type: "h", text: "Clean the feed, not just the house" },
            { type: "p", text: "Your mom cleaned the whole house for Diwali. When will you clean your boring feed?" },
            {
                type: "list",
                items: ["House: shiny.", "Heart: clean.", "Feed: same template for six months."],
            },
            { type: "p", text: "Your customer wants something new, and you're serving last year's leftovers. This Diwali, do one thing: throw the boring posts out and bring the tadka in." },
            { type: "h", text: "Don't just trend. Stay." },
            { type: "p", text: "Think of the festive feed as a sky full of sparklers. Loud for three seconds, gone in a minute. The brands worth remembering are more like a diya: slow, steady and lit all night." },
            { type: "p", text: "That's how we try to build brands at Marketing Makhni. Campaigns, content and PR that don't just trend, they stay. An offer can get you a spike. An idea is what makes people remember why they came to you in the first place." },
            { type: "p", text: "Offer toh sabke paas hai. Makhni sirf humare paas. (Everyone has an offer. Only we have the makhni.)" },
            { type: "p", text: "So this festive season, before you design the discount banner, ask Bapuji's question first: what is different in yours?" },
        ],
    },
    {
        slug: "your-diwali-post-is-soan-papdi",
        title: "Your Diwali post is the Soan Papdi of LinkedIn",
        excerpt: "Everyone gets it. No one eats it. It just travels from one house to another. Sound like your festive content?",
        category: "content",
        author: "Team Marketing Makhni",
        date: "2026-11-07",
        image: "/assets/imgs/blog/flaming-wok.webp",
        imageAlt: "A Marketing Makhni sticker on a pole",
        body: [
            { type: "p", text: "Your Diwali post is the Soan Papdi of LinkedIn." },
            { type: "p", text: "Everyone gets it. No one eats it. It just travels from one house to another." },
            { type: "p", text: "Your post is doing the same. Travelling from one feed to another, with no one stopping. Honestly, even Soan Papdi has a better travel history than your festive greeting." },
            { type: "h", text: "We've all seen this one before" },
            { type: "p", text: "It's like that forwarded WhatsApp message from your Chachu. Same every year. No one reads it. Everyone forwards it." },
            { type: "p", text: "And there's always that one relative who says, “Beta, kha lo, acha hai” (go on, have some, it's good), but no one believes him." },
            { type: "p", text: "We'll put our hands up too: our own feeds have passed a few boxes of Soan Papdi along. Everyone posting, no one stopping." },
            { type: "h", text: "What makes people ask for one more plate" },
            { type: "p", text: "A festival post doesn't fail because it's a festival post. It fails because it's the same box everyone else is passing around. The diyas, the rangoli, the generic wish in a nice font. It's polite, it's safe, and it's forgotten before the next scroll." },
            {
                type: "list",
                items: [
                    "Say something only your brand would say.",
                    "Make it feel like it was cooked for your people, not forwarded to them.",
                    "If it wouldn't make you stop scrolling, it won't make anyone else stop either.",
                ],
            },
            { type: "quote", text: "Don't be Soan Papdi. Be Makhni. The one people ask, “One more plate, please?”" },
        ],
    },
    {
        slug: "exposure-de-denge",
        title: "“Exposure de denge”: why marketing is sales ka petrol",
        excerpt: "Big-brand branding, overnight virality, award-winning content. Budget: zero. The pitch every agency has heard, and the rule we made because of it.",
        category: "founder",
        author: "Samir Passi",
        date: "2026-10-10",
        image: "/assets/imgs/team/samir-passi.jpg",
        imageAlt: "Samir Passi, founder of Marketing Makhni",
        body: [
            { type: "p", text: "It usually goes something like this." },
            { type: "p", text: "Founder: “Samir, we need very solid marketing. I expect fireworks for our brand.”" },
            { type: "p", text: "Me: “Love the energy. Budget kya socha hai iske liye?” (What budget have you thought of for this?)" },
            { type: "p", text: "Founder: “Dekho, budget toh saara product pe lag raha hai. But you will get full exposure!” (Look, the whole budget is going into the product. But you'll get full exposure!)" },
            { type: "p", text: "Me: “Full exposure toh mil jayega, par exposure se EMI nahi bharti, bhaiya.” (I'll get exposure, sure, but exposure doesn't pay the EMI.)" },
            { type: "h", text: "The wishlist" },
            { type: "p", text: "We've had this call more times than we can count. After about 50 of them, we noticed the founder always wants:" },
            {
                type: "list",
                items: ["Big-brand branding", "Overnight virality", "Award-winning content"],
            },
            { type: "p", text: "Budget: zero. But “future mein dekh lenge” (we'll sort it out later)." },
            { type: "h", text: "The rule we made" },
            { type: "p", text: "So after those 50 calls, we made a simple rule: we only work with founders who respect marketing as much as they respect their product." },
            { type: "p", text: "That's not about being difficult. It's about being honest with each other from the first call. A founder who has put everything into the product deserves a brand that does the product justice, and that needs the same seriousness the product got." },
            { type: "h", text: "Marketing is sales ka petrol" },
            { type: "p", text: "Marketing isn't a side job for whoever has a free afternoon. It's the petrol that sales runs on." },
            { type: "p", text: "Without petrol, even the best car stays in the garage. Without marketing, even the best product stays a secret." },
            { type: "p", text: "If you also believe marketing is sales ka petrol, not “free ka kaam” (free work), our DMs are open, and so is our kitchen, for founders who actually value marketing." },
            { type: "p", text: "Let's build flavour, not just followers." },
        ],
    },
    {
        slug: "the-finisher-has-finished",
        title: "The Finisher has finished. Your brand shouldn't.",
        excerpt: "Dhoni didn't just win matches. He won trust, patience and the last over. What that teaches a brand about lasting.",
        category: "brand",
        author: "Team Marketing Makhni",
        date: "2026-11-19",
        image: "/assets/imgs/blog/ctrl-key.webp",
        imageAlt: "Chess pieces on a board, Marketing Makhni strategy artwork",
        body: [
            { type: "p", text: "The Finisher has finished. Your brand shouldn't." },
            { type: "p", text: "Dhoni didn't just win matches. He won trust. He won patience. He won the last over." },
            { type: "h", text: "What great marketing borrows from Thala" },
            { type: "p", text: "That's what great marketing does too. Not noise. Not hype. Just three things, again and again:" },
            {
                type: "list",
                items: [
                    "Consistency: showing up the same way, match after match, so people know what to expect from you.",
                    "Calm: not panicking into every trend or every discount when the pressure builds.",
                    "A finish people remember: the moment that stays in someone's head long after the scroll.",
                ],
            },
            { type: "h", text: "Noise fades. Trust stays." },
            { type: "p", text: "Hype is easy to buy. A loud launch, a trending audio, a week of discounts. It gets attention, and then it's gone. Trust is slower to cook. It comes from showing up with the same calm, the same voice and the same promise, long after the launch post has scrolled away." },
            { type: "p", text: "Most brands want the big six on the first ball. The brands that last are the ones that build trust over by over, so that when the moment comes, people already believe in them." },
            { type: "quote", text: "He retired from the pitch. Your brand should never retire from people's minds." },
            { type: "p", text: "Build a brand that lasts like Dhoni. If you want help planning the long innings, the Marketing Makhni kitchen is open." },
        ],
    },
    {
        slug: "your-face-can-change-your-style-should-not",
        title: "Your face can change. Your style should not.",
        excerpt: "A new James Bond, an Omega question and a lesson about what really keeps a brand famous for decades.",
        category: "brand",
        author: "Team Marketing Makhni",
        date: "2026-11-17",
        image: "/assets/imgs/blog/paper-airplane-imagination.webp",
        imageAlt: "Marketing Makhni maze artwork",
        body: [
            { type: "p", text: "Every time a new actor is cast as James Bond, the internet fights about it." },
            { type: "p", text: "Some say he'll be a bad Bond. Some say he'll be the best Bond. Everyone has an opinion on the new face." },
            { type: "h", text: "The real fight is on the wrist" },
            { type: "p", text: "But there's always one more question, and it's the one marketers should watch: which watch will he wear? Bond and Omega have been paired for decades, so a new face always brings the wrist into the conversation." },
            { type: "p", text: "That is the real story. Because it isn't really about a watch. It's about what makes Bond, Bond." },
            { type: "h", text: "Why Bond has lasted for decades" },
            { type: "p", text: "Bond has stayed famous for decades because the actor changes, but the character doesn't. Same suit. Same car. Same swagger. Fans may argue about every new face, but they never have to wonder who the character is." },
            { type: "p", text: "Brands go through the same thing. New team, new agency, new founder, new logo refresh. Faces change, and that's fine. What shouldn't change is the thing people come back for:" },
            {
                type: "list",
                items: [
                    "The way you talk to your people.",
                    "The look and feel they recognise in one glance.",
                    "The promise you keep, whoever is behind the counter.",
                ],
            },
            { type: "quote", text: "Your face can change. Your style should not." },
        ],
    },
    {
        slug: "panthera-great-indian-beer-fest",
        title: "Behind the counters: Panthera at the Great Indian Beer Fest, Delhi",
        excerpt: "Panthera (Alcoverse) was title sponsor at the Great Indian Beer Fest in Delhi. We handled the creatives and on-ground operations. Here's the kitchen behind the show.",
        category: "culture",
        author: "Samir Passi",
        date: "2026-10-12",
        image: "/assets/imgs/brand/partnership-handshake.webp",
        imageAlt: "Two people reaching to shake hands across two platforms",
        body: [
            { type: "p", text: "Delhi was thirsty, and we came prepared." },
            { type: "p", text: "Panthera, under Alcoverse, was the title sponsor at the Great Indian Beer Fest in Delhi. Marketing Makhni handled the creatives and on-ground operations for the brand, and it turned into a fest we won't forget." },
            { type: "h", text: "The real show is behind the stage" },
            { type: "p", text: "For a show this big, the work you don't see is what makes it look easy. The brand team set the vision. Our job was to make sure their zone looked, felt and ran the way it should, from the first visitor to the last." },
            {
                type: "list",
                items: [
                    "Every creative for the Panthera zone, from the first sketch to the last standee.",
                    "Sleek standees and bar counters by Kanan and Mayank.",
                    "Interviews, discussions, scripts and collabs by Vedant and Koustubhi, to keep Panthera in the conversation.",
                ],
            },
            { type: "h", text: "What an on-ground brief teaches you" },
            { type: "p", text: "Social media gives you time to fix a post. An event doesn't. The standee is either there or it isn't. The counter either looks like the brand or it doesn't. Every creative decision gets tested by real people walking past, in real time." },
            { type: "quote", text: "Here's to building unforgettable brand experiences, and raising the bar higher every single time." },
            { type: "p", text: "To everyone who dropped by the zone and spent time with the brand: thank you for the love you showed Panthera and Alcoverse. And to the team who cooked this one up, you made it look easy. We know it wasn't." },
        ],
    },
];

export const BLOG_POSTS: BlogPost[] = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

export const blogLink = (post: BlogPost) => `/blogs/${post.slug}`;

export const findPost = (slug: string | undefined) => BLOG_POSTS.find((post) => post.slug === slug);

export const categoryName = (id: BlogCategory) => BLOG_CATEGORIES.find((c) => c.id === id)?.label ?? id;

/**
 * The dates above are not the real LinkedIn post dates yet, so they only order the
 * posts. Set this to true once every date is replaced with the real one.
 */
export const SHOW_POST_DATES = false;

/** Display date for a post, or "" while dates are hidden. */
export const formatDate = (iso: string) =>
    SHOW_POST_DATES
        ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
        : "";

export const authorProfile = (name: string) => AUTHORS[name]?.linkedin ?? AUTHORS["Team Marketing Makhni"].linkedin;
