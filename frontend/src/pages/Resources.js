import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { mockData } from "../data/mock";
import { Search, Download, ExternalLink, BookOpen, Calculator, FileText, Clock, Star } from "lucide-react";

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const categories = [
    { id: "all", name: "All Resources" },
    { id: "investing", name: "Investing" },
    { id: "tools", name: "Tools" },
    { id: "debt", name: "Debt" },
    { id: "mindfulness", name: "Mindfulness" },
    { id: "retirement", name: "Retirement" }
  ];

  const filteredResources = mockData.resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || 
                           resource.category.toLowerCase() === selectedCategory ||
                           resource.tags.includes(selectedCategory);
    
    return matchesSearch && matchesCategory;
  });

  const getResourceIcon = (type) => {
    switch (type) {
      case "Calculator":
        return <Calculator className="h-6 w-6" />;
      case "Tool":
        return <ExternalLink className="h-6 w-6" />;
      case "Workbook":
        return <BookOpen className="h-6 w-6" />;
      default:
        return <FileText className="h-6 w-6" />;
    }
  };

  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 3000);
      setEmail("");
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary/5 to-background py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Learning Resources
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto mb-8 leading-relaxed">
            Practical guides, calculators, and tools to accelerate your financial literacy journey. 
            All resources are tailored for the South African market and designed for real-world application.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">25+</div>
              <div className="text-sm text-foreground/60">Resources</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-secondary mb-1">Free</div>
              <div className="text-sm text-foreground/60">Access</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-accent mb-1">SA</div>
              <div className="text-sm text-foreground/60">Focused</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">Expert</div>
              <div className="text-sm text-foreground/60">Reviewed</div>
            </div>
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
                placeholder="Search guides, calculators, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background/50 border-border/20 focus:border-primary transition-colors duration-300"
              />
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-6 text-sm text-foreground/60">
              <span>{filteredResources.length} resources</span>
              <span>•</span>
              <span>Updated weekly</span>
            </div>
          </div>

          {/* Category Tabs */}
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 bg-muted/30 rounded-full p-1">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="rounded-full text-sm transition-all duration-300 data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground"
                >
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredResources.map((resource) => (
            <Card key={resource.id} className="group hover:scale-105 transition-all duration-300 hover:shadow-lg border-border/20 bg-card/50 backdrop-blur-sm overflow-hidden">
              {/* Resource Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={resource.image}
                  alt={resource.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/50 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-background/80 text-foreground">
                    {resource.type}
                  </Badge>
                </div>
                <div className="absolute bottom-4 right-4">
                  <div className="w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground">
                    {getResourceIcon(resource.type)}
                  </div>
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {resource.category}
                  </Badge>
                  <div className="flex items-center space-x-1 text-foreground/60">
                    <Clock className="h-3 w-3" />
                    <span className="text-xs">{resource.readTime}</span>
                  </div>
                </div>
                <CardTitle className="text-lg font-bold text-foreground line-clamp-2 group-hover:text-secondary transition-colors duration-300">
                  {resource.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <CardDescription className="text-foreground/70 mb-4 leading-relaxed line-clamp-3">
                  {resource.description}
                </CardDescription>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {resource.tags.slice(0, 3).map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Action Button */}
                <Button 
                  className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                  onClick={() => window.open(resource.downloadUrl, '_blank')}
                >
                  {resource.type === "Calculator" || resource.type === "Tool" ? (
                    <>
                      <ExternalLink className="h-4 w-4" />
                      <span>Use Tool</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" />
                      <span>Download</span>
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <section className="mb-16">
          <Card className="bg-gradient-to-r from-secondary/5 to-primary/5 border-border/20 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <Star className="h-12 w-12 text-secondary mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Get New Resources First
              </h2>
              <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed">
                Join our community to receive new guides, calculators, and tools as soon as they're published. 
                Plus get exclusive access to advanced resources.
              </p>
              
              <form onSubmit={handleNewsletterSignup} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-6">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-background/80 border-border/20 focus:border-secondary transition-colors duration-300"
                />
                <Button 
                  type="submit" 
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-2 rounded-lg transition-all duration-300 hover:scale-105"
                  disabled={isSubscribed}
                >
                  {isSubscribed ? "Subscribed!" : "Subscribe"}
                </Button>
              </form>
              
              <p className="text-sm text-foreground/50">
                Join 500+ South Africans building wealth. Unsubscribe anytime.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Featured Learning Modules */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Interactive Learning Modules
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Step-by-step guided lessons with practical exercises and real-world applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="group hover:scale-105 transition-all duration-300 hover:shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Calculator className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-bold text-foreground">
                      Depreciation Calculator Master Class
                    </CardTitle>
                    <p className="text-sm text-foreground/60">Interactive Tutorial</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-foreground/70 mb-6 leading-relaxed">
                  Learn the depreciation formula: <code className="bg-muted px-2 py-1 rounded text-sm">depreciation = cost × rate / years</code>
                  <br />Practice with real South African examples including cars, equipment, and property.
                </CardDescription>
                <Button variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                  Start Learning
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:scale-105 transition-all duration-300 hover:shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-bold text-foreground">
                      Language Learning for Financial Growth
                    </CardTitle>
                    <p className="text-sm text-foreground/60">Skill Development</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-foreground/70 mb-6 leading-relaxed">
                  Boost your earning potential by learning new languages. Tips for French, German, and Mandarin 
                  that can open doors to better career opportunities and travel budgeting.
                </CardDescription>
                <Button variant="outline" className="w-full hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
                  Explore Languages
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Resources;