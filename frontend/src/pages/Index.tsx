import Header from "@/Components/Header";
import Hero from "@/Components/Hero";
import NewsTicker from "@/Components/NewsTicker";
import YouTubeVideoSection from "@/Components/YouTubeVideoSection";
import VideoSection from "@/Components/VideoSection";
import BlogPreview from "@/Components/BlogPreview";
import About from "@/Components/About";
import FooterSection from "@/Components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <NewsTicker />
      <Hero />
      <YouTubeVideoSection />
      <VideoSection />
      <BlogPreview />
      <About />
      <FooterSection />
    </div>
  );
};

export default Index;