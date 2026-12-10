
export type AdminUser = {
    id: string;
    name: string;
    email: string;
    role: string;
    department: string;
};

const ADMIN_SESSION_KEY = "Builders-admin-session";

export const demoAdmin: AdminUser = {
    id: "ADM-001",
    name: "Daniel Mwangi",
    email: "admin@Builders.co.ke",
    role: "Super Administrator",
    department: "Management",
};

export function getAdminSession(): AdminUser | null {
    if (typeof window === "undefined") return null;

    try {
        const session = localStorage.getItem(ADMIN_SESSION_KEY);

        if (!session) return null;

        return JSON.parse(session) as AdminUser;
    } catch {
        return null;
    }
}

export function loginAdmin(
    email: string,
    password: string
): AdminUser {
    if (
        email.trim().toLowerCase() !== "admin@Builders.co.ke" ||
        password !== "Admin@123"
    ) {
        throw new Error("Invalid demo administrator credentials.");
    }

    localStorage.setItem(
        ADMIN_SESSION_KEY,
        JSON.stringify(demoAdmin)
    );

    return demoAdmin;
}

export function logoutAdmin() {
    if (typeof window !== "undefined") {
        localStorage.removeItem(ADMIN_SESSION_KEY);
    }
}
