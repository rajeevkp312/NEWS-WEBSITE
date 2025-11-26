import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Zap, ArrowRight, Eye, Flame } from "lucide-react";

const breakingStories = [
  {
    id: 1,
    title: "Economic Policy Reform Package Announced",
    excerpt: "Government unveils comprehensive economic changes affecting taxation, healthcare, and employment sectors across the nation...",
    time: "30 minutes ago",
    views: "65K",
    priority: "urgent",
    category: "Politics"
  },
  {
    id: 2,
    title: "Historic Climate Agreement Reached at Global Summit",
    excerpt: "World leaders commit to ambitious carbon reduction targets in unprecedented international cooperation effort...",
    time: "2 hours ago",
    views: "42K",
    priority: "high",
    category: "Environment"
  },
  {
    id: 3,
    title: "Medical Breakthrough in Cancer Treatment Research",
    excerpt: "Scientists announce revolutionary therapy showing 90% success rate in clinical trials for aggressive cancer types...",
    time: "4 hours ago",
    views: "58K",
    priority: "high",
    category: "Health"
  },
  {
    id: 4,
    title: "Technology Giant Announces Major AI Development",
    excerpt: "Leading tech company reveals next-generation artificial intelligence system with capabilities surpassing current models...",
    time: "6 hours ago",
    views: "73K",
    priority: "medium",
    category: "Technology"
  }
];

const BreakingNewsSection = () => {
  return (
    <section id="breaking" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 mb-16">
          <div className="flex items-center justify-center space-x-3">
            <Zap className="w-8 h-8 text-red-600 animate-pulse" />
            <Badge variant="destructive" className="text-xl px-6 py-3 bg-red-600 text-white">
              BREAKING NEWS
            </Badge>
            <Flame className="w-8 h-8 text-red-600 animate-pulse" />
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold">Latest Breaking Stories</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-time coverage of the most important events happening around the world
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {breakingStories.map((story, index) => (
            <Card 
              key={story.id} 
              className={`group hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] cursor-pointer ${
                index === 0 ? 'lg:col-span-2 border-2 border-red-600/20 bg-gradient-to-r from-red-50/50 to-background dark:from-red-950/20' : ''
              }`}
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    {story.priority === 'urgent' && (
                      <Badge variant="destructive" className="bg-red-600 animate-pulse">
                        <Zap className="w-3 h-3 mr-1" />
                        URGENT
                      </Badge>
                    )}
                    {story.priority === 'high' && (
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 text-xs sm:text-sm px-2 sm:px-3 py-1">
                        <span className="hidden sm:inline">HIGH PRIORITY</span><span className="sm:hidden">HIGH</span>
                      </Badge>
                    )}
                    <Badge variant="outline">{story.category}</Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {story.time}
                    </div>
                    <div className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {story.views}
                    </div>
                  </div>
                </div>

                <h3 className={`font-bold mb-4 group-hover:text-primary transition-colors ${
                  index === 0 ? 'text-3xl' : 'text-2xl'
                }`}>
                  {story.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                  {story.excerpt}
                </p>

                <Button 
                  variant="ghost" 
                  className="hover:bg-primary hover:text-primary-foreground transition-all text-lg font-medium"
                >
                  Read Full Story
                  <ArrowRight className="w-5 h-5 ml-2 hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button size="lg" variant="outline" className="text-lg px-8 py-4 hover:bg-primary hover:text-primary-foreground">
            View All Breaking News
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BreakingNewsSection;
