import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Youtube, Twitter, Instagram, Facebook, Mail, Award, ExternalLink } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container py-16 pl-6 sm:pl-8 lg:pl-12">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center">
                <img src="/logo.png" alt="Logo" className="w-12 h-12 rounded-full object-cover" />
              </div>
              <div>
                <span className="font-bold text-2xl">NewsChannel</span>
                <Badge variant="secondary" className="ml-2">
                  <Award className="w-3 h-3 mr-1 text-gray-500" />
                  100K+
                </Badge>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Your premier source for breaking news, investigative journalism, and comprehensive coverage of global events. Trusted by over 100,000 subscribers worldwide.
            </p>
            <Badge variant="outline" className="w-fit text-sm px-4 py-2">
              <Award className="w-4 h-4 mr-2 text-gray-500" />
              Silver Play Button Recipient
            </Badge>
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-xl">Quick Links</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="#home" className="hover:text-primary transition-colors text-lg">Home</a></li>
              <li><a href="#youtube-videos" className="hover:text-primary transition-colors text-lg">Latest Videos</a></li>
              <li><a href="#videos" className="hover:text-primary transition-colors text-lg">Video Gallery</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors text-lg">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-lg">Archives</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-xl">News Categories</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors text-lg">Politics & Government</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-lg">Economics & Business</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-lg">Technology & Science</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-lg">Health & Environment</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-lg">International Affairs</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-xl">Connect With Us</h3>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                className="justify-start"
                onClick={() => window.open('https://youtube.com/channel/UCZ_Wfw3Tgl0kX9IfF83mWsg', '_blank')}
              >
                <Youtube className="h-5 w-5 mr-2" style={{color: "#dc2626"}} />
                YouTube
              </Button>
              <Button 
                variant="outline" 
                className="justify-start"
                onClick={() => window.open('https://twitter.com/Anuragm54056260?t=ahvk1M5onti_CZUcXh-FwQ&s=09', '_blank')}
              >
                <Twitter className="h-5 w-5 mr-2" style={{color: "#1d9bf0"}} />
                Twitter
              </Button>
              <Button 
                variant="outline" 
                className="justify-start"
                onClick={() => window.open('https://instagram.com/insta_repoter_anurag?igsh=YjM4NzlsdzA5cGpw', '_blank')}
              >
                <Instagram className="h-5 w-5 mr-2" style={{color: "#e1306c"}} />
                Instagram
              </Button>
              <Button 
                variant="outline" 
                className="justify-start"
                onClick={() => window.open('https://facebook.com/profile.php?id=100084224673884&mibextid=ZbWKwL', '_blank')}
              >
                <Facebook className="h-5 w-5 mr-2" style={{color: "#1877f2"}} />
                Facebook
              </Button>
            </div>
            
            <div className="space-y-4 pt-4 border-t">
              <Button variant="ghost" className="w-full justify-start p-0 h-auto text-lg">
                <Mail className="w-5 h-5 mr-3" />
                news@channel.com
              </Button>
              <p className="text-muted-foreground">
                Send us your news tips and story suggestions
              </p>
              <Button 
                className="w-full bg-red-600 hover:bg-red-700"
                onClick={() => window.open('https://youtube.com/channel/UCZ_Wfw3Tgl0kX9IfF83mWsg', '_blank')}
              >
                <Youtube className="w-4 h-4 mr-2" />
                Subscribe Now
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
          <div className="text-muted-foreground text-lg">
            © 2024 NewsChannel. All rights reserved. | Professional journalism since 2020
          </div>
          <div className="flex flex-wrap justify-center lg:justify-end space-x-8 text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors text-lg">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors text-lg">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors text-lg">Editorial Guidelines</a>
            <a href="#" className="hover:text-primary transition-colors text-lg">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
