
export type DemoLead = {
    id: string;
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    kind: "contact" | "enquiry" | "site-visit";
    date: string;
};

const STORAGE_KEY = "Builders_demo_leads";

export function saveLead(
    input: Omit<DemoLead, "id" | "date">
): DemoLead {
    if (typeof window === "undefined") {
        throw new Error("Lead storage is only available in the browser.");
    }

    const existing = localStorage.getItem(STORAGE_KEY);
    let leads: DemoLead[] = [];

    if (existing) {
        try {
            const parsed: unknown = JSON.parse(existing);
            if (Array.isArray(parsed)) {
                leads = parsed as DemoLead[];
            }
        } catch {
            leads = [];
        }
    }

    const lead: DemoLead = {
        ...input,
        id:
            typeof crypto !== "undefined" && "randomUUID" in crypto
                ? crypto.randomUUID()
                : `lead-${Date.now()}`,
        date: new Date().toISOString(),
    };

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([lead, ...leads])
    );

    return lead;
}
