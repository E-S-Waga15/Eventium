import { motion } from 'motion/react';
import {
  Target,
  Eye,
  Award,
  Users,
  Globe,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { Navbar } from './Navbar';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Language } from '../lib/i18n';

interface AboutPageProps {
  language: Language;
  onToggleLanguage: () => void;
  onNavigateHome: () => void;
  onNavigateToEvents: () => void;
  onNavigateToAdmin: () => void;
  onNavigateToAbout: () => void;
  onNavigateToVisitor?: () => void;
  userProfile?: {
    name: string;
    email: string;
    avatar?: string;
  } | null;
  onLogout?: () => void;
}

export function AboutPage({
  language,
  onToggleLanguage,
  onNavigateHome,
  onNavigateToEvents,
  onNavigateToAdmin,
  onNavigateToAbout,
  onNavigateToVisitor,
  userProfile,
  onLogout,
}: AboutPageProps) {
  const stats = [
    { icon: Users, label: 'Active Users', value: '50,000+', color: 'text-primary' },
    { icon: Globe, label: 'Events Hosted', value: '1,200+', color: 'text-accent' },
    { icon: TrendingUp, label: 'Success Rate', value: '98%', color: 'text-primary' },
    { icon: Award, label: 'Industry Awards', value: '15+', color: 'text-accent' },
  ];

  const features = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To connect people with world-class events and exhibitions, fostering meaningful business relationships and cultural exchange.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To become the leading global platform for event discovery and management in the Middle East and beyond.',
    },
    {
      icon: Award,
      title: 'Our Values',
      description: 'Excellence, Innovation, Integrity, and Customer-Centricity guide everything we do.',
    },
  ];

  const team = [
    {
      name: 'Ahmed Al-Rashid',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
    },
    {
      name: 'Sarah Johnson',
      role: 'Chief Technology Officer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    },
    {
      name: 'Mohammed Al-Fahad',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
    },
    {
      name: 'Emily Chen',
      role: 'Marketing Director',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        language={language}
        onToggleLanguage={onToggleLanguage}
        onNavigateHome={onNavigateHome}
        onNavigateToEvents={onNavigateToEvents}
        onNavigateToAdmin={onNavigateToAdmin}
        onNavigateToAbout={onNavigateToAbout}
        onNavigateToVisitor={onNavigateToVisitor}
        userProfile={userProfile}
        onLogout={onLogout}
        currentPage="about"
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-4 bg-accent text-accent-foreground">About Us</Badge>
            <h1 className="text-4xl md:text-6xl mb-6">
              Connecting People Through Events
            </h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Eventium is the premier platform for discovering and managing world-class events, 
              exhibitions, and conferences across the Middle East and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="pt-6 text-center">
                    <stat.icon className={`w-12 h-12 mx-auto mb-4 ${stat.color}`} />
                    <div className="text-3xl mb-2">{stat.value}</div>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl mb-4 text-primary">
              What Drives Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our mission, vision, and values shape everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <feature.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 bg-primary text-white">Our Story</Badge>
              <h2 className="text-3xl md:text-4xl mb-6 text-primary">
                Building Bridges Through Events
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2020, Eventium emerged from a simple idea: make it easier for people to 
                  discover and participate in amazing events and exhibitions.
                </p>
                <p>
                  What started as a small platform has grown into the region's leading event discovery 
                  and management solution, serving thousands of visitors and hundreds of event organizers.
                </p>
                <p>
                  Today, we're proud to facilitate connections between attendees, exhibitors, and 
                  organizers across industries ranging from technology and manufacturing to food and 
                  real estate.
                </p>
              </div>
              <Button className="mt-6 bg-primary hover:bg-primary/90" onClick={onNavigateToEvents}>
                Explore Events
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1636293235717-7895bf07abc8?w=800&h=800&fit=crop)',
                  }}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent rounded-2xl -z-10" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary rounded-2xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl mb-4 text-primary">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The passionate people behind Eventium
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div
                    className="aspect-square bg-cover bg-center"
                    style={{ backgroundImage: `url(${member.image})` }}
                  />
                  <CardContent className="pt-6 text-center">
                    <h3 className="mb-1">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary to-primary-light rounded-2xl p-12 text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of event enthusiasts on Eventium today
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                onClick={onNavigateToVisitor}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Create Account
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={onNavigateToEvents}
                variant="outline"
                size="lg"
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
              >
                Browse Events
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
