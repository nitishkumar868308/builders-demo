"use client";

import { useParams } from "next/navigation";
import AdminWorkspace from "@/components/admin-workspace";

const aliases: Record<string, string> = {
    developments: "projects",
    units: "properties",
    leads: "enquiries",
    "site-visits": "visits",
    agents: "team",
    "team-members": "team",
    "website-content": "content",
    "activity-logs": "activity",
    reports: "analytics",
    "my-profile": "profile",
    "staff-roles": "staff",
    "property-categories": "categories",
};

export default function AdminSectionPage() {
    const params = useParams<{ section: string }>();
    const section = aliases[params.section] ?? params.section;

    return <AdminWorkspace section={section} />;
}