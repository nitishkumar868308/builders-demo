
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Bath, BedDouble, MapPin, Ruler, Heart } from "lucide-react";
import toast from "react-hot-toast";
import type { Property } from "@/lib/demo-data";

export default function PropertyCard({
    property,
}: {
    property: Property;
}) {
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const existing = localStorage.getItem("Builders-wishlist");
        const list: string[] = existing ? JSON.parse(existing) : [];
        setSaved(list.includes(property.slug));
    }, [property.slug]);

    function toggleSaved() {
        const existing = localStorage.getItem("Builders-wishlist");
        const list: string[] = existing ? JSON.parse(existing) : [];

        const updated = list.includes(property.slug)
            ? list.filter((slug) => slug !== property.slug)
            : [...list, property.slug];

        localStorage.setItem("Builders-wishlist", JSON.stringify(updated));
        setSaved(updated.includes(property.slug));

        toast.success(
            updated.includes(property.slug)
                ? "Property saved to your wishlist"
                : "Removed from your wishlist"
        );
    }

    const formattedPrice = new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 0,
    }).format(property.price);

    return (
        <article className="group overflow-hidden border border-white/10 bg-[#172536] transition duration-300 hover:-translate-y-1 hover:border-Builders-gold/50">
            <div className="relative h-60 overflow-hidden">
                <Link href={`/properties/${property.slug}`} className="block h-full">
                    <img
                        src={property.image}
                        alt={property.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                </Link>

                <span className="absolute left-4 top-4 bg-[#14263D]/90 px-3 py-2 text-[9px] tracking-wider text-white">
                    {property.type}
                </span>

                <button
                    type="button"
                    onClick={toggleSaved}
                    aria-label={saved ? "Remove from wishlist" : "Save property"}
                    className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white transition ${saved ? "text-red-600" : "text-Builders-navy hover:text-red-600"
                        }`}
                >
                    <Heart size={17} fill={saved ? "currentColor" : "none"} />
                </button>
            </div>

            <div className="p-5">
                <div className="flex items-center gap-2 text-[10px] text-[#AAB4BF]">
                    <MapPin size={13} className="text-Builders-gold" />
                    {property.location}
                </div>

                <h3 className="mt-3 font-display text-xl text-white">
                    <Link href={`/properties/${property.slug}`}>
                        {property.name}
                    </Link>
                </h3>

                <div className="mt-5 flex flex-wrap gap-4 border-b border-white/10 pb-4 text-[10px] text-[#AAB4BF]">
                    <span className="flex items-center gap-1.5">
                        <BedDouble size={14} /> {property.bedrooms} Beds
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Bath size={14} /> {property.bathrooms} Baths
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Ruler size={14} /> {property.area} sq ft
                    </span>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4">
                    <div>
                        <span className="block text-[9px] text-[#82909E]">
                            Illustrative price
                        </span>
                        <strong className="mt-1 block text-sm text-Builders-gold">
                            {formattedPrice}
                        </strong>
                    </div>

                    <Link
                        href={`/properties/${property.slug}`}
                        aria-label={`View ${property.name}`}
                        className="flex h-9 w-9 items-center justify-center bg-Builders-gold text-Builders-navy transition hover:bg-[#D8B77F]"
                    >
                        <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>
        </article>
    );
}
