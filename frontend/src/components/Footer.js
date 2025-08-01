import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { Twitter, Mail, Heart, MapPin, Phone } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 3000);
      setEmail("");
    }
  };

  return (
    <footer className="bg-accent text-white relative overflow-hidden">
      {/* Ndebele Pattern Background */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <pattern id="ndebele" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect width="20" height="20" fill="transparent"/>
              <polygon points="0,0 10,0 10,10 0,10" fill="white"/>
              <polygon points="10,10 20,10 20,20 10,20" fill="white"/>
              <circle cx="5" cy="15" r="2" fill="white"/>
              <circle cx="15" cy="5" r="2" fill="white"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ndebele)"/>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* About Us */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4">About BrightWealth</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              Empowering South Africans to build wealth through financial literacy, 
              mindful investing, and community support. Carpe Diem Credula Postero.
            </p>
            <div className="flex space-x-3 pt-2">
              <a 
                href="https://twitter.com/brightwealth" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors duration-300"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="mailto:hello@brightwealth.co.za"
                className="text-white/70 hover:text-white transition-colors duration-300"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/stories" className="text-white/80 hover:text-white transition-colors duration-300 text-sm">
                Community Stories
              </Link>
              <Link to="/resources" className="text-white/80 hover:text-white transition-colors duration-300 text-sm">
                Learning Resources
              </Link>
              <Link to="/tools" className="text-white/80 hover:text-white transition-colors duration-300 text-sm">
                Financial Tools
              </Link>
              <Link to="/contact" className="text-white/80 hover:text-white transition-colors duration-300 text-sm">
                Contact Us
              </Link>
              <Link to="/privacy" className="text-white/80 hover:text-white transition-colors duration-300 text-sm">
                Privacy Policy
              </Link>
            </nav>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4">Connect</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-white/80 text-sm">
                <Twitter className="h-4 w-4" />
                <span>@BrightWealth</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80 text-sm">
                <Mail className="h-4 w-4" />
                <span>hello@brightwealth.co.za</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80 text-sm">
                <MapPin className="h-4 w-4" />
                <span>Cape Town, South Africa</span>
              </div>
            </div>
            
            {/* Community Hashtags */}
            <div className="pt-2">
              <p className="text-sm text-white/60 mb-2">Join the conversation:</p>
              <div className="flex flex-wrap gap-1">
                {["#CarpeDiemCP", "#SeizeToday", "#BrightWealth"].map((hashtag, index) => (
                  <span key={index} className="text-xs bg-white/10 px-2 py-1 rounded text-white/80">
                    {hashtag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4">Stay Updated</h3>
            <p className="text-white/80 text-sm mb-4">
              Get weekly insights and success stories delivered to your inbox.
            </p>
            
            <form onSubmit={handleNewsletterSignup} className="space-y-3">
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 transition-colors duration-300"
              />
              <Button 
                type="submit" 
                className="w-full bg-white text-accent hover:bg-white/90 transition-all duration-300 hover:scale-105"
                disabled={isSubscribed}
              >
                {isSubscribed ? "Subscribed!" : "Subscribe"}
              </Button>
            </form>
            
            <p className="text-xs text-white/50">
              Join 500+ subscribers. Unsubscribe anytime.
            </p>
          </div>
        </div>

        <Separator className="my-8 bg-white/20" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-white/80 text-sm">
              © 2025 BrightWealth. All rights reserved.
            </p>
            <p className="text-white/60 text-xs mt-1">
              Carpe Diem Credula Postero - Seize the day, trust in tomorrow.
            </p>
          </div>
          
          <div className="flex items-center space-x-1 text-white/60 text-sm">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-400" />
            <span>in South Africa</span>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <p className="text-xs text-white/50 text-center leading-relaxed">
            BrightWealth provides educational content and tools for financial literacy. 
            This is not financial advice. Always consult with qualified financial advisors 
            before making investment decisions. Past performance does not guarantee future results.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;