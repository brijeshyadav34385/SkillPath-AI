import HeroSection from "../components/HeroSection";
import FeatureCard from "../components/FeatureCard";
import TestimonialSection from "../components/TestimonialSection";
import CTABanner from "../components/CTABanner";


function LandingPage() {
    return (
        <div>
            <HeroSection />
            <div className="grid md:grid-cols-3 gap-5 p-10">
                <FeatureCard
                    title="AI Learning"
                    desc="Smart AI suggestions"
                />
                <FeatureCard
                    title="Career Growth"
                    desc="Improve your skills"
                />
                <FeatureCard
                    title="Easy Learning"
                    desc="Learn anywhere"
                />
            </div>
            <TestimonialSection />
            <CTABanner />
        </div>
    )
}

export default LandingPage;