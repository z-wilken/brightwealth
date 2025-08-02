import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Smile, Zap, Heart, Target, X, RotateCcw } from "lucide-react";

const MoodSelector = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [isVisible, setIsVisible] = useState(true);
  const [showNotification, setShowNotification] = useState(false);

  const moods = [
    {
      id: "calm",
      name: "Calm",
      icon: <Heart className="h-4 w-4" />,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      description: "Find peace in your financial journey",
      cssVar: "oklch(0.7156 0.0246 258.3684)"
    },
    {
      id: "focused",
      name: "Focused",
      icon: <Target className="h-4 w-4" />,
      color: "text-primary",
      bgColor: "bg-primary/10",
      description: "Ready to tackle your goals",
      cssVar: "oklch(0.36 0.025 260.0989)"
    },
    {
      id: "energetic",
      name: "Energetic",
      icon: <Zap className="h-4 w-4" />,
      color: "text-accent",
      bgColor: "bg-accent/10",
      description: "Embrace the excitement of growth",
      cssVar: "oklch(0.2143 0.0250 266.8233)"
    },
    {
      id: "optimistic",
      name: "Optimistic",
      icon: <Smile className="h-4 w-4" />,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      description: "Bright future ahead",
      cssVar: "oklch(0.7156 0.0246 258.3684)"
    }
  ];

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    
    // Apply mood-based color adjustments with smooth transition
    const root = document.documentElement;
    root.style.transition = 'all 0.3s ease';
    root.style.setProperty('--mood-accent', mood.cssVar);
    root.style.setProperty('--secondary', mood.cssVar);
    
    // Save mood preference in localStorage
    localStorage.setItem('brightwealth-mood', JSON.stringify(mood));
    
    // Show notification
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
    
    // Auto-hide after selection
    setTimeout(() => setIsVisible(false), 3000);
  };

  const resetMood = () => {
    const root = document.documentElement;
    root.style.setProperty('--mood-accent', 'oklch(0.36 0.025 260.0989)');
    root.style.setProperty('--secondary', 'oklch(0.7156 0.0246 258.3684)');
    localStorage.removeItem('brightwealth-mood');
    setSelectedMood(null);
    
    // Show notification
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const closeMoodSelector = () => {
    setIsVisible(false);
  };

  // Load saved mood on component mount
  useEffect(() => {
    const savedMood = localStorage.getItem('brightwealth-mood');
    if (savedMood) {
      const mood = JSON.parse(savedMood);
      setSelectedMood(mood);
      const root = document.documentElement;
      root.style.setProperty('--mood-accent', mood.cssVar);
      root.style.setProperty('--secondary', mood.cssVar);
    }
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Mood Selector Card */}
      <div className="fixed top-20 right-4 z-40 animate-slide-in-right">
        <Card className="p-4 glass-card bg-background/95 backdrop-blur-md border-border/20 shadow-lg max-w-xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-foreground">How are you feeling today?</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={closeMoodSelector}
              className="h-6 w-6 p-0 hover:bg-background/50"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-2 mb-3">
            {moods.map((mood) => (
              <Button
                key={mood.id}
                variant={selectedMood?.id === mood.id ? "default" : "ghost"}
                onClick={() => handleMoodSelect(mood)}
                className={`flex flex-col items-center space-y-1 h-auto py-3 px-2 transition-all duration-300 hover:scale-105 ${
                  selectedMood?.id === mood.id
                    ? "bg-primary text-primary-foreground"
                    : `${mood.bgColor} ${mood.color} hover:${mood.bgColor}`
                }`}
              >
                {mood.icon}
                <span className="text-xs font-medium">{mood.name}</span>
              </Button>
            ))}
          </div>
          
          {selectedMood && (
            <div className="mb-3 p-2 bg-muted/50 rounded-lg animate-scale-up">
              <p className="text-xs text-foreground/70 text-center mb-2">
                {selectedMood.description}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={resetMood}
                className="w-full text-xs hover:bg-background/50 flex items-center space-x-1"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset to Default</span>
              </Button>
            </div>
          )}
          
          <p className="text-xs text-foreground/50 text-center">
            Your mood helps personalize your experience
          </p>
        </Card>
      </div>

      {/* Notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
          <div className="notification">
            {selectedMood 
              ? `Switched to ${selectedMood.name.toLowerCase()} mode`
              : "Reset to default mode"
            }
          </div>
        </div>
      )}
    </>
  );
};

export default MoodSelector;