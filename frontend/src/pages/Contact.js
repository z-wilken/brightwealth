import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Mail, MessageCircle, PenTool, Heart, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    type: "general"
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [storyData, setStoryData] = useState({
    title: "",
    author: "",
    email: "",
    story: "",
    category: "",
    allowPublic: true
  });

  const contactTypes = [
    { id: "general", name: "General Inquiry", icon: <MessageCircle className="h-4 w-4" /> },
    { id: "collaboration", name: "Collaboration", icon: <Heart className="h-4 w-4" /> },
    { id: "feedback", name: "Feedback", icon: <Send className="h-4 w-4" /> },
    { id: "support", name: "Support", icon: <Mail className="h-4 w-4" /> }
  ];

  const storyCategories = [
    "Debt Freedom Journey",
    "Investment Success",
    "Budgeting Breakthrough",
    "Side Hustle Story",
    "Mindful Money",
    "Retirement Planning",
    "Other"
  ];

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        type: "general"
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const handleStorySubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate story submission
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
      setStoryData({
        title: "",
        author: "",
        email: "",
        story: "",
        category: "",
        allowPublic: true
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleStoryChange = (e) => {
    const { name, value, type, checked } = e.target;
    setStoryData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Get In Touch
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto mb-8 leading-relaxed">
            Have questions about your financial journey? Want to share your story? 
            We're here to help and celebrate your success together.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="text-sm px-4 py-2 bg-background/50">
              <Clock className="h-3 w-3 mr-1" />
              24-48 hour response
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2 bg-background/50">
              <MapPin className="h-3 w-3 mr-1" />
              Based in Cape Town
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2 bg-background/50">
              <Heart className="h-3 w-3 mr-1" />
              Community first
            </Badge>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Success Message */}
        {isSubmitted && (
          <div className="mb-8 animate-in slide-in-from-top duration-500">
            <Card className="bg-secondary/10 border-secondary/20">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Thank You!</h3>
                <p className="text-foreground/70">
                  Your message has been received. We'll get back to you within 24-48 hours.
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Contact Tabs */}
        <Tabs defaultValue="contact" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-muted/30 rounded-full p-1 mb-12">
            <TabsTrigger value="contact" className="rounded-full flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>Contact Us</span>
            </TabsTrigger>
            <TabsTrigger value="story" className="rounded-full flex items-center space-x-2">
              <PenTool className="h-4 w-4" />
              <span>Share Your Story</span>
            </TabsTrigger>
          </TabsList>

          {/* Contact Form */}
          <TabsContent value="contact">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              {/* Contact Information */}
              <div className="lg:col-span-1 space-y-6">
                <Card className="border-border/20 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Mail className="h-5 w-5 text-primary" />
                      <span>Contact Information</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Email</h4>
                      <p className="text-foreground/70 text-sm">hello@brightwealth.co.za</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Response Time</h4>
                      <p className="text-foreground/70 text-sm">We typically respond within 24-48 hours</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Location</h4>
                      <p className="text-foreground/70 text-sm">Cape Town, South Africa</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Community</h4>
                      <p className="text-foreground/70 text-sm">Join us on social media @BrightWealth</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/20 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MessageCircle className="h-5 w-5 text-secondary" />
                      <span>Frequently Asked</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-foreground mb-1 text-sm">Is BrightWealth free to use?</h4>
                      <p className="text-foreground/70 text-xs">Yes! All our resources and tools are completely free.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1 text-sm">Can I share my story anonymously?</h4>
                      <p className="text-foreground/70 text-xs">Absolutely. We respect your privacy and offer anonymous sharing options.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1 text-sm">Do you provide financial advice?</h4>
                      <p className="text-foreground/70 text-xs">We provide educational content, not personalized financial advice.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="border-border/20 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-foreground">Send us a message</CardTitle>
                    <CardDescription>
                      We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleContactSubmit} className="space-y-6">
                      {/* Contact Type Selection */}
                      <div>
                        <label className="text-sm font-medium text-foreground mb-3 block">What can we help you with?</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {contactTypes.map((type) => (
                            <label
                              key={type.id}
                              className={`flex items-center space-x-2 p-3 border rounded-lg cursor-pointer transition-all duration-300 ${
                                formData.type === type.id
                                  ? "border-primary bg-primary/5"
                                  : "border-border/20 hover:border-primary/40"
                              }`}
                            >
                              <input
                                type="radio"
                                name="type"
                                value={type.id}
                                checked={formData.type === type.id}
                                onChange={handleInputChange}
                                className="sr-only"
                              />
                              <div className={`${formData.type === type.id ? "text-primary" : "text-foreground/60"}`}>
                                {type.icon}
                              </div>
                              <span className={`text-xs font-medium ${formData.type === type.id ? "text-primary" : "text-foreground/70"}`}>
                                {type.name}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 block">Name *</label>
                          <Input
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            placeholder="Your full name"
                            className="bg-background/50 border-border/20 focus:border-primary transition-colors duration-300"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 block">Email *</label>
                          <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            placeholder="your.email@example.com"
                            className="bg-background/50 border-border/20 focus:border-primary transition-colors duration-300"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Subject *</label>
                        <Input
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                          placeholder="What's this about?"
                          className="bg-background/50 border-border/20 focus:border-primary transition-colors duration-300"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Message *</label>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          placeholder="Tell us more about your question or how we can help..."
                          rows={6}
                          className="bg-background/50 border-border/20 focus:border-primary transition-colors duration-300 resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isLoading}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                      >
                        {isLoading ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            <span>Send Message</span>
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Story Submission Form */}
          <TabsContent value="story">
            <div className="max-w-4xl mx-auto">
              <Card className="border-border/20 bg-card/50 backdrop-blur-sm">
                <CardHeader className="text-center">
                  <CardTitle className="text-3xl font-bold text-foreground mb-2">Share Your Story</CardTitle>
                  <CardDescription className="text-lg">
                    Your financial journey could inspire others. Share your experience with the BrightWealth community.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleStorySubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Story Title *</label>
                        <Input
                          name="title"
                          value={storyData.title}
                          onChange={handleStoryChange}
                          required
                          placeholder="e.g., From Debt to Financial Freedom"
                          className="bg-background/50 border-border/20 focus:border-secondary transition-colors duration-300"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Category</label>
                        <select
                          name="category"
                          value={storyData.category}
                          onChange={handleStoryChange}
                          className="w-full p-3 border border-border/20 rounded-lg bg-background/50 focus:border-secondary transition-colors duration-300 text-foreground"
                        >
                          <option value="">Select a category</option>
                          {storyCategories.map((category) => (
                            <option key={category} value={category}>{category}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Author Name *</label>
                        <Input
                          name="author"
                          value={storyData.author}
                          onChange={handleStoryChange}
                          required
                          placeholder="How should we credit you?"
                          className="bg-background/50 border-border/20 focus:border-secondary transition-colors duration-300"
                        />
                        <p className="text-xs text-foreground/60 mt-1">You can use your real name, initials, or a pseudonym</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Email *</label>
                        <Input
                          type="email"
                          name="email"
                          value={storyData.email}
                          onChange={handleStoryChange}
                          required
                          placeholder="your.email@example.com"
                          className="bg-background/50 border-border/20 focus:border-secondary transition-colors duration-300"
                        />
                        <p className="text-xs text-foreground/60 mt-1">We'll contact you before publishing</p>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">Your Story *</label>
                      <Textarea
                        name="story"
                        value={storyData.story}
                        onChange={handleStoryChange}
                        required
                        placeholder="Share your financial journey... What challenges did you face? What strategies worked? What advice would you give others?"
                        rows={12}
                        className="bg-background/50 border-border/20 focus:border-secondary transition-colors duration-300 resize-none"
                      />
                      <p className="text-xs text-foreground/60 mt-1">
                        Aim for 300-800 words. Include specific details, numbers (if comfortable), and actionable insights.
                      </p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="allowPublic"
                        name="allowPublic"
                        checked={storyData.allowPublic}
                        onChange={handleStoryChange}
                        className="h-4 w-4 text-secondary focus:ring-secondary border-border/20 rounded"
                      />
                      <label htmlFor="allowPublic" className="text-sm text-foreground/70">
                        I consent to having my story published on the BrightWealth website and shared with the community
                      </label>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isLoading || !storyData.allowPublic}
                      className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <PenTool className="h-4 w-4" />
                          <span>Submit Story</span>
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Contact;