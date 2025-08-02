import React, { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import MoodSelector from "../components/MoodSelector";
import VideoHero from "../components/VideoHero";
import { mockData } from "../data/mock";
import { TrendingUp, BookOpen, Users, Target, ArrowRight, Heart, Star, Lightbulb, ChevronLeft, ChevronRight } from "lucide-react";

const Home = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  // Quick Tips Carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % mockData.quickTips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 3000);
      setEmail("");
    }
  };

  const nextTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % mockData.quickTips.length);
  };

  const prevTip = () => {
    setCurrentTipIndex((prev) => (prev - 1 + mockData.quickTips.length) % mockData.quickTips.length);
  };

  const features = [
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Financial Growth",
      description: "Master budgeting, investing, and wealth-building strategies tailored for South African markets and conditions.",
      color: "text-secondary"
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Learning Resources",
      description: "Access guides, calculators, and interactive modules to boost your financial literacy with real SA examples.",
      color: "text-primary"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community Stories",
      description: "Read real experiences from fellow South Africans on their financial journeys across all provinces.",
      color: "text-accent"
    }
  ];

  return (
    <div className="w-full">
      {/* Mood Selector */}
      <MoodSelector />
      
      {/* Video Hero Section */}
      <VideoHero />

      {/* Main Content Container */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        
        {/* Quick Tips Section */}
        <section className="py-16">
          <Card className="bg-gradient-to-r from-secondary/5 to-primary/5 border-border/20 backdrop-blur-sm">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <Lightbulb className="h-8 w-8 text-primary mx-auto mb-3" />
                <h2 className="text-2xl font-bold text-foreground mb-2">Quick Financial Tips</h2>
                <p className="text-foreground/70">Daily wisdom for your wealth journey</p>
              </div>
              
              <div className="relative max-w-2xl mx-auto">
                <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-border/20">
                  <p className="text-foreground text-center text-lg leading-relaxed mb-4">
                    {mockData.quickTips[currentTipIndex].tip}
                  </p>
                  <div className="flex justify-center">
                    <Badge variant="secondary" className="text-xs">
                      {mockData.quickTips[currentTipIndex].category}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex justify-between items-center mt-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={prevTip}
                    className="hover:bg-primary/10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex space-x-2">
                    {mockData.quickTips.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                          index === currentTipIndex ? "bg-primary" : "bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={nextTip}
                    className="hover:bg-primary/10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Features Grid - Enhanced to 3-column for better readability */}
        <section className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">
              Empower Your Financial Future
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
              Join thousands of South Africans building wealth through practical strategies, 
              mindful investing, and community support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="card-enhanced group border-border/20 bg-card/50 backdrop-blur-sm">
                <CardHeader className="text-center pb-4">
                  <div className={`${feature.color} mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground mb-2">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-foreground/70 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Recent Stories Preview */}
        <section className="py-20">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Community Stories
              </h2>
              <p className="text-foreground/70">
                Real journeys from our BrightWealth community across South Africa
              </p>
            </div>
            <Button variant="outline" className="hidden md:flex items-center space-x-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              <span>Explore Stories</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.stories.slice(0, 3).map((story, index) => (
              <Card key={index} className="card-enhanced group border-border/20 bg-card/50 backdrop-blur-sm overflow-hidden">
                {/* Story Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-accent/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <Badge variant="secondary" className="text-xs bg-background/80 text-foreground">
                      {story.location}
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Heart className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold text-foreground line-clamp-2">
                        {story.title}
                      </CardTitle>
                      <p className="text-sm text-foreground/60">{story.author}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/70 mb-4 leading-relaxed line-clamp-3">
                    {story.excerpt}
                  </CardDescription>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {story.tags.slice(0, 2).map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <span className="text-xs text-foreground/50">{story.readTime}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 md:hidden">
            <Button variant="outline" className="items-center space-x-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              <span>Explore Stories</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </section>

        {/* Newsletter Signup - Enhanced */}
        <section className="py-20">
          <Card className="glass-card bg-gradient-to-r from-primary/5 to-secondary/5 border-border/20 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <Star className="h-12 w-12 text-primary mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Join the BrightWealth Community
              </h2>
              <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed">
                Get weekly insights, success stories, and practical tips delivered to your inbox. 
                Start your journey towards financial freedom today.
              </p>
              
              <form onSubmit={handleNewsletterSignup} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-background/80 border-border/20 focus:border-primary transition-colors duration-300"
                />
                <Button 
                  type="submit" 
                  className="btn-enhanced bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-2 rounded-lg"
                  disabled={isSubscribed}
                >
                  {isSubscribed ? "Subscribed!" : "Subscribe"}
                </Button>
              </form>
              
              <p className="text-sm text-foreground/50 mt-4">
                Join 500+ South Africans building wealth together. Unsubscribe anytime.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Hashtag Section - Enhanced */}
        <section className="py-16 text-center">
          <div className="flex flex-wrap justify-center gap-4">
            {["#SeizeToday", "#CarpeDiemCP", "#BrightWealth", "#FinancialFreedom", "#SouthAfrica"].map((hashtag, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="text-sm px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-pointer animate-fade-in"
                style={{
                  animationDelay: `${index * 0.2}s`,
                }}
              >
                {hashtag}
              </Badge>
            ))}
          </div>
        </section>

        {/* Disclaimer */}
        <section className="py-8">
          <p className="disclaimer">
            BrightWealth provides educational content and tools for financial literacy. 
            This is not personalized financial advice. Always consult with qualified financial advisors 
            before making investment decisions.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Home;