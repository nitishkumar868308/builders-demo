
export type AdminRecord = {
    id: string;
    name: string;
    status: string;
    category?: string;
    location?: string;
    amount?: string;
    email?: string;
    phone?: string;
    date?: string;
    description?: string;
    role?: string;
    [key: string]: string | undefined;
};

export type AdminField = {
    key: string;
    label: string;
    placeholder: string;
    type?: "text" | "email" | "tel" | "date" | "textarea" | "select";
    options?: string[];
};

export type AdminModule = {
    title: string;
    subtitle: string;
    singular: string;
    fields: AdminField[];
    records: AdminRecord[];
    readOnly?: boolean;
};

const propertyFields: AdminField[] = [
    { key: "name", label: "Property name", placeholder: "e.g. Builders Heights" },
    { key: "category", label: "Property type", placeholder: "Select property type", type: "select", options: ["Apartment", "Villa", "Townhouse", "Penthouse", "Commercial"] },
    { key: "location", label: "Location", placeholder: "e.g. Westlands, Nairobi" },
    { key: "amount", label: "Price (KES)", placeholder: "e.g. 12500000" },
    { key: "status", label: "Status", placeholder: "Select status", type: "select", options: ["Available", "Reserved", "Sold", "Coming Soon"] },
    { key: "description", label: "Description", placeholder: "Add property details...", type: "textarea" },
];

const projectFields: AdminField[] = [
    { key: "name", label: "Development name", placeholder: "e.g. Builders Residences" },
    { key: "category", label: "Development type", placeholder: "Select type", type: "select", options: ["Residential", "Commercial", "Mixed Use", "Hospitality"] },
    { key: "location", label: "Location", placeholder: "e.g. Kilimani, Nairobi" },
    { key: "status", label: "Project status", placeholder: "Select status", type: "select", options: ["Planning", "Under Construction", "Completed", "On Hold"] },
    { key: "date", label: "Expected completion", placeholder: "", type: "date" },
    { key: "description", label: "Project overview", placeholder: "Write project overview...", type: "textarea" },
];

const enquiryFields: AdminField[] = [
    { key: "name", label: "Client name", placeholder: "Full name" },
    { key: "email", label: "Email", placeholder: "client@example.com", type: "email" },
    { key: "phone", label: "Phone", placeholder: "+254...", type: "tel" },
    { key: "category", label: "Interested in", placeholder: "Property or development" },
    { key: "status", label: "Enquiry status", placeholder: "Select status", type: "select", options: ["New", "Contacted", "Qualified", "Converted", "Closed"] },
    { key: "description", label: "Message", placeholder: "Enquiry details...", type: "textarea" },
];

const clientFields: AdminField[] = [
    { key: "name", label: "Client name", placeholder: "Full name" },
    { key: "email", label: "Email", placeholder: "client@example.com", type: "email" },
    { key: "phone", label: "Phone", placeholder: "+254...", type: "tel" },
    { key: "category", label: "Client type", placeholder: "Select type", type: "select", options: ["Buyer", "Investor", "Tenant", "Corporate"] },
    { key: "status", label: "Relationship", placeholder: "Select status", type: "select", options: ["Active", "Prospective", "Inactive"] },
];

const visitFields: AdminField[] = [
    { key: "name", label: "Visitor / client name", placeholder: "Full name" },
    { key: "category", label: "Property", placeholder: "Property name" },
    { key: "date", label: "Visit date", placeholder: "", type: "date" },
    { key: "phone", label: "Contact number", placeholder: "+254...", type: "tel" },
    { key: "status", label: "Visit status", placeholder: "Select status", type: "select", options: ["Scheduled", "Confirmed", "Completed", "Cancelled"] },
    { key: "description", label: "Notes", placeholder: "Visit notes...", type: "textarea" },
];

const teamFields: AdminField[] = [
    { key: "name", label: "Team member name", placeholder: "Full name" },
    { key: "role", label: "Role / designation", placeholder: "e.g. Property Consultant" },
    { key: "email", label: "Email", placeholder: "name@example.com", type: "email" },
    { key: "phone", label: "Phone", placeholder: "+254...", type: "tel" },
    { key: "status", label: "Status", placeholder: "Select status", type: "select", options: ["Active", "On Leave", "Inactive"] },
];

const serviceFields: AdminField[] = [
    { key: "name", label: "Service name", placeholder: "e.g. Property Development" },
    { key: "category", label: "Service category", placeholder: "e.g. Real Estate" },
    { key: "status", label: "Visibility", placeholder: "Select visibility", type: "select", options: ["Published", "Draft"] },
    { key: "description", label: "Description", placeholder: "Describe this service...", type: "textarea" },
];

const contentFields: AdminField[] = [
    { key: "name", label: "Content title", placeholder: "e.g. About Builders" },
    { key: "category", label: "Content section", placeholder: "Select section", type: "select", options: ["Homepage", "About Us", "Our Approach", "Contact", "Footer"] },
    { key: "status", label: "Publishing status", placeholder: "Select status", type: "select", options: ["Published", "Draft"] },
    { key: "description", label: "Content text", placeholder: "Write website content...", type: "textarea" },
];

const notificationFields: AdminField[] = [
    { key: "name", label: "Notification title", placeholder: "Notification title" },
    { key: "category", label: "Notification type", placeholder: "Select type", type: "select", options: ["General", "Property", "Enquiry", "System", "Reminder"] },
    { key: "status", label: "Status", placeholder: "Select status", type: "select", options: ["Unread", "Read", "Archived"] },
    { key: "description", label: "Message", placeholder: "Write notification...", type: "textarea" },
];

const staffFields: AdminField[] = [
    { key: "name", label: "Staff member", placeholder: "Full name" },
    { key: "email", label: "Email", placeholder: "staff@example.com", type: "email" },
    { key: "role", label: "Access role", placeholder: "Select role", type: "select", options: ["Administrator", "Property Manager", "Sales Agent", "Content Editor", "Viewer"] },
    { key: "status", label: "Account status", placeholder: "Select status", type: "select", options: ["Active", "Pending", "Suspended"] },
];

const sample = (items: Partial<AdminRecord>[]): AdminRecord[] =>
    items.map((item, index) => ({
        id: `AG-${String(index + 1).padStart(3, "0")}`,
        name: item.name ?? "Untitled",
        status: item.status ?? "Active",
        ...item,
    }));

export const adminModules: Record<string, AdminModule> = {
    projects: {
        title: "Projects & Developments",
        subtitle: "Manage development projects and their progress.",
        singular: "Project",
        fields: projectFields,
        records: sample([
            { name: "Builders Residences", category: "Residential", location: "Kilimani, Nairobi", status: "Under Construction", date: "2027-06-30" },
            { name: "The Green Court", category: "Mixed Use", location: "Westlands, Nairobi", status: "Planning", date: "2028-03-31" },
            { name: "Parkview Commercial", category: "Commercial", location: "Upper Hill, Nairobi", status: "Completed", date: "2026-10-30" },
        ]),
    },
    properties: {
        title: "Properties & Units",
        subtitle: "Manage property listings, availability and indicative prices.",
        singular: "Property",
        fields: propertyFields,
        records: sample([
            { name: "Builders Heights - Unit A04", category: "Apartment", location: "Westlands, Nairobi", amount: "12,500,000", status: "Available" },
            { name: "Green Court - Unit B12", category: "Apartment", location: "Kilimani, Nairobi", amount: "9,800,000", status: "Reserved" },
            { name: "Parkview Villa 01", category: "Villa", location: "Karen, Nairobi", amount: "32,000,000", status: "Coming Soon" },
        ]),
    },
    enquiries: {
        title: "Enquiries & Leads",
        subtitle: "Track incoming enquiries and follow-up progress.",
        singular: "Enquiry",
        fields: enquiryFields,
        records: sample([
            { name: "James Kamau", email: "james@example.com", phone: "+254 700 000 101", category: "Builders Heights", status: "New" },
            { name: "Grace Wanjiku", email: "grace@example.com", phone: "+254 700 000 102", category: "Green Court", status: "Contacted" },
            { name: "Peter Otieno", email: "peter@example.com", phone: "+254 700 000 103", category: "Parkview Villa", status: "Qualified" },
        ]),
    },
    clients: {
        title: "Clients",
        subtitle: "Manage client relationships and contact details.",
        singular: "Client",
        fields: clientFields,
        records: sample([
            { name: "James Kamau", email: "james@example.com", phone: "+254 700 000 101", category: "Buyer", status: "Active" },
            { name: "Grace Wanjiku", email: "grace@example.com", phone: "+254 700 000 102", category: "Investor", status: "Prospective" },
            { name: "Peter Otieno", email: "peter@example.com", phone: "+254 700 000 103", category: "Corporate", status: "Active" },
        ]),
    },
    visits: {
        title: "Site Visits",
        subtitle: "Schedule and monitor property viewing appointments.",
        singular: "Site Visit",
        fields: visitFields,
        records: sample([
            { name: "James Kamau", category: "Builders Heights", date: "2026-12-15", phone: "+254 700 000 101", status: "Confirmed" },
            { name: "Grace Wanjiku", category: "Green Court", date: "2026-12-17", phone: "+254 700 000 102", status: "Scheduled" },
        ]),
    },
    team: {
        title: "Team & Agents",
        subtitle: "Manage staff and property consultants.",
        singular: "Team Member",
        fields: teamFields,
        records: sample([
            { name: "Daniel Mwangi", role: "Property Manager", email: "daniel@example.com", phone: "+254 700 000 201", status: "Active" },
            { name: "Sarah Njeri", role: "Sales Consultant", email: "sarah@example.com", phone: "+254 700 000 202", status: "Active" },
        ]),
    },
    services: {
        title: "Services",
        subtitle: "Manage the services displayed on the public website.",
        singular: "Service",
        fields: serviceFields,
        records: sample([
            { name: "Property Development", category: "Development", status: "Published" },
            { name: "Real Estate Consultancy", category: "Consultancy", status: "Published" },
            { name: "Property Investment Advisory", category: "Advisory", status: "Draft" },
        ]),
    },
    content: {
        title: "Website Content",
        subtitle: "Manage website sections and publishing status.",
        singular: "Content Item",
        fields: contentFields,
        records: sample([
            { name: "Homepage Hero", category: "Homepage", status: "Published" },
            { name: "Our Story", category: "About Us", status: "Published" },
            { name: "Investment Approach", category: "Our Approach", status: "Draft" },
        ]),
    },
    notifications: {
        title: "Notifications",
        subtitle: "Manage internal notifications and reminders.",
        singular: "Notification",
        fields: notificationFields,
        records: sample([
            { name: "New enquiry received", category: "Enquiry", status: "Unread", description: "A new enquiry has been received. Demo notification." },
            { name: "Site visit reminder", category: "Reminder", status: "Unread", description: "A site visit is coming up. Demo notification." },
            { name: "Property status updated", category: "Property", status: "Read", description: "A property record was updated. Demo notification." },
        ]),
    },
    staff: {
        title: "Staff & Roles",
        subtitle: "Manage admin team members and demo access roles.",
        singular: "Staff Member",
        fields: staffFields,
        records: sample([
            { name: "Daniel Mwangi", email: "daniel@example.com", role: "Administrator", status: "Active" },
            { name: "Sarah Njeri", email: "sarah@example.com", role: "Sales Agent", status: "Active" },
            { name: "Kevin Maina", email: "kevin@example.com", role: "Content Editor", status: "Pending" },
        ]),
    },
    testimonials: {
        title: "Testimonials",
        subtitle: "Manage illustrative testimonials for the website preview.",
        singular: "Testimonial",
        fields: [
            { key: "name", label: "Client display name", placeholder: "e.g. Client name (demo)" },
            { key: "category", label: "Client type", placeholder: "e.g. Property buyer" },
            { key: "status", label: "Visibility", placeholder: "Select status", type: "select", options: ["Published", "Draft"] },
            { key: "description", label: "Testimonial text", placeholder: "Enter sample testimonial text...", type: "textarea" },
        ],
        records: sample([
            { name: "Sample Client A", category: "Property Buyer", status: "Draft", description: "Illustrative testimonial content for design preview only." },
            { name: "Sample Client B", category: "Investor", status: "Draft", description: "Illustrative testimonial content for design preview only." },
        ]),
    },
    documents: {
        title: "Documents",
        subtitle: "Track demo project and client document records.",
        singular: "Document",
        fields: [
            { key: "name", label: "Document name", placeholder: "e.g. Project brochure" },
            { key: "category", label: "Document type", placeholder: "Select type", type: "select", options: ["Brochure", "Agreement", "Identity", "Project File", "Other"] },
            { key: "date", label: "Document date", placeholder: "", type: "date" },
            { key: "status", label: "Status", placeholder: "Select status", type: "select", options: ["Available", "Pending", "Archived"] },
        ],
        records: sample([
            { name: "Builders Heights brochure (sample)", category: "Brochure", date: "2026-12-01", status: "Available" },
            { name: "Sample client agreement", category: "Agreement", date: "2026-11-20", status: "Pending" },
        ]),
    },
    categories: {
        title: "Property Categories",
        subtitle: "Organise property types used across listings.",
        singular: "Category",
        fields: [
            { key: "name", label: "Category name", placeholder: "e.g. Apartments" },
            { key: "description", label: "Description", placeholder: "Category description...", type: "textarea" },
            { key: "status", label: "Status", placeholder: "Select status", type: "select", options: ["Active", "Inactive"] },
        ],
        records: sample([
            { name: "Apartments", status: "Active" },
            { name: "Villas", status: "Active" },
            { name: "Commercial", status: "Active" },
            { name: "Townhouses", status: "Active" },
        ]),
    },
    analytics: {
        title: "Reports & Analytics",
        subtitle: "Illustrative performance overview for the demo workspace.",
        singular: "Report",
        fields: [],
        records: [],
        readOnly: true,
    },
    activity: {
        title: "Activity Logs",
        subtitle: "Review recent actions in this illustrative admin workspace.",
        singular: "Activity",
        fields: [],
        records: sample([
            { name: "Property record updated", category: "Properties", status: "Today", description: "Admin demo activity." },
            { name: "New enquiry added", category: "Enquiries", status: "Today", description: "Admin demo activity." },
            { name: "Website content edited", category: "Website Content", status: "Yesterday", description: "Admin demo activity." },
            { name: "Site visit status changed", category: "Site Visits", status: "Yesterday", description: "Admin demo activity." },
        ]),
        readOnly: true,
    },
    profile: {
        title: "My Profile",
        subtitle: "Manage the current demo administrator profile.",
        singular: "Profile",
        fields: [
            { key: "name", label: "Full name", placeholder: "Your full name" },
            { key: "email", label: "Email address", placeholder: "admin@example.com", type: "email" },
            { key: "role", label: "Role", placeholder: "Administrator" },
            { key: "phone", label: "Phone number", placeholder: "+254...", type: "tel" },
        ],
        records: sample([
            { name: "Daniel Mwangi", email: "admin@Builders.co.ke", role: "Super Administrator", phone: "+254 700 000 000", status: "Active" },
        ]),
    },
    settings: {
        title: "Settings",
        subtitle: "Manage demo workspace preferences and admin appearance.",
        singular: "Setting",
        fields: [
            { key: "name", label: "Setting name", placeholder: "e.g. Workspace name" },
            { key: "category", label: "Setting value", placeholder: "Enter value" },
            { key: "status", label: "Status", placeholder: "Select status", type: "select", options: ["Enabled", "Disabled"] },
        ],
        records: sample([
            { name: "Workspace name", category: "Builders Consulting Group", status: "Enabled" },
            { name: "Timezone", category: "Africa/Nairobi", status: "Enabled" },
            { name: "Currency", category: "KES", status: "Enabled" },
            { name: "Date format", category: "DD/MM/YYYY", status: "Enabled" },
        ]),
    },
};
