
export type Project = {
    slug: string;
    name: string;
    category: string;
    location: string;
    status: string;
    image: string;
    gallery: string[];
    description: string;
    features: string[];
};

export type Property = {
    slug: string;
    name: string;
    type: string;
    location: string;
    price: number;
    bedrooms: number;
    bathrooms: number;
    area: number;
    status: string;
    image: string;
    description: string;
};

export const projects: Project[] = [
    {
        slug: "the-terraces",
        name: "The Terraces",
        category: "Residential",
        location: "Nairobi",
        status: "Concept",
        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
        gallery: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
        ],
        description:
            "An illustrative residential development concept exploring contemporary architecture, natural light and considered living spaces.",
        features: [
            "Contemporary architectural direction",
            "Residential concept",
            "Space-conscious layouts",
            "Landscape-led inspiration",
        ],
    },
    {
        slug: "ridgeview-residences",
        name: "Ridgeview Residences",
        category: "Apartments",
        location: "Nairobi",
        status: "Concept",
        image:
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
        gallery: [
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
        ],
        description:
            "An illustrative apartment concept focused on practical layouts, a contemporary visual language and residential comfort.",
        features: [
            "Apartment living concept",
            "Contemporary interiors",
            "Functional layouts",
            "Modern design inspiration",
        ],
    },
    {
        slug: "garden-court",
        name: "Garden Court",
        category: "Villas",
        location: "Kiambu",
        status: "Concept",
        image:
            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=85",
        gallery: [
            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
        ],
        description:
            "An illustrative villa concept that explores a relationship between indoor spaces, outdoor areas and landscape.",
        features: [
            "Villa concept",
            "Indoor-outdoor inspiration",
            "Landscape-led design",
            "Residential planning concept",
        ],
    },
];

export const properties: Property[] = [
    {
        slug: "terraces-two-bedroom",
        name: "The Terraces — Two Bedroom",
        type: "Apartment",
        location: "Nairobi",
        price: 12500000,
        bedrooms: 2,
        bathrooms: 2,
        area: 1100,
        status: "Illustrative",
        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
        description:
            "An illustrative two-bedroom apartment listing for demonstrating property discovery and enquiry features.",
    },
    {
        slug: "ridgeview-three-bedroom",
        name: "Ridgeview — Three Bedroom",
        type: "Apartment",
        location: "Nairobi",
        price: 17800000,
        bedrooms: 3,
        bathrooms: 2,
        area: 1450,
        status: "Illustrative",
        image:
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
        description:
            "An illustrative three-bedroom apartment listing with a contemporary interior design reference.",
    },
    {
        slug: "garden-court-villa",
        name: "Garden Court — Villa",
        type: "Villa",
        location: "Kiambu",
        price: 32000000,
        bedrooms: 4,
        bathrooms: 4,
        area: 2600,
        status: "Illustrative",
        image:
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
        description:
            "An illustrative villa listing for demonstrating property details, pricing display and enquiry journeys.",
    },
];

export const services = [
    {
        title: "Real Estate Consultancy",
        description:
            "Property perspectives and guidance around real estate opportunities.",
    },
    {
        title: "Development Advisory",
        description:
            "Conceptual development planning and opportunity evaluation.",
    },
    {
        title: "Property Marketing",
        description:
            "Digital presentation of property and development opportunities.",
    },
    {
        title: "Investment Perspectives",
        description:
            "Structured exploration of property considerations and market opportunities.",
    },
    {
        title: "Project Coordination",
        description:
            "A considered approach to project information and development coordination.",
    },
    {
        title: "Property Sourcing",
        description:
            "Exploring property options around location, purpose and requirements.",
    },
];

export const faqs = [
    {
        question: "What does Builders Consulting Group focus on?",
        answer:
            "This demonstration website presents Builders around real estate, development concepts, property opportunities and related consultancy service areas. The final service scope should be confirmed by the company.",
    },
    {
        question: "Where is Builders based?",
        answer:
            "The website is being designed with Nairobi, Kenya as its location context. The official business address should be added after confirmation.",
    },
    {
        question: "Can I enquire about a property?",
        answer:
            "Yes. You can use the enquiry form to submit your interest in a listed property or development concept.",
    },
    {
        question: "Are the properties and prices displayed real?",
        answer:
            "No. The current listings, prices, locations, specifications and project details are illustrative demonstration content and are not verified offers.",
    },
];
