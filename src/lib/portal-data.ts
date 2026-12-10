
export type Property = {
    id: string;
    name: string;
    location: string;
    type: string;
    price: string;
    status: string;
    image: string;
    description: string;
    bedrooms: number;
    bathrooms: number;
    area: string;
};

export const properties: Property[] = [
    {
        id: "PROP-001",
        name: "The Signature Residences",
        location: "Westlands, Nairobi",
        type: "Luxury Apartments",
        price: "KES 18.5M",
        status: "Available",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
        description: "A contemporary residential concept with thoughtfully designed spaces and refined architecture.",
        bedrooms: 3,
        bathrooms: 3,
        area: "185 sqm",
    },
    {
        id: "PROP-002",
        name: "Greenview Villas",
        location: "Karen, Nairobi",
        type: "Luxury Villas",
        price: "KES 32M",
        status: "Available",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
        description: "A spacious villa concept surrounded by landscaped outdoor spaces.",
        bedrooms: 4,
        bathrooms: 4,
        area: "320 sqm",
    },
    {
        id: "PROP-003",
        name: "Urban Heights",
        location: "Kilimani, Nairobi",
        type: "Residential Apartments",
        price: "KES 12.8M",
        status: "Limited Availability",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
        description: "Modern urban living concept with practical layouts and contemporary finishes.",
        bedrooms: 2,
        bathrooms: 2,
        area: "125 sqm",
    },
    {
        id: "PROP-004",
        name: "The Grand Estate",
        location: "Runda, Nairobi",
        type: "Premium Estate",
        price: "KES 45M",
        status: "Available",
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
        description: "An illustrative premium estate concept featuring generous living spaces.",
        bedrooms: 5,
        bathrooms: 5,
        area: "410 sqm",
    },
];

export type Enquiry = {
    id: string;
    subject: string;
    property: string;
    date: string;
    status: "Under Review" | "In Discussion" | "Completed";
    message: string;
};

export const demoEnquiries: Enquiry[] = [
    {
        id: "ENQ-1024",
        subject: "Residential Property Enquiry",
        property: "The Signature Residences",
        date: "10 Dec 2026",
        status: "Under Review",
        message: "Request for additional property information and availability.",
    },
    {
        id: "ENQ-1023",
        subject: "Investment Consultation",
        property: "Greenview Villas",
        date: "08 Dec 2026",
        status: "In Discussion",
        message: "Interested in discussing the development and investment options.",
    },
    {
        id: "ENQ-1022",
        subject: "Property Details",
        property: "Urban Heights",
        date: "04 Dec 2026",
        status: "Completed",
        message: "Requested initial property specifications.",
    },
];

export const demoVisits = [
    {
        id: "VIS-001",
        property: "The Signature Residences",
        location: "Westlands, Nairobi",
        date: "15 Dec 2026",
        time: "10:30 AM",
        status: "Confirmed",
        image: properties[0].image,
    },
    {
        id: "VIS-002",
        property: "Greenview Villas",
        location: "Karen, Nairobi",
        date: "18 Dec 2026",
        time: "02:00 PM",
        status: "Pending",
        image: properties[1].image,
    },
];

export const demoDocuments = [
    {
        id: "DOC-001",
        name: "Property Information Pack",
        category: "Property Document",
        date: "10 Dec 2026",
        format: "PDF",
        status: "Available",
    },
    {
        id: "DOC-002",
        name: "Consultation Summary",
        category: "Consultation",
        date: "08 Dec 2026",
        format: "PDF",
        status: "Available",
    },
    {
        id: "DOC-003",
        name: "Site Visit Information",
        category: "Visit Document",
        date: "06 Dec 2026",
        format: "PDF",
        status: "Available",
    },
];

export const demoNotifications = [
    {
        id: "NOT-001",
        title: "Enquiry received",
        description: "Your enquiry about The Signature Residences has been received.",
        date: "10 Dec 2026",
        category: "Enquiry",
        unread: true,
    },
    {
        id: "NOT-002",
        title: "Site visit reminder",
        description: "Your upcoming property visit is scheduled for 15 December.",
        date: "09 Dec 2026",
        category: "Visit",
        unread: true,
    },
    {
        id: "NOT-003",
        title: "Welcome to your client portal",
        description: "Explore your client dashboard and manage your property interests.",
        date: "08 Dec 2026",
        category: "Account",
        unread: false,
    },
];

export const demoActivity = [
    {
        id: 1,
        title: "New enquiry submitted",
        description: "The Signature Residences",
        date: "10 Dec 2026",
        icon: "message",
    },
    {
        id: 2,
        title: "Site visit requested",
        description: "Greenview Villas",
        date: "08 Dec 2026",
        icon: "calendar",
    },
    {
        id: 3,
        title: "Property added to saved list",
        description: "Urban Heights",
        date: "06 Dec 2026",
        icon: "heart",
    },
];
