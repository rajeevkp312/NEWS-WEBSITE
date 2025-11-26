import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Youtube, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";
import slide2 from "@/assets/photos/2.png";
import slide3 from "@/assets/photos/3.png";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const slides = [slide2, slide3];

  // Auto-slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="home" className="relative overflow-hidden min-h-[260px] sm:min-h-[340px] md:min-h-[430px] -mt-12 sm:mt-0">
      {/* Carousel Background - limited to hero photo area */}
      <div className="absolute left-0 right-0 top-0 h-[260px] sm:h-[340px] md:h-[430px]">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
              currentSlide === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-contain md:object-cover"
            />
          </div>
        ))}
      </div>
      
      {/* CTA overlay inside hero image */}
      <div className="absolute inset-x-0 top-0 h-[260px] sm:h-[340px] md:h-[430px] z-20">
        <div className="container mx-auto relative h-full px-4 sm:px-6 lg:px-8">
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 sm:bottom-8 md:bottom-14 flex flex-row flex-nowrap gap-2 sm:gap-3 justify-center">
            <Button className="text-xs px-2 py-1 sm:text-sm sm:px-5 sm:py-2 whitespace-nowrap bg-red-600 hover:bg-red-700">
              <Youtube className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
              Subscribe Now
            </Button>
            <Button variant="outline" className="text-xs px-2 py-1 sm:text-sm sm:px-5 sm:py-2 whitespace-nowrap hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
              <Play className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
              Watch Latest
            </Button>
          </div>
        </div>
      </div>
      
      {/* Content overlay - positioned above accordion */}
      <div className="container mx-auto relative px-4 sm:px-6 lg:px-8 z-20 pt-[260px] sm:pt-[340px] md:pt-[430px] pb-8 md:pb-12 lg:pb-16">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <div className="space-y-4">
            
            <h1 className="hidden text-3xl lg:text-5xl font-bold tracking-tight" aria-hidden="true">
              Breaking News
              <span className="text-primary block mt-2">
                You Can Trust
              </span>
            </h1>
            
            <p className="hidden text-base lg:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed" aria-hidden="true">
              Your premier destination for unbiased journalism, breaking stories, and comprehensive news analysis. Join our community of over 100,000 informed viewers.
            </p>
          </div>

          

          <div className="pt-6">
            <div className="mx-auto max-w-5xl rounded-2xl p-4 sm:p-5 shadow-xl shadow-blue-500/20 bg-gradient-to-r from-fuchsia-500 via-purple-600 to-blue-600">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center space-y-1 text-white">
                  <div className="text-2xl lg:text-3xl font-bold">100K+</div>
                  <div className="text-xs text-white/80">Subscribers</div>
                </div>
                <div className="text-center space-y-1 text-white">
                  <div className="text-2xl lg:text-3xl font-bold">1M+</div>
                  <div className="text-xs text-white/80">Monthly Views</div>
                </div>
                <div className="text-center space-y-1 text-white">
                  <div className="text-2xl lg:text-3xl font-bold">500+</div>
                  <div className="text-xs text-white/80">News Stories</div>
                </div>
                <div className="text-center space-y-1 text-white">
                  <div className="text-2xl lg:text-3xl font-bold">24/7</div>
                  <div className="text-xs text-white/80">Live Coverage</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border rounded-xl p-5 max-w-2xl mx-auto mt-8">
            <div className="flex items-center justify-between mb-4">
              <Badge variant="destructive" className="animate-pulse">
                LIVE NOW
              </Badge>
              <div className="flex items-center text-sm text-muted-foreground">
                <TrendingUp className="w-4 h-4 mr-1" />
                Trending #1
              </div>
            </div>
            <h3 className="text-base font-semibold mb-2">Breaking: Major Economic Policy Announced</h3>
            <p className="text-sm text-muted-foreground mb-3">Government reveals comprehensive reform package affecting multiple sectors...</p>
            <Button variant="ghost" className="w-full hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
              Watch Live Coverage
              <Play className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;