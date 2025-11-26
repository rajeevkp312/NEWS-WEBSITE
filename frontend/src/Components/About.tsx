import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, Users, Globe, Zap, Youtube, Mail, Shield, Clock } from "lucide-react";

const achievements = [
  {
    icon: Award,
    title: "Silver Play Button",
    description: "YouTube's recognition for reaching 100,000+ subscribers",
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    icon: Users,
    title: "100K+ Community",
    description: "Engaged viewers from around the world",
    color: "text-blue-600",
    bg: "bg-blue-100"
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description: "News from every corner of the world",
    color: "text-green-600",
    bg: "bg-green-100"
  },
  {
    icon: Shield,
    title: "Trusted Source",
    description: "Verified facts and unbiased reporting",
    color: "text-purple-600",
    bg: "bg-purple-100"
  },
  {
    icon: Zap,
    title: "Breaking News",
    description: "First to report major developments",
    color: "text-red-600",
    bg: "bg-red-100"
  },
  {
    icon: Clock,
    title: "24/7 Coverage",
    description: "Round-the-clock news monitoring",
    color: "text-orange-600",
    bg: "bg-orange-100"
  }
];

const About = () => {
  return (
    <section id="about" className="py-14 relative bg-gradient-to-br from-fuchsia-50 via-blue-50 to-violet-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <Badge variant="outline" className="text-sm px-4 py-1 rounded-full border-blue-300 text-blue-600 bg-blue-50/60">
                <Award className="w-4 h-4 mr-2 text-blue-600" />
                About Our Mission
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Trusted News
                <span className="text-primary block">
                  Since Day One
                </span>
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                With over 100,000 subscribers and YouTube's Silver Play Button, we've built a community that trusts us for accurate, timely, and unbiased journalism.
              </p>
            </div>

            <div className="space-y-4 text-sm text-muted-foreground">
              <p>
                Our mission is simple: deliver the truth. In an era of misinformation, we stand as a beacon of reliable journalism, breaking down complex stories into clear, actionable insights.
              </p>
              <p>
                From breaking news to deep investigative pieces, we cover the stories that shape our world with integrity, accuracy, and the perspective you need to stay informed.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button className="text-sm px-6 py-2 text-white bg-gradient-to-r from-blue-600 to-fuchsia-600 hover:opacity-90">
                <Mail className="w-4 h-4 mr-2" />
                Contact Us
              </Button>
              <Button variant="outline" className="text-sm px-6 py-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                <Youtube className="w-4 h-4 mr-2" />
                Our Story
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <Card key={index} className="group rounded-xl overflow-hidden hover:shadow-xl shadow-blue-500/10 hover:shadow-blue-500/20 transition-all duration-300 hover:scale-[1.02] bg-white/90 border border-blue-200/40">
                  <CardContent className="p-4 text-center space-y-3">
                    <div className={`w-12 h-12 mx-auto rounded-xl ${achievement.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <achievement.icon className={`w-6 h-6 ${achievement.color}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-base mb-1 text-gray-900 dark:text-white">{achievement.title}</h3>
                      <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                        {achievement.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="rounded-2xl ring-1 ring-blue-200/50 shadow-xl shadow-blue-500/20 bg-gradient-to-br from-white to-blue-50">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <Award className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Silver Play Button</h3>
                  <p className="text-muted-foreground mb-4 text-sm">
                    YouTube's recognition for building a community of 100,000+ subscribers who trust our journalism.
                  </p>
                  <Badge variant="secondary" className="text-sm px-3 py-1 rounded-full">
                    <Users className="w-4 h-4 mr-2" />
                    100K+ Subscribers
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
