export const artist = {
    name: "YourArtistName",
    tagline: "Rose-tinted worlds, expressive characters & dreamy illustrations.",
    commissionOpen: true,
    slotsLabel: "Commissions Open • 3/5 Slots Available",
    email: "you@example.com",
    vgenProfile: "https://vgen.co/yourusername",
};

export const categories = ["All", "Illustration", "Character Design", "Commission"];

export const artworks = [
    {
        title: "Rose Quartz Nebula",
        category: "Illustration",
        image: "/art/sample-1.jpg",
        note: "Personal Piece • 2027",
    },
    {
        title: "Starlight Serenade",
        category: "Commission",
        image: "/art/sample-2.jpg",
        note: "Half-Body Commission • 2027",
    },
    {
        title: "Velvet Comet OC",
        category: "Character Design",
        image: "/art/sample-3.jpg",
        note: "Reference Sheet • 2026",
    },
    {
        title: "Petal Eclipse",
        category: "Illustration",
        image: "/art/sample-4.jpg",
        note: "Personal Piece • 2026",
    },
    {
        title: "Astral Teatime",
        category: "Commission",
        image: "/art/sample-5.jpg",
        note: "Full Scene Commission • 2026",
    },
    {
        title: "Moonbeam Muse",
        category: "Character Design",
        image: "/art/sample-6.jpg",
        note: "VTuber Concept • 2026",
    },
];

export type CommissionStatus = "OPEN" | "WAITLIST" | "CLOSED";

export interface CommissionTier {
    title: string;
    status: CommissionStatus;
    price: string;
    eta: string;
    vgenUrl: string;
    sampleImage: string;
    sampleFilter: string;
    description: string;
    review: {
        quote: string;
        client: string;
    };
}

export const commissionTiers: CommissionTier[] = [
    {
        title: "Icon / Bust",
        status: "OPEN",
        price: "$35",
        eta: "3–5 days",
        vgenUrl: "https://vgen.co/yourusername/service/icon-bust",
        sampleImage: "/art/sample-6.jpg",
        sampleFilter: "Character Design",
        description:
            "Rendered headshot or bust with expressive eyes, soft rose highlights, and a simple cosmic or pastel backdrop. Delivered as a 2000×2000px PNG with 1 free sketch revision.",
        review: {
            quote: "Super fast turnaround and the rose lighting made my OC look magical!",
            client: "@starry_mika",
        },
    },
    {
        title: "Half-Body Illustration",
        status: "OPEN",
        price: "$65",
        eta: "1–2 weeks",
        vgenUrl: "https://vgen.co/yourusername/service/half-body-illustration",
        sampleImage: "/art/sample-2.jpg",
        sampleFilter: "Commission",
        description:
            "Waist-up character artwork featuring detailed shading, glowing sparkles, and custom atmosphere. Includes both full background and transparent PNG files plus 2 WIP checkpoints.",
        review: {
            quote: "Loved the WIP updates at every stage—captured my character's vibe effortlessly.",
            client: "@lunar_kaito",
        },
    },
    {
        title: "Full Scene Illustration",
        status: "WAITLIST",
        price: "$115+",
        eta: "2–3 weeks",
        vgenUrl: "https://vgen.co/yourusername/service/full-scene-illustration",
        sampleImage: "/art/sample-5.jpg",
        sampleFilter: "Illustration",
        description:
            "Full-body character paired with a painted cosmic, floral, or fantasy background. Ideal for banners, gifts, or story scenes. Extra characters +75% per character.",
        review: {
            quote: "Worth every penny. The cosmic purple background and rose glow are stunning.",
            client: "@velvet_ren",
        },
    },
];

export const aboutMe = {
    avatar: "/art/avatar.png",
    greeting: "Hii, I'm YourArtistName!",
    moodBubble: "Sipping strawberry milk & sketching ✨",
    bio: "I'm a digital illustrator who loves turning dreamy ideas, soft rose palettes, and starry skies into cute character art. When I'm not drawing, you'll probably find me curating playlists, hunting for cozy indie games, or adding way too many sparkles to a canvas.",
    quickStats: [
        { icon: "🎀", label: "Pronouns", value: "she/her (or yours!)" },
        { icon: "🎨", label: "Tools", value: "Clip Studio Paint & iPad" },
        { icon: "🌙", label: "Art Vibe", value: "Rose Pink & Cosmic Cute" },
        { icon: "🍓", label: "Fuel", value: "Iced Matcha & Berries" },
    ],
    loves: [
        "Sparkly Brushes",
        "Pastel Skies",
        "Cat Ears",
        "Cozy Indie Games",
        "Late-Night Playlists",
        "Floral Aesthetics",
        "Original Characters",
    ],
    funFacts: [
        "I always add at least 3 layers of sparkles before calling a piece finished ✦",
        "My favorite part of drawing any character is rendering the eyes!",
        "I name my canvas files things like 'final_REAL_final_v4.clip'.",
        "Rainy nights + lo-fi music is my ultimate drawing superpower 🌧️",
    ],
    socials: [
        { name: "VGen", url: "https://vgen.co/yourusername" },
        { name: "Twitter / X", url: "https://x.com/yourusername" },
        { name: "Instagram", url: "https://instagram.com/yourusername" },
        { name: "Bluesky", url: "https://bsky.app/profile/yourusername" },
    ],
};

export interface ClickerPetCharacter {
    id: string;
    name: string;
    normalSprite: string;
    pressedSprite: string;
    clickSound?: string; // optional: e.g. "/clickers/pop.mp3"
    lines: string[];
    petLines: string[];
}