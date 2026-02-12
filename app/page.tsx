import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EngineGrid from "@/components/EngineGrid";
import ValueProposition from "@/components/ValueProposition";
import Footer from "@/components/Footer";
import ScrollImageSequence from "@/components/ImageSequenceAnimation";

export default function Home() {
    return (
        <>
            {/* Fixed background image sequence */}
            <ScrollImageSequence />

            {/* Content with relative positioning */}
            <main className="relative z-10">
                <Header />
                <Hero />
                <EngineGrid />
                <ValueProposition />
                <Footer />
            </main>
        </>
    );
}
