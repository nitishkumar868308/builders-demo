
export type Lead = {
    id: string;
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    kind: string;
    date: string;
};

const LEADS_KEY = "Builders_demo_leads";
const WISHLIST_KEY = "Builders_demo_wishlist";

export function saveLead(
    lead: Omit<Lead, "id" | "date">
) {
    const current: Lead[] = JSON.parse(
        localStorage.getItem(LEADS_KEY) || "[]"
    );

    current.unshift({
        ...lead,
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
    });

    localStorage.setItem(LEADS_KEY, JSON.stringify(current));
}

export function getLeads(): Lead[] {
    if (typeof window === "undefined") return [];

    return JSON.parse(
        localStorage.getItem(LEADS_KEY) || "[]"
    );
}

export function getWishlist(): string[] {
    if (typeof window === "undefined") return [];

    return JSON.parse(
        localStorage.getItem(WISHLIST_KEY) || "[]"
    );
}

export function toggleWishlist(slug: string) {
    const current = getWishlist();

    const next = current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug];

    localStorage.setItem(
        WISHLIST_KEY,
        JSON.stringify(next)
    );

    return next;
}
