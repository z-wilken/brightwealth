import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { mockData } from "../data/mock";
import { Search, Heart, MessageCircle, Share2, Filter, PenTool } from "lucide-react";

const Stories = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [likedStories, setLikedStories] = useState(new Set());

  const categories = [
    { id: "all", name: "All Stories" },
    { id: "debt-free", name: "Debt Freedom" },
    { id: "investing", name: "Investing" },
    { id: "budgeting", name: "Budgeting" },
    { id: "mindfulness", name: "Mindful Money" },
    { id: "side-hustle", name: "Side Hustles" }
  ];

  const filteredStories = mockData.stories.filter(story => {
    const matchesSearch = story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         story.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         story.author.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || 
                           story.tags.some(tag => tag.includes(selectedCategory)) ||
                           story.tags.includes(selectedCategory);
    
    return matchesSearch && matchesCategory;
  });

  const handleLike = (storyId) => {
    const newLikedStories = new Set(likedStories);
    if (newLikedStories.has(storyId)) {
      newLikedStories.delete(storyId);
    } else {
      newLikedStories.add(storyId);
    }
    setLikedStories(newLikedStories);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Community Stories
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto mb-8 leading-relaxed">
            Real journeys from South Africans transforming their financial lives. 
            Every story shared strengthens our community and inspires others to seize their day.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 flex items-center space-x-2">
              <PenTool className="h-5 w-5" />
              <span>Share Your Story</span>
            </Button>
            <p className="text-sm text-foreground/60">
              Inspire others with your financial journey
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Search and Filter Section */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-8">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-foreground/40 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search stories, authors, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background/50 border-border/20 focus:border-primary transition-colors duration-300"
              />
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-6 text-sm text-foreground/60">
              <span>{filteredStories.length} stories</span>
              <span>•</span>
              <span>{mockData.stats.members} community members</span>
            </div>
          </div>

          {/* Category Tabs */}
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 bg-muted/30 rounded-full p-1">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="rounded-full text-sm transition-all duration-300 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredStories.map((story) => (
            <Card key={story.id} className="group hover:scale-105 transition-all duration-300 hover:shadow-lg border-border/20 bg-card/50 backdrop-blur-sm overflow-hidden">
              {/* Story Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="flex space-x-2">
                    {story.tags.slice(0, 2).map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs bg-background/80 text-foreground">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-primary">
                        {story.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{story.author}</p>
                      <p className="text-xs text-foreground/60">{story.date}</p>
                    </div>
                  </div>
                  <span className="text-xs text-foreground/50">{story.readTime}</span>
                </div>
                <CardTitle className="text-lg font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors duration-300">
                  {story.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <CardDescription className="text-foreground/70 mb-4 leading-relaxed line-clamp-3">
                  {story.excerpt}
                </CardDescription>

                {/* Action Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleLike(story.id)}
                      className={`flex items-center space-x-1 text-sm transition-colors duration-300 ${
                        likedStories.has(story.id) ? "text-red-500" : "text-foreground/60 hover:text-red-500"
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${likedStories.has(story.id) ? "fill-current" : ""}`} />
                      <span>{story.likes + (likedStories.has(story.id) ? 1 : 0)}</span>
                    </button>
                    
                    <button className="flex items-center space-x-1 text-sm text-foreground/60 hover:text-primary transition-colors duration-300">
                      <MessageCircle className="h-4 w-4" />
                      <span>{story.comments}</span>
                    </button>
                  </div>

                  <button className="text-foreground/60 hover:text-primary transition-colors duration-300">
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button variant="outline" size="lg" className="hover:bg-primary hover:text-primary-foreground transition-all duration-300">
            Load More Stories
          </Button>
        </div>

        {/* Community CTA */}
        <section className="mt-20 py-16">
          <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-border/20 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <PenTool className="h-12 w-12 text-primary mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Share Your Story
              </h2>
              <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed">
                Your financial journey could inspire someone else to take their first step. 
                Join our community of storytellers and help others seize their day.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full transition-all duration-300 hover:scale-105">
                  Submit Your Story
                </Button>
                <p className="text-sm text-foreground/60">
                  Takes less than 5 minutes to share
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Stories;