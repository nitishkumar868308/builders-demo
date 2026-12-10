
export type PortalClient = {
    id: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    joinedAt: string;
};

const CLIENT_STORAGE_KEY = "Builders-client-session";

export const DEMO_CLIENT: PortalClient = {
    id: "client-001",
    name: "James Anderson",
    email: "james.anderson@example.com",
    phone: "+254 700 000 000",
    company: "Individual Client",
    joinedAt: "2026-08-12",
};

export function getClient(): PortalClient | null {
    if (typeof window === "undefined") return null;

    try {
        const stored = localStorage.getItem(CLIENT_STORAGE_KEY);
        return stored ? JSON.parse(stored) as PortalClient : null;
    } catch {
        return null;
    }
}

export function loginClient(email: string, password: string): PortalClient {
    if (!email.trim() || !password.trim()) {
        throw new Error("Please enter your email and password.");
    }

    const client: PortalClient = {
        ...DEMO_CLIENT,
        email: email.trim().toLowerCase(),
        name: email.trim().split("@")[0]
            .split(/[._-]/)
            .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
            .join(" "),
    };

    localStorage.setItem(CLIENT_STORAGE_KEY, JSON.stringify(client));

    return client;
}

export function updateClient(
    updates: Partial<PortalClient>
): PortalClient {
    const current = getClient();

    if (!current) {
        throw new Error("Please log in again.");
    }

    const updated = { ...current, ...updates };

    localStorage.setItem(CLIENT_STORAGE_KEY, JSON.stringify(updated));

    return updated;
}

export function logoutClient(): void {
    if (typeof window !== "undefined") {
        localStorage.removeItem(CLIENT_STORAGE_KEY);
    }
}
