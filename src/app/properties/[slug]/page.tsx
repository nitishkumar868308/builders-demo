
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ArrowUpRight,
    MapPin,
    BedDouble,
    Bath,
    Maximize2,
    CheckCircle2,
} from "lucide-react";
import { properties } from "@/lib/demo-data";

type PageProps = {
    params: Promise<{ slug: string }>;
};

function formatPrice(price: number) {
    return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 0,
    }).format(price);
}

export default async function PropertyDetailPage({ params }: PageProps) {
    const { slug } = await params;

    const property = properties.find((item) => item.slug === slug);

    if (!property) {
        notFound();
    }

    // Optional display data: these fields are not currently in Property type.
    const gallery: string[] = [];
    const features: string[] = [];

    return (
        <main className="min-h-screen bg-[#101B29] text-[#F7F4EE]">
            <section className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
                <Link
                    href="/properties"
                    className="inline-flex items-center gap-2 text-xs text-[#AAB5C0] transition hover:text-[#C6A36B]"
                >
                    <ArrowLeft size={15} />
                    Back to Properties
                </Link>

                <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
                    <div>
                        <div className="relative overflow-hidden bg-[#14263D]">
                            <img
                                src={property.image}
                                alt={property.name}
                                className="h-[300px] w-full object-cover sm:h-[440px] lg:h-[540px]"
                            />

                            <span className="absolute left-5 top-5 bg-[#C6A36B] px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#14263D]">
                                {property.status}
                            </span>
                        </div>

                        {gallery.length > 0 && (
                            <div className="mt-4 grid grid-cols-3 gap-3">
                                {gallery.slice(0, 3).map((image, index) => (
                                    <div
                                        key={`${image}-${index}`}
                                        className="overflow-hidden bg-[#14263D]"
                                    >
                                        <img
                                            src={image}
                                            alt={`${property.name} view ${index + 1}`}
                                            className="h-24 w-full object-cover sm:h-36"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="mt-10">
                            <p className="text-[10px] tracking-[0.2em] text-[#C6A36B]">
                                PROPERTY OVERVIEW
                            </p>

                            <h2 className="mt-3 font-display text-3xl">
                                About This Property
                            </h2>

                            <p className="mt-5 whitespace-pre-line text-sm leading-8 text-[#B6C1CB]">
                                {property.description}
                            </p>
                        </div>

                        <div className="mt-10">
                            <p className="text-[10px] tracking-[0.2em] text-[#C6A36B]">
                                PROPERTY FEATURES
                            </p>

                            <h2 className="mt-3 font-display text-3xl">
                                Features & Amenities
                            </h2>

                            {features.length > 0 ? (
                                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                    {features.map((feature) => (
                                        <div
                                            key={feature}
                                            className="flex items-center gap-3 border border-[#344252] bg-[#14263D]/60 p-4 text-sm text-[#D4DCE3]"
                                        >
                                            <CheckCircle2
                                                size={17}
                                                className="shrink-0 text-[#C6A36B]"
                                            />
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="mt-5 border border-dashed border-[#344252] p-5 text-sm leading-7 text-[#9BA7B3]">
                                    Detailed amenities for this illustrative listing will be
                                    added once the property information is finalised.
                                </p>
                            )}
                        </div>
                    </div>

                    <aside>
                        <div className="border border-[#344252] bg-[#14263D] p-6 sm:p-8 lg:sticky lg:top-28">
                            <p className="text-[10px] tracking-[0.2em] text-[#C6A36B]">
                                {property.type}
                            </p>

                            <h1 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
                                {property.name}
                            </h1>

                            <p className="mt-4 flex items-center gap-2 text-sm text-[#AAB5C0]">
                                <MapPin size={16} className="text-[#C6A36B]" />
                                {property.location}
                            </p>

                            <div className="my-7 border-y border-[#344252] py-6">
                                <p className="text-xs text-[#9BA7B3]">
                                    Illustrative price
                                </p>

                                <p className="mt-2 font-display text-3xl text-[#C6A36B]">
                                    {formatPrice(property.price)}
                                </p>

                                <p className="mt-2 text-[10px] text-[#82909E]">
                                    Demo pricing only. Confirm actual availability and price.
                                </p>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                                <div className="border border-[#344252] p-3 text-center">
                                    <BedDouble
                                        className="mx-auto text-[#C6A36B]"
                                        size={18}
                                    />
                                    <p className="mt-2 text-sm">Not specified</p>
                                    <p className="mt-1 text-[10px] text-[#9BA7B3]">Beds</p>
                                </div>

                                <div className="border border-[#344252] p-3 text-center">
                                    <Bath
                                        className="mx-auto text-[#C6A36B]"
                                        size={18}
                                    />
                                    <p className="mt-2 text-sm">Not specified</p>
                                    <p className="mt-1 text-[10px] text-[#9BA7B3]">Baths</p>
                                </div>

                                <div className="border border-[#344252] p-3 text-center">
                                    <Maximize2
                                        className="mx-auto text-[#C6A36B]"
                                        size={18}
                                    />
                                    <p className="mt-2 text-sm">{property.area}</p>
                                    <p className="mt-1 text-[10px] text-[#9BA7B3]">Area</p>
                                </div>
                            </div>

                            <Link
                                href={`/enquire?property=${encodeURIComponent(property.name)}`}
                                className="mt-7 flex h-13 items-center justify-center gap-3 bg-[#C6A36B] px-5 py-4 text-xs font-semibold text-[#14263D] transition hover:bg-[#D8B982]"
                            >
                                Enquire About This Property
                                <ArrowUpRight size={16} />
                            </Link>

                            <Link
                                href={`/enquire?property=${encodeURIComponent(property.name)}&visit=true`}
                                className="mt-3 flex h-13 items-center justify-center border border-[#C6A36B]/60 px-5 py-4 text-xs text-[#C6A36B] transition hover:bg-[#C6A36B]/10"
                            >
                                Request a Site Visit
                            </Link>
                        </div>
                    </aside>
                </div>

                <p className="mt-12 border-t border-[#344252] pt-5 text-xs leading-6 text-[#82909E]">
                    Demonstration listing: property details, images, prices,
                    specifications and availability are illustrative and must be
                    verified before publication.
                </p>
            </section>
        </main>
    );
}
