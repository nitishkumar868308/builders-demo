
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  DraftingCompass,
  Layers3,
  MoveUpRight,
} from "lucide-react";

import Hero from "@/components/hero";
import SectionTitle from "@/components/section-title";
import ProjectCard from "@/components/project-card";
import PropertyCard from "@/components/property-card";
import { projects, properties, services } from "@/lib/demo-data";
import IntroductionSection from "@/components/introduction-section";

const values = [
  {
    number: "01",
    title: "Considered Thinking",
    description:
      "Understand the purpose, context and people behind every property opportunity.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Design Perspective",
    description:
      "Bring architecture, functionality and details together in a considered way.",
    icon: DraftingCompass,
  },
  {
    number: "03",
    title: "Long-term Vision",
    description:
      "Look beyond the immediate opportunity towards a wider development perspective.",
    icon: Layers3,
  },
];

const steps = [
  ["01", "Understand", "Explore the brief, objectives and opportunity."],
  ["02", "Plan", "Consider location, concept and development direction."],
  ["03", "Develop", "Coordinate the direction and project considerations."],
  ["04", "Connect", "Bring people and property opportunities together."],
];

const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85",
    title: "Architecture in context",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    title: "Interiors with intention",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85",
    title: "Spaces for living",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <Hero />

      {/* Introduction */}
      <section
        id="introduction"
        className="bg-[#14263D] py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-20 lg:px-12">
          <div>
            <span className="text-[10px] font-bold tracking-[2.5px] text-Builders-gold">
              A DIFFERENT PERSPECTIVE
            </span>

            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl">
              Real estate is more than property.
              <br />
              It is about <em className="text-Builders-gold">possibility.</em>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-[#AAB4BF]">
              Builders Consulting Group presents a considered approach
              to real estate development and property opportunities.
              We bring together thoughtful perspectives on spaces,
              planning and the built environment.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 border-b border-Builders-gold pb-2 text-xs font-bold text-white transition hover:gap-4 hover:text-Builders-gold"
            >
              Discover our approach <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Development projects */}
      <section className="bg-[#101B29] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="OUR DEVELOPMENT PORTFOLIO"
              title="Spaces with a point of view."
              description="Explore illustrative development concepts that reflect different possibilities in contemporary real estate."
            />

            <Link
              href="/developments"
              className="inline-flex w-fit items-center gap-2 border-b border-Builders-gold pb-2 text-xs font-bold text-white hover:text-Builders-gold"
            >
              View all developments <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          <p className="mt-5 text-[10px] leading-6 text-[#82909E]">
            Illustrative concepts only. These are not verified live Builders developments.
          </p>
        </div>
      </section>

      {/* Brand statement */}
      <section className="relative overflow-hidden bg-[#1B3449] py-24 sm:py-32">
        <div className="pointer-events-none absolute -right-10 -top-24 select-none font-display text-[320px] leading-none text-white/[0.035] sm:text-[450px]">
          A
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <span className="text-[10px] font-bold tracking-[2.5px] text-Builders-gold">
            THE Builders PERSPECTIVE
          </span>

          <h2 className="mt-7 max-w-5xl font-display text-4xl font-medium leading-tight text-white sm:text-6xl lg:text-7xl">
            Thoughtful decisions today.
            <br />
            <em className="font-normal text-Builders-gold">
              Better possibilities tomorrow.
            </em>
          </h2>

          <Link
            href="/services"
            className="mt-10 inline-flex items-center gap-3 border-b border-Builders-gold pb-2 text-xs font-semibold text-white transition hover:gap-5 hover:text-Builders-gold"
          >
            Explore our services <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* Properties */}
      <section className="bg-[#101B29] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="PROPERTY COLLECTION"
              title="Explore places to belong."
              description="Discover illustrative residential property concepts across different styles and living preferences."
            />

            <Link
              href="/properties"
              className="inline-flex w-fit items-center gap-2 border-b border-Builders-gold pb-2 text-xs font-bold text-white hover:text-Builders-gold"
            >
              Explore properties <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.slice(0, 3).map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>

          <p className="mt-5 text-[10px] leading-6 text-[#82909E]">
            All displayed prices, property specifications and availability
            are illustrative demo information.
          </p>
        </div>
      </section>

      {/* Why Builders */}
      <section className="bg-[#14263D] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-24 lg:px-12">
          <div>
            <span className="text-[10px] font-bold tracking-[2.5px] text-Builders-gold">
              WHY THIS APPROACH
            </span>

            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-white sm:text-5xl">
              Perspective makes
              <br />
              the <em className="text-Builders-gold">difference.</em>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#AAB4BF]">
              Real estate decisions involve more than a location or
              a building. A considered perspective connects purpose,
              planning and people.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 border-b border-Builders-gold pb-2 text-xs font-bold text-white hover:text-Builders-gold"
            >
              More about Builders <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="border-t border-white/10">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.number}
                  className="grid grid-cols-[30px_35px_1fr_18px] items-start gap-4 border-b border-white/10 py-7 sm:grid-cols-[40px_42px_1fr_20px] sm:gap-5"
                >
                  <span className="pt-1 text-[11px] text-Builders-gold">
                    {value.number}
                  </span>

                  <Icon size={23} className="text-Builders-gold" />

                  <div>
                    <h3 className="font-display text-xl text-white sm:text-2xl">
                      {value.title}
                    </h3>
                    <p className="mt-2 max-w-md text-xs leading-7 text-[#AAB4BF]">
                      {value.description}
                    </p>
                  </div>

                  <ArrowUpRight size={17} className="text-Builders-gold" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#101B29] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionTitle
            eyebrow="WHAT WE FOCUS ON"
            title="A considered range of services."
            description="Explore the service areas presented in this demonstration of the Builders brand."
          />

          <div className="mt-12 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link
                key={service.title}
                href="/services"
                className="group relative min-h-56 border-b border-r border-white/10 p-7 transition hover:bg-[#172536]"
              >
                <span className="text-[10px] tracking-widest text-Builders-gold">
                  0{index + 1}
                </span>

                <ArrowUpRight
                  size={19}
                  className="absolute right-7 top-7 text-Builders-gold transition group-hover:rotate-45"
                />

                <h3 className="mt-9 max-w-[240px] font-display text-2xl text-white">
                  {service.title}
                </h3>

                <p className="mt-3 max-w-xs text-xs leading-7 text-[#AAB4BF]">
                  {service.description}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-3 border border-white/20 px-6 py-4 text-xs font-bold text-white transition hover:border-Builders-gold hover:text-Builders-gold"
            >
              Discover all services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#14263D] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionTitle
            eyebrow="A CLEARER WAY FORWARD"
            title="From first conversation to possibility."
            description="An illustrative framework showing how a property or development conversation can take shape."
          />

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([number, title, description]) => (
              <div key={number}>
                <span className="text-xs font-bold text-Builders-gold">
                  {number}
                </span>

                <div className="my-5 h-px w-full bg-white/15">
                  <div className="h-1.5 w-1.5 -translate-y-[3px] rounded-full bg-Builders-gold" />
                </div>

                <h3 className="font-display text-2xl text-white">
                  {title}
                </h3>

                <p className="mt-3 max-w-xs text-xs leading-7 text-[#AAB4BF]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture gallery */}
      <section className="bg-[#101B29] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionTitle
            eyebrow="DESIGN & ARCHITECTURE"
            title="A visual language of spaces."
            description="An editorial selection of architectural and interior imagery for the demonstration website."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {gallery.map((item, index) => (
              <div
                key={item.title}
                className={`group relative h-72 overflow-hidden sm:h-80 ${index === 0 ? "md:col-span-1 md:row-span-1" : ""
                  }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <span className="absolute bottom-5 left-5 text-xs font-medium text-white">
                  {item.title}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[10px] text-[#82909E]">
            Illustrative architectural and interior imagery.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-Builders-green py-20 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div>
            <span className="text-[10px] font-bold tracking-[2.5px] text-[#E2C58F]">
              START A CONVERSATION
            </span>

            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-white sm:text-5xl">
              Have a property opportunity
              <br />
              in mind?
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-white/70">
              Connect with us to begin a conversation about your
              property or development enquiry.
            </p>
          </div>

          <Link
            href="/enquire"
            className="inline-flex w-fit shrink-0 items-center gap-3 bg-Builders-gold px-7 py-5 text-xs font-bold text-Builders-navy transition hover:-translate-y-1 hover:bg-[#D8B77F]"
          >
            Make an Enquiry <MoveUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
