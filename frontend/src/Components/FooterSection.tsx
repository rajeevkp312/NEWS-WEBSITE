import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Youtube, Twitter, Instagram, Facebook, Mail, Award, Play, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { useState } from "react";

const FooterSection = () => {
  const [activeDialog, setActiveDialog] = useState<null | "privacy" | "terms" | "editorial" | "contact">(null);
  return (
    <footer className="border-t border-border/50 bg-gradient-to-br from-fuchsia-50 via-blue-50 to-violet-50">
      <div className="container mx-auto py-16 px-6 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="space-y-6">
            <div className="flex flex-col space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 border border-accent/30 flex items-center justify-center">
                  <Play className="h-6 w-6 text-accent fill-current" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-xl font-semibold tracking-wide">ANURAG MISHRA</span>
                </div>
              </div>
              <Badge variant="outline" className="w-fit text-xs px-3 py-1.5 border-accent/30">
                <Award className="w-3 h-3 mr-2 text-accent" />
                100K+ Subscribers
              </Badge>
            </div>
            <p className="text-muted-foreground leading-relaxed text-sm font-light">
              Your premier destination for curated news, investigative journalism, and comprehensive coverage of global events with unparalleled sophistication.
            </p>
          </div>

          <div className="space-y-5">
            <h3 className="font-serif text-base font-semibold tracking-wide gold-accent pb-2">NAVIGATION</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="#home" className="hover:text-accent transition-all text-xs tracking-[0.1em] uppercase">Home</a></li>
              <li><a href="#youtube-videos" className="hover:text-accent transition-all text-xs tracking-[0.1em] uppercase">Latest Videos</a></li>
              <li><a href="#videos" className="hover:text-accent transition-all text-xs tracking-[0.1em] uppercase">Video Gallery</a></li>
              <li><a href="#about" className="hover:text-accent transition-all text-xs tracking-[0.1em] uppercase">About Us</a></li>
              <li><a href="#" className="hover:text-accent transition-all text-xs tracking-[0.1em] uppercase">Archives</a></li>
            </ul>
          </div>

          <div className="space-y-5">
            <h3 className="font-serif text-base font-semibold tracking-wide gold-accent pb-2">CONNECT</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <Button 
                variant="outline" 
                className="justify-center text-[10px] tracking-normal border-border/50 hover:border-accent hover:text-accent transition-all px-1.5 py-2 min-w-0"
                onClick={() => window.open('https://youtube.com/channel/UCZ_Wfw3Tgl0kX9IfF83mWsg', '_blank')}
              >
                <Youtube className="h-3.5 w-3.5 mr-1 flex-shrink-0" />
                <span className="whitespace-nowrap text-[10px]">YOUTUBE</span>
              </Button>
              <Button 
                variant="outline" 
                className="justify-center text-[10px] tracking-normal border-border/50 hover:border-accent hover:text-accent transition-all px-1.5 py-2 min-w-0"
                onClick={() => window.open('https://twitter.com/Anuragm54056260?t=ahvk1M5onti_CZUcXh-FwQ&s=09', '_blank')}
              >
                <Twitter className="h-3.5 w-3.5 mr-1 flex-shrink-0" />
                <span className="whitespace-nowrap text-[10px]">TWITTER</span>
              </Button>
              <Button 
                variant="outline" 
                className="justify-center text-[10px] tracking-normal border-border/50 hover:border-accent hover:text-accent transition-all px-1.5 py-2 min-w-0"
                onClick={() => window.open('https://instagram.com/insta_repoter_anurag?igsh=YjM4NzlsdzA5cGpw', '_blank')}
              >
                <Instagram className="h-3.5 w-3.5 mr-1 flex-shrink-0" />
                <span className="whitespace-nowrap text-[10px]">INSTAGRAM</span>
              </Button>
              <Button 
                variant="outline" 
                className="justify-center text-[10px] tracking-normal border-border/50 hover:border-accent hover:text-accent transition-all px-1.5 py-2 min-w-0"
                onClick={() => window.open('https://facebook.com/profile.php?id=100084224673884&mibextid=ZbWKwL', '_blank')}
              >
                <Facebook className="h-3.5 w-3.5 mr-1 flex-shrink-0" />
                <span className="whitespace-nowrap text-[10px]">FACEBOOK</span>
              </Button>
            </div>
            
            <div className="space-y-4 pt-4 border-t border-border/30">
              <Button variant="ghost" className="w-full justify-start p-0 h-auto text-xs hover:text-accent">
                <Mail className="w-4 h-4 mr-2" />
                news@channel.com
              </Button>
              <p className="text-muted-foreground text-xs font-light leading-relaxed">
                Send us your exclusive news tips and story suggestions
              </p>
              <Button 
                className="w-full text-white bg-gradient-to-r from-blue-600 to-fuchsia-600 hover:opacity-90 text-xs tracking-[0.1em] uppercase font-medium py-6"
                onClick={() => window.open('https://youtube.com/channel/UCZ_Wfw3Tgl0kX9IfF83mWsg', '_blank')}
              >
                <Youtube className="w-4 h-4 mr-2" />
                Subscribe Now
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border/30 mt-12 pt-8 flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
          <div className="text-muted-foreground text-xs tracking-wide">
            © 2025 ANURAG MISHRA. ALL RIGHTS RESERVED. | PROFESSIONAL JOURNALISM SINCE 2020
          </div>
          <div className="flex flex-wrap justify-center lg:justify-end space-x-8 text-muted-foreground">
            <button type="button" onClick={() => setActiveDialog("privacy")} className="hover:text-accent transition-all text-xs tracking-[0.1em] uppercase">Privacy Policy</button>
            <button type="button" onClick={() => setActiveDialog("terms")} className="hover:text-accent transition-all text-xs tracking-[0.1em] uppercase">Terms of Service</button>
            <button type="button" onClick={() => setActiveDialog("editorial")} className="hover:text-accent transition-all text-xs tracking-[0.1em] uppercase">Editorial Guidelines</button>
            <button type="button" onClick={() => setActiveDialog("contact")} className="hover:text-accent transition-all text-xs tracking-[0.1em] uppercase">Contact</button>
          </div>
        </div>

        <Dialog open={!!activeDialog} onOpenChange={(open) => { if (!open) setActiveDialog(null); }}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {activeDialog === "privacy" && "Privacy Policy"}
                {activeDialog === "terms" && "Terms of Service"}
                {activeDialog === "editorial" && "Editorial Guidelines"}
                {activeDialog === "contact" && "Contact Us"}
              </DialogTitle>
              <DialogDescription>
                {activeDialog === "privacy" && "We value your privacy. This summary explains what we collect and how we use it."}
                {activeDialog === "terms" && "Please read these terms carefully before using our services."}
                {activeDialog === "editorial" && "Our newsroom follows strict standards to ensure accuracy and fairness."}
                {activeDialog === "contact" && "Reach out to our newsroom with tips, feedback, or enquiries."}
              </DialogDescription>
            </DialogHeader>

            {activeDialog === "privacy" && (
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>We collect minimal data such as device info and interaction analytics to improve performance. If you contact us, we store your email to respond.</p>
                <p>We do not sell personal data. Cookies may be used for preferences, analytics, and embedded video performance.</p>
                <p>For any privacy request, email <a href="mailto:news@channel.com" className="underline">news@channel.com</a>.</p>
              </div>
            )}

            {activeDialog === "terms" && (
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>By accessing our site or videos, you agree to use content for lawful purposes and respect copyright.</p>
                <p>Information is provided "as is" without warranties. We may update features or policies without prior notice.</p>
                <p>Jurisdiction and dispute resolution follow applicable Indian law.</p>
              </div>
            )}

            {activeDialog === "editorial" && (
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>Accuracy first: stories are verified with multiple sources wherever possible.</p>
                <p>Corrections policy: substantiated errors are corrected promptly with transparent notes.</p>
                <p>Independence: editorial decisions are free from advertiser influence and personal interests.</p>
              </div>
            )}

            {activeDialog === "contact" && (
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>Email us at <a href="mailto:news@channel.com" className="underline">news@channel.com</a> for tips, partnerships, or media enquiries.</p>
                <p>For time-sensitive matters, include a phone number and a brief description. We aim to respond within 24–48 hours.</p>
              </div>
            )}

            <DialogFooter>
              <Button variant="outline" onClick={() => setActiveDialog(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </footer>
  );
};

export default FooterSection;
