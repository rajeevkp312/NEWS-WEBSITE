import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Youtube, Bell, Users, Zap, Mail, Play } from "lucide-react";

const Subscribe = () => {
  return (
    <section className="py-14 relative bg-gradient-to-br from-fuchsia-50 via-blue-50 to-violet-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="relative overflow-hidden rounded-2xl ring-1 ring-blue-200/50 shadow-xl shadow-blue-500/20 bg-gradient-to-br from-white to-blue-50 dark:from-slate-900/40 dark:to-background">
          <CardContent className="p-12 lg:p-16 text-center space-y-10 relative">
            <div className="absolute top-6 right-6">
              <Badge variant="destructive" className="bg-red-600 animate-pulse text-lg px-4 py-2">
                <Zap className="w-4 h-4 mr-1" />
                LIVE
              </Badge>
            </div>

            <div className="space-y-6">
              <Badge variant="outline" className="text-lg px-6 py-2 rounded-full border-blue-300 text-blue-600 bg-blue-50/60">
                <Users className="w-5 h-5 mr-2 text-blue-600" />
                Join 100K+ Subscribers
              </Badge>
              
              <h2 className="text-4xl lg:text-6xl font-bold">
                Never Miss
                <span className="text-red-600 block">
                  Breaking News
                </span>
              </h2>
              
              <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Subscribe to our channel for instant access to breaking news, in-depth analysis, and exclusive content delivered directly to your feed.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-lg mx-auto">
              <Button size="lg" className="text-xl px-10 py-6 w-full sm:w-auto text-white bg-gradient-to-r from-blue-600 to-fuchsia-600 hover:opacity-90">
                <Youtube className="w-6 h-6 mr-3" />
                Subscribe Now
              </Button>
              <Button variant="outline" size="lg" className="text-xl px-10 py-6 w-full sm:w-auto border-2">
                <Bell className="w-6 h-6 mr-3" />
                Get Notifications
              </Button>
            </div>

            <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto pt-12 border-t-2">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 mx-auto bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center">
                  <Zap className="w-8 h-8 text-red-600" />
                </div>
                <div className="text-2xl font-bold text-primary">Daily</div>
                <div className="text-muted-foreground">Breaking News Updates</div>
              </div>
              <div className="text-center space-y-3">
                <div className="w-16 h-16 mx-auto bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <Play className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-primary">Weekly</div>
                <div className="text-muted-foreground">In-Depth Analysis</div>
              </div>
              <div className="text-center space-y-3">
                <div className="w-16 h-16 mx-auto bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-muted-foreground">Live Coverage</div>
              </div>
            </div>

            <div className="absolute -top-12 -left-12 w-48 h-48 bg-red-600/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
          </CardContent>
        </Card>

        <div className="mt-16 text-center space-y-6">
          <p className="text-xl text-muted-foreground">
            Have questions or news tips? We'd love to hear from you.
          </p>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg border-2 hover:bg-primary hover:text-primary-foreground transition-colors"
            style={{
              color: "inherit", 
              borderColor: "currentColor",
              backgroundColor: "transparent"
            }}
          >
            <Mail className="w-5 h-5 mr-2" />
            <span>Contact Our Newsroom</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Subscribe;
