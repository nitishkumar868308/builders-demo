
type SectionTitleProps = {
    eyebrow: string;
    title: string;
    description?: string;
    light?: boolean;
};

export default function SectionTitle({
    eyebrow,
    title,
    description,
    light = false,
}: SectionTitleProps) {
    return (
        <div className="max-w-2xl">
            <span className="text-[10px] font-bold tracking-[2.5px] text-Builders-gold">
                {eyebrow}
            </span>

            <h2
                className={`mt-4 font-display text-4xl font-medium leading-[1.15] tracking-tight sm:text-5xl ${light ? "text-white" : "text-[#F7F4EE]"
                    }`}
            >
                {title}
            </h2>

            {description && (
                <p className="mt-5 max-w-xl text-sm leading-8 text-[#AAB4BF]">
                    {description}
                </p>
            )}
        </div>
    );
}
