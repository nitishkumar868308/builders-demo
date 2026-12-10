
import Link from "next/link";
import {
    Building2,
    Compass,
    Handshake,
    ClipboardCheck,
    ChartNoAxesCombined,
    KeyRound,
    ArrowUpRight,
    CheckCircle2,
} from "lucide-react";

const services = [
    {
        number: "01",
        title: "Property Development",
        description:
            "A considered approach to residential and mixed-use development, from early concept planning through project delivery.",
        icon: Building2,
        features: ["Development planning", "Project coordination", "Quality-focused delivery"],
    },
    {
        number: "02",
        title: "Real Estate Advisory",
        description:
            "Guidance to help clients assess property opportunities, understand requirements and make informed decisions.",
        icon: Compass,
        features: ["Property guidance", "Opportunity assessment", "Requirement planning"],
    },
    {
        number: "03",
        title: "Property Sales",
        description:
            "A structured property discovery and enquiry experience for people exploring their next home or investment.",
        icon: Handshake,
        features: ["Property discovery", "Buyer enquiries", "Viewing coordination"],
    },
    {
        number: "04",
        title: "Project Management",
        description:
            "Coordinated project processes designed to keep planning, communication and delivery activities organised.",
        icon: ClipboardCheck,
        features: ["Project coordination", "Progress communication", "Delivery planning"],
    },
    {
        number: "05",
        title: "Investment Guidance",
        description:
            "A practical framework for exploring property opportunities in line with individual objectives and requirements.",
        icon: ChartNoAxesCombined,
        features: ["Requirement review", "Opportunity exploration", "Decision support"],
    },
    {
        number: "06",
        title: "Property Handover",
        description:
            "A considered handover experience with clear communication and organised property information.",
        icon: KeyRound,
        features: ["Handover coordination", "Property information", "Client communication"],
    },
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-[#101B29] text-[#F7F4EE]">
            <section className="border-b border-white/10 bg-[#14263D] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
                <div className="mx-auto max-w-[1440px]">
                    <p className="text-[10px] font-semibold tracking-[0.25em] text-[#C6A36B]">
                        WHAT WE DO
                    </p>
                    <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
                        Thoughtful Services.
                        <span className="block text-[#C6A36B]">Considered Outcomes.</span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-sm leading-7 text-[#B6C1CB]">
                        Explore the service areas presented in this Builders website concept.
                        Final service scope and availability should be confirmed directly.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
                <div className="mb-10 max-w-2xl">
                    <p className="text-[10px] tracking-[0.2em] text-[#C6A36B]">OUR CAPABILITIES</p>
                    <h2 className="mt-3 font-display text-3xl sm:text-4xl">
                        Real Estate Services
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#9BA7B3]">
                        A sample service framework for the website demonstration.
                    </p>
                </div>

                <div className="grid gap-px border border-[#344252] bg-[#344252] sm:grid-cols-2 xl:grid-cols-3">
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <article
                                key={service.number}
                                className="group bg-[#101B29] p-7 transition duration-300 hover:bg-[#14263D] sm:p-9"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-display text-2xl text-[#C6A36B]/70">
                                        {service.number}
                                    </span>
                                    <span className="flex h-12 w-12 items-center justify-center border border-[#C6A36B]/30 text-[#C6A36B] transition group-hover:bg-[#C6A36B] group-hover:text-[#14263D]">
                                        <Icon size={22} />
                                    </span>
                                </div>

                                <h3 className="mt-8 font-display text-2xl">{service.title}</h3>
                                <p className="mt-4 min-h-[84px] text-sm leading-7 text-[#9BA7B3]">
                                    {service.description}
                                </p>

                                <ul className="mt-6 space-y-3 border-t border-[#344252] pt-6">
                                    {service.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3 text-xs text-[#C4CDD5]">
                                            <CheckCircle2 size={15} className="text-[#C6A36B]" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href={`/enquire?service=${encodeURIComponent(service.title)}`}
                                    className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-[#C6A36B] transition hover:gap-3"
                                >
                                    Discuss this service <ArrowUpRight size={15} />
                                </Link>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section className="bg-[#234C3D] px-5 py-16 text-center sm:px-8">
                <p className="text-[10px] tracking-[0.2em] text-[#E5C994]">LET&apos;S DISCUSS YOUR PLANS</p>
                <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl sm:text-4xl">
                    Have a Property Requirement?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
                    Share your requirements and start a conversation with the Builders team.
                </p>
                <Link
                    href="/enquire"
                    className="mt-7 inline-flex items-center gap-3 bg-[#C6A36B] px-7 py-4 text-xs font-semibold text-[#14263D] hover:bg-[#D8B982]"
                >
                    Make an Enquiry <ArrowUpRight size={16} />
                </Link>
            </section>
        </main>
    );
}
