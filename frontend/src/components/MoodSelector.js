import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Smile, Zap, Heart, Target, X } from "lucide-react";

const MoodSelector = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [isVisible, setIsVisible] = useState(true);

  const moods = [
    {
      id: "calm",
      name: "Calm",
      icon: <Heart className="h-5 w-5" />,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      description: "Find peace in your financial journey"
    },
    {
      id: "focused",
      name: "Focused",
      icon: <Target className="h-5 w-5" />,
      color: "text-primary",
      bgColor: "bg-primary/10",
      description: "Ready to tackle your goals"
    },
    {
      id: "energetic",
      name: "Energetic",
      icon: <Zap className="h-5 w-5" />,
      color: "text-accent",
      bgColor: "bg-accent/10",
      description: "Embrace the excitement of growth"
    },
    {
      id: "optimistic",
      name: "Optimistic",
      icon: <Smile className="h-5 w-5" />,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      description: "Bright future ahead"
    }
  ];

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    // Apply mood-based color adjustments to CSS variables
    const root = document.documentElement;
    
    switch (mood.id) {
      case "calm":
        root.style.setProperty('--mood-accent', 'oklch(0.7156 0.0246 258.3684)');
        break;
      case "focused":
        root.style.setProperty('--mood-accent', 'oklch(0.3732 0.0248 260.0989)');
        break;
      case "energetic":
        root.style.setProperty('--mood-accent', 'oklch(0.2143 0.0250 266.8233)');
        break;
      case "optimistic":
        root.style.setProperty('--mood-accent', 'oklch(0.7156 0.0246 258.3684)');
        break;
      default:
        root.style.setProperty('--mood-accent', 'oklch(0.3732 0.0248 260.0989)');
    }
    
    // Auto-hide after selection
    setTimeout(() => setIsVisible(false), 2000);
  };

  const closeMoodSelector = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed top-20 right-4 z-40 animate-in slide-in-from-right duration-500">
      <Card className="p-4 bg-background/95 backdrop-blur-md border-border/20 shadow-lg max-w-xs">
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
        
        <div className="grid grid-cols-2 gap-2">
          {moods.map((mood) => (
            <Button
              key={mood.id}
              variant={selectedMood?.id === mood.id ? "default" : "ghost"}
              onClick={() => handleMoodSelect(mood)}
              className={`flex flex-col items-center space-y-1 h-auto py-3 px-2 ${
                selectedMood?.id === mood.id
                  ? "bg-primary text-primary-foreground"
                  : `${mood.bgColor} ${mood.color} hover:${mood.bgColor}`
              } transition-all duration-300 hover:scale-105`}
            >
              {mood.icon}
              <span className="text-xs font-medium">{mood.name}</span>
            </Button>
          ))}
        </div>
        
        {selectedMood && (
          <div className="mt-3 p-2 bg-muted/50 rounded-lg animate-in fade-in duration-300">
            <p className="text-xs text-foreground/70 text-center">
              {selectedMood.description}
            </p>
          </div>
        )}
        
        <p className="text-xs text-foreground/50 text-center mt-2">
          Your mood helps personalize your experience
        </p>
      </Card>
    </div>
  );
};

export default MoodSelector;