import React, { useState, useRef } from "react";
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
        {/* Placeholder for Table Mountain video - Using a high-quality stock image as fallback */}
        <div className="relative w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1580060839134-75a5edca2e99?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3"
            alt="Table Mountain Cape Town South Africa"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.7)' }}
          />
          
          {/* Animated particles overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent/50 to-primary/30"></div>
          
          {/* Subtle moving particles effect */}
          <div className="absolute inset-0 opacity-30">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 3}s`
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
            BrightWealth
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-2 font-light tracking-wide">
            Carpe Diem Credula Postero
          </p>
          <p className="text-base md:text-lg mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Seize the day, trust in tomorrow. Your journey to financial freedom starts here 
            with South Africa's most trusted wealth-building community.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg rounded-full transition-all duration-300 hover:scale-105 transform animate-pulse"
            >
              Join the Journey
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              onClick={togglePlay}
              className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 px-6 py-4 text-lg rounded-full transition-all duration-300 hover:scale-105 flex items-center space-x-2"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </Button>
          </div>

          {/* Hashtags */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {["#SeizeToday", "#CarpeDiemCP", "#BrightWealth"].map((hashtag, index) => (
              <span
                key={index}
                className="text-white/80 text-sm bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer"
                style={{
                  animationDelay: `${index * 0.3 + 1}s`,
                  animation: "fadeIn 1s ease-in-out forwards",
                  opacity: 0
                }}
              >
                {hashtag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default VideoHero;