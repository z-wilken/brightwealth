import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { mockData } from "../data/mock";
import { Calculator, Target, TrendingUp, Award, Lock, Play, CheckCircle, Clock, Zap } from "lucide-react";

const Tools = () => {
  const [userProgress, setUserProgress] = useState({
    storiesRead: 3,
    challengesCompleted: 5,
    totalPoints: 150,
    level: "Budget Novice"
  });

  const achievements = [
    { id: 1, name: "First Story", description: "Read your first community story", earned: true, points: 10 },
    { id: 2, name: "Budget Master", description: "Complete 5 budgeting challenges", earned: true, points: 50 },
    { id: 3, name: "Consistent Learner", description: "Visit the platform 7 days in a row", earned: false, points: 25 },
    { id: 4, name: "Community Contributor", description: "Share your first story", earned: false, points: 100 }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Available":
        return "text-secondary bg-secondary/10";
      case "Beta":
        return "text-primary bg-primary/10";
      case "Coming Soon":
        return "text-foreground/60 bg-muted";
      default:
        return "text-foreground/60 bg-muted";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Available":
        return <CheckCircle className="h-4 w-4" />;
      case "Beta":
        return <Zap className="h-4 w-4" />;
      case "Coming Soon":
        return <Clock className="h-4 w-4" />;
      default:
        return <Lock className="h-4 w-4" />;
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-accent/5 to-background py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Financial Tools
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto mb-8 leading-relaxed">
            Track your progress, challenge yourself, and grow your financial knowledge with our 
            interactive tools designed specifically for South African investors.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Progress Tracker Section */}
        <section className="mb-16">
          <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-border/20 backdrop-blur-sm">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-foreground mb-2">Your Progress</h2>
                <p className="text-foreground/70">Track your financial literacy journey</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">{userProgress.storiesRead}</div>
                  <div className="text-sm text-foreground/60">Stories Read</div>
                  <Progress value={(userProgress.storiesRead / 10) * 100} className="mt-2" />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-1">{userProgress.challengesCompleted}</div>
                  <div className="text-sm text-foreground/60">Challenges Done</div>
                  <Progress value={(userProgress.challengesCompleted / 10) * 100} className="mt-2" />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">{userProgress.totalPoints}</div>
                  <div className="text-sm text-foreground/60">Total Points</div>
                  <Progress value={(userProgress.totalPoints / 500) * 100} className="mt-2" />
                </div>
                <div className="text-center">
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {userProgress.level}
                  </Badge>
                  <div className="text-sm text-foreground/60 mt-1">Current Level</div>
                </div>
              </div>

              {/* Achievement Badges */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4 text-center">Achievements</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`text-center p-4 rounded-lg border transition-all duration-300 ${
                        achievement.earned
                          ? "bg-secondary/10 border-secondary/20 hover:scale-105"
                          : "bg-muted/20 border-border/20 opacity-60"
                      }`}
                    >
                      <Award className={`h-8 w-8 mx-auto mb-2 ${achievement.earned ? "text-secondary" : "text-foreground/40"}`} />
                      <div className="text-sm font-semibold text-foreground mb-1">{achievement.name}</div>
                      <div className="text-xs text-foreground/60 mb-2">{achievement.description}</div>
                      <Badge variant={achievement.earned ? "secondary" : "outline"} className="text-xs">
                        {achievement.points} pts
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Tools Grid */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Available Tools
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Practical tools to accelerate your financial journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mockData.tools.map((tool) => (
              <Card key={tool.id} className="group hover:scale-105 transition-all duration-300 hover:shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Calculator className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl font-bold text-foreground">
                          {tool.name}
                        </CardTitle>
                        <Badge className={`text-xs ${getStatusColor(tool.status)} flex items-center space-x-1 w-fit mt-1`}>
                          {getStatusIcon(tool.status)}
                          <span>{tool.status}</span>
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-foreground/70 mb-4 leading-relaxed">
                    {tool.description}
                  </CardDescription>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-2">Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {tool.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-foreground/70">
                          <CheckCircle className="h-3 w-3 text-secondary" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button 
                    className={`w-full transition-all duration-300 hover:scale-105 flex items-center space-x-2 ${
                      tool.status === "Available" 
                        ? "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                        : tool.status === "Beta"
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                        : "bg-muted text-muted-foreground cursor-not-allowed"
                    }`}
                    disabled={tool.status === "Coming Soon"}
                  >
                    {tool.status === "Available" || tool.status === "Beta" ? (
                      <>
                        <Play className="h-4 w-4" />
                        <span>{tool.status === "Beta" ? "Try Beta" : "Launch Tool"}</span>
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" />
                        <span>Coming Soon</span>
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Interactive Demo Section */}
        <section className="mb-16">
          <Card className="bg-gradient-to-r from-secondary/5 to-accent/5 border-border/20 backdrop-blur-sm">
            <CardContent className="p-12">
              <div className="text-center mb-8">
                <Calculator className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Try Our Compound Interest Calculator
                </h2>
                <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                  See how your money grows over time with the power of compound interest
                </p>
              </div>

              <Tabs defaultValue="calculator" className="w-full max-w-4xl mx-auto">
                <TabsList className="grid w-full grid-cols-2 bg-muted/30 rounded-full p-1">
                  <TabsTrigger value="calculator" className="rounded-full">Calculator</TabsTrigger>
                  <TabsTrigger value="results" className="rounded-full">Results</TabsTrigger>
                </TabsList>

                <TabsContent value="calculator" className="mt-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Initial Investment (R)</label>
                        <input 
                          type="number" 
                          placeholder="10000" 
                          className="w-full p-3 border border-border/20 rounded-lg bg-background/50 focus:border-secondary transition-colors duration-300"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Monthly Contribution (R)</label>
                        <input 
                          type="number" 
                          placeholder="500" 
                          className="w-full p-3 border border-border/20 rounded-lg bg-background/50 focus:border-secondary transition-colors duration-300"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Annual Interest Rate (%)</label>
                        <input 
                          type="number" 
                          placeholder="10" 
                          step="0.1"
                          className="w-full p-3 border border-border/20 rounded-lg bg-background/50 focus:border-secondary transition-colors duration-300"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Investment Period (Years)</label>
                        <input 
                          type="number" 
                          placeholder="10" 
                          className="w-full p-3 border border-border/20 rounded-lg bg-background/50 focus:border-secondary transition-colors duration-300"
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-center">
                      <div className="text-center p-8 bg-secondary/10 rounded-lg border border-secondary/20">
                        <div className="text-4xl font-bold text-secondary mb-2">R 234,567</div>
                        <div className="text-sm text-foreground/70 mb-4">Projected Final Amount</div>
                        <div className="text-2xl font-semibold text-primary mb-1">R 134,567</div>
                        <div className="text-xs text-foreground/60">Total Interest Earned</div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center mt-8">
                    <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-3 rounded-full transition-all duration-300 hover:scale-105">
                      Calculate Growth
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="results" className="mt-8">
                  <div className="text-center">
                    <div className="text-lg text-foreground/70 mb-8">
                      Interactive charts and detailed breakdown will appear here
                    </div>
                    <div className="bg-muted/20 border border-border/20 rounded-lg p-12">
                      <TrendingUp className="h-16 w-16 text-foreground/40 mx-auto mb-4" />
                      <p className="text-foreground/60">Growth visualization coming soon</p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </section>

        {/* Community Challenge CTA */}
        <section>
          <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-border/20 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <Target className="h-12 w-12 text-primary mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Join the 30-Day Money Challenge
              </h2>
              <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed">
                Transform your financial habits with daily challenges designed by South African financial experts. 
                Join hundreds of community members already participating.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full transition-all duration-300 hover:scale-105">
                  Start Challenge
                </Button>
                <p className="text-sm text-foreground/60">
                  Free to join • Track progress • Earn badges
                </p>
              </div>

              <div className="flex justify-center space-x-8 text-sm text-foreground/60">
                <div><span className="font-semibold text-primary">127</span> participants</div>
                <div><span className="font-semibold text-secondary">89%</span> completion rate</div>
                <div><span className="font-semibold text-accent">4.8/5</span> average rating</div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Tools;