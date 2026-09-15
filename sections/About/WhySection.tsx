import Container from "@/components/Container";

const points = [
    "1–2 year limited warranty across the line",
    "Business-grade components (3M+ click/switch life ratings)",
    "Universal compatibility — Windows, Mac, plug-and-play",
    "Built for everyday desktop, home, and office use",
];

export default function WhyChooseCursor() {
    return (
        <section className="bg-white py-16">
            <Container>
                <div className="grid overflow-hidden rounded-[20px] lg:h-[500px] lg:grid-cols-2">
                    <div className="flex flex-col bg-[#2B2B2E] px-6 py-8 sm:px-8 sm:py-12 lg:px-12">
                        <h2 className="text-[29px] font-medium tracking-tight text-white sm:text-[50px]">
                            Why Businesses <br /> Choose Cursor
                        </h2>
                        <ul className="mt-6 space-y-3">
                            {points.map((point) => (
                                <li
                                    key={point}
                                    className="flex items-start gap-2 text-[14px] text-white sm:text-[16px]"
                                >
                                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white" />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative min-h-[240px] lg:min-h-0">
                        <img
                            src="https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/abt1.png"
                            alt="Cursor mouse close-up"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                    </div>
                </div>
            </Container>
        </section>
    );
}