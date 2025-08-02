import React, { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Play, Pause } from "lucide-react";

const VideoHero = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVideoLoad = () => {
    setIsLoaded(true);
  };

  return (
    <section className="relative w-full h-[60vh] md:h-[60vh] overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        {/* Enhanced Table Mountain background with zoom effect */}
        <div className="relative w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1580060839134-75a5edca2e99?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3"
            alt="Table Mountain Cape Town South Africa - seize the day with BrightWealth"
            className="w-full h-full object-cover transition-transform duration-[3000ms] hover:scale-110"
            style={{ filter: 'brightness(0.7)' }}
          />
          
          {/* Enhanced overlay with deeper navy */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent/60 to-primary/40"></div>
          
          {/* Enhanced particle effects with floating animation */}
          <div className="absolute inset-0 opacity-40">
            {[...Array(25)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-particle-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 4}s`
                }}
              ></div>
            ))}
            
            {/* Soft light bursts for aspiration */}
            {[...Array(8)].map((_, i) => (
              <div
                key={`burst-${i}`}
                className="absolute w-2 h-2 bg-white/30 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animation: `pulse 4s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 4}s`
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-4xl mx-auto">
          {/* Enhanced hero title with cultural glyph */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
            BrightWealth: Seize Today, Trust Tomorrow
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-2 font-light tracking-wide">
            Carpe Diem Credula Postero
          </p>
          <p className="text-base md:text-lg mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Welcome to your growth journey—let's build a brighter future together! 
            Join South Africa's most trusted wealth-building community.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button 
              size="lg" 
              className="btn-enhanced bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg rounded-full transition-all duration-300 hover:scale-107 transform animate-pulse"
            >
              Start Your Journey
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              onClick={togglePlay}
              className="glass bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 px-6 py-4 text-lg rounded-full transition-all duration-300 hover:scale-105 flex items-center space-x-2"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </Button>
          </div>

          {/* Enhanced hashtags with staggered animation */}
          <div className="flex flex-wrap justify-center gap-3 mb-4">
            {["#SeizeToday", "#CarpeDiemCP", "#BrightWealth"].map((hashtag, index) => (
              <span
                key={index}
                className="text-white/90 text-sm glass bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 hover:bg-white/25 transition-all duration-300 cursor-pointer animate-fade-in"
                style={{
                  animationDelay: `${index * 0.3 + 1}s`,
                }}
              >
                {hashtag}
              </span>
            ))}
          </div>

          {/* Welcome message */}
          <div className="animate-fade-in" style={{ animationDelay: '2s' }}>
            <p className="text-white/80 text-sm max-w-xl mx-auto">
              Welcome to your growth journey—let's build a brighter future together! 🌱
            </p>
          </div>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default VideoHero;