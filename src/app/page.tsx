"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, ArrowRight, Play, ChevronDown, Check, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [annualPricing, setAnnualPricing] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" }
  ];

  const features = [
    {
      icon: <SparklesIcon />,
      title: "AI SEO Content Generation",
      description: "Keyword targeting, meta tags, headings, and structure optimized for ranking."
    },
    {
      icon: <GlobeIcon />,
      title: "One-click WordPress Publish",
      description: "Connect via API key and publish directly to your WordPress site automatically."
    },
    {
      icon: <RefreshIcon />,
      title: "Existing Content Re-optimizer",
      description: "Fetch posts, analyze with AI, improve SEO, and republish seamlessly."
    },
    {
      icon: <CalendarIcon />,
      title: "Bulk Content Scheduling",
      description: "Queue up content and schedule publish dates for consistent posting."
    },
    {
      icon: <LinkIcon />,
      title: "Internal Linking Suggestions",
      description: "AI analyzes your site and suggests relevant internal links automatically."
    },
    {
      icon: <BarChartIcon />,
      title: "Content Performance Tracking",
      description: "Monitor rankings, traffic, and engagement for all your published content."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Connect Your WordPress Site",
      description: "Paste your WordPress API key or use OAuth. Setup takes less than 60 seconds."
    },
    {
      number: "02",
      title: "Enter Topic or Select Post",
      description: "Type a keyword/topic for new content, or choose an existing post to optimize."
    },
    {
      number: "03",
      title: "AI Writes, Optimizes & Publishes",
      description: "Our AI generates SEO-optimized content with meta tags and auto-publishes to WordPress."
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      monthlyPrice: 29,
      annualPrice: 23,
      description: "Perfect for individual bloggers",
      features: [
        "5 WordPress sites",
        "25 AI articles/month",
        "Basic SEO optimization",
        "Manual publish option",
        "Email support"
      ],
      popular: false
    },
    {
      name: "Pro",
      monthlyPrice: 79,
      annualPrice: 63,
      description: "Best for growing blogs & affiliates",
      features: [
        "15 WordPress sites",
        "100 AI articles/month",
        "Advanced SEO optimization",
        "Auto-publish feature",
        "Content re-optimization",
        "Internal linking suggestions",
        "Priority support"
      ],
      popular: true
    },
    {
      name: "Agency",
      monthlyPrice: 199,
      annualPrice: 159,
      description: "For agencies managing multiple clients",
      features: [
        "Unlimited WordPress sites",
        "Unlimited AI articles",
        "Advanced SEO optimization",
        "White-label reports",
        "Team collaboration",
        "API access",
        "Dedicated account manager"
      ],
      popular: false
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Affiliate Marketer",
      company: "TechGadgets247",
      quote: "I was spending 8 hours a week writing blog posts. Now wp-auto-blogger handles everything and my traffic increased 340% in 3 months.",
      results: "340% traffic increase"
    },
    {
      name: "Marcus Johnson",
      role: "Agency Owner",
      company: "ContentScale Agency",
      quote: "We manage 50+ client blogs. This tool cut our content production time by 80% and clients love the results. Page 1 rankings in weeks.",
      results: "80% time saved"
    },
    {
      name: "Emily Rodriguez",
      role: "Blogger",
      company: "HealthyLiving Blog",
      quote: "Finally, an AI tool that actually understands SEO! My old posts were ranking on page 3-4. After re-optimizing with wp-auto-blogger, I'm on page 1.",
      results: "Page 1 rankings"
    }
  ];

  const faqs = [
    {
      question: "Does it work with any WordPress site?",
      answer: "Yes! As long as your WordPress site has the REST API enabled (which is default on all WordPress installations), wp-auto-blogger works with any WordPress.com or self-hosted WordPress site."
    },
    {
      question: "Is the content Google-safe and not penalized?",
      answer: "Absolutely. Our AI is trained to produce high-quality, original content that follows Google's E-E-A-T guidelines. Unlike cheap spinners, we generate unique, valuable content that actually helps readers."
    },
    {
      question: "Can I edit the content before publishing?",
      answer: "Yes! You have full control. Choose between auto-publish mode for hands-off operation, or review mode where you can edit and approve each article before it goes live."
    },
    {
      question: "What AI model powers wp-auto-blogger?",
      answer: "We use a combination of GPT-4 and Claude depending on your plan. Both are fine-tuned for SEO content creation and consistently produce human-like, well-structured articles."
    }
  ];

  const stats = [
    { value: "5,000+", label: "Active Users" },
    { value: "10M+", label: "Articles Generated" },
    { value: "99.9%", label: "Uptime" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <span className="font-outfit font-bold text-xl text-foreground">wp-auto-blogger</span>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden md:block">
              <a href="#pricing" className="btn-primary">
                Start Free Trial
              </a>
            </div>

            <button
              className="md:hidden text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-card border-b border-border"
          >
            <div className="container py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a href="#pricing" className="btn-primary text-center">
                Start Free Trial
              </a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="section pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
        <div className="container relative">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center min-h-[500px]"
          >
            <motion.div variants={fadeInUp} className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
                <SparklesIcon /> AI-Powered SEO Writer
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 font-outfit text-foreground">
                Write SEO Content.{" "}
                <span className="gradient-text">Publish to WordPress.</span>{" "}
                Rank Higher.
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-xl">
                Stop spending hours writing blog posts. Our AI writes SEO-optimized content and auto-publishes directly to your WordPress site. Save 10+ hours per week while ranking on page 1.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#pricing" className="btn-primary">
                  Start Free Trial <ArrowRight size={20} />
                </a>
                <a href="#how-it-works" className="btn-secondary">
                  <Play size={20} /> See How It Works
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="relative order-1 lg:order-2 flex justify-center lg:justify-end"
            >
              <div className="relative rounded-2xl overflow-hidden border border-border bg-card p-4 glow-effect w-full max-w-md lg:max-w-none">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="space-y-3">
                  <div className="rounded-lg p-4 bg-card border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Topic</span>
                      <span className="text-sm text-accent">AI Generating...</span>
                    </div>
                    <p className="text-foreground text-sm">Best SEO practices for WordPress blogs in 2026</p>
                  </div>
                  <div className="rounded-lg p-4 bg-card border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      <span className="text-sm text-muted-foreground">SEO Score: 94/100</span>
                    </div>
                    <div className="h-2 bg-border rounded-full overflow-hidden">
                      <div className="h-full w-[94%] bg-gradient-to-r from-accent to-accent-secondary" />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <Check size={16} className="text-accent" />
                    <span>Meta title optimized</span>
                    <Check size={16} className="text-accent" />
                    <span>Meta description added</span>
                    <Check size={16} className="text-accent" />
                    <span>Internal links suggested</span>
                  </div>
                  <div className="rounded-lg p-3 text-center font-medium text-white bg-gradient-to-r from-accent to-accent-secondary">
                    ✓ Published to WordPress
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-accent/20 blur-3xl" />
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-accent-secondary/20 blur-3xl" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-12 border-y border-border bg-card/50">
        <div className="container">
          <p className="text-center text-muted-foreground mb-8">Trusted by content creators worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text font-outfit">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem → Solution Section */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div className="card p-8 border-red-500/20 bg-red-500/5">
              <h3 className="text-2xl font-bold mb-6 font-outfit text-red-400">
                The Problem
              </h3>
              <ul className="space-y-4">
                {[
                  "Writing SEO content manually takes 3-5 hours per post",
                  "Hiring writers costs $50-200 per article",
                  "Inconsistent posting kills your search rankings",
                  "No time to optimize existing content",
                  "Manual WordPress publishing is tedious"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-red-400 mt-1">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-8 border-accent/20 bg-accent/5">
              <h3 className="text-2xl font-bold mb-6 font-outfit text-accent">
                The Solution
              </h3>
              <ul className="space-y-4">
                {[
                  "AI generates SEO-optimized articles in minutes",
                  "A fraction of writer costs - $0.02 per 1000 words",
                  "Schedule unlimited posts for consistent publishing",
                  "One-click re-optimization of existing content",
                  "Direct WordPress auto-publish - zero manual work"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-accent mt-1">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Features */}
      <section id="features" className="section bg-card/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-outfit text-foreground">
              Everything You Need to <span className="gradient-text">Scale Content</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed specifically for WordPress site owners who want to dominate search rankings.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4 text-accent">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2 font-outfit text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-outfit text-foreground">
              From Topic to Published Post in <span className="gradient-text">3 Steps</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Set up in 60 seconds. Start publishing SEO content in minutes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-20 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-accent via-accent-secondary to-accent" />
            
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center mx-auto mb-6 relative z-10">
                  <span className="text-2xl font-bold text-white font-outfit">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3 font-outfit text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="section bg-card/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-outfit text-foreground">
              See wp-auto-blogger in Action
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful dashboard, intelligent editor, seamless WordPress integration.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-border bg-card max-w-4xl mx-auto"
          >
            <div className="flex border-b border-border">
              {["Dashboard", "AI Editor", "WordPress Publish"].map((tab, i) => (
                <button
                  key={i}
                  className={cn(
                    "flex-1 py-4 text-sm font-medium transition-colors",
                    i === 0 ? "bg-card text-accent border-b-2 border-accent" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="p-6 md:p-8">
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 rounded-lg bg-card border border-border">
                  <div className="flex items-center gap-4 mb-4 md:mb-0">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                      <Check size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">10 SEO Articles This Week</p>
                      <p className="text-sm text-muted-foreground">+340% vs last month</p>
                    </div>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-2xl font-bold text-accent">94%</p>
                    <p className="text-sm text-muted-foreground">Avg SEO Score</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { label: "Sites Connected", value: "5" },
                    { label: "Articles Published", value: "847" },
                    { label: "Time Saved", value: "1,240 hrs" }
                  ].map((stat, i) => (
                    <div key={i} className="p-4 rounded-lg bg-card border border-border text-center">
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-outfit text-foreground">
              Simple, Transparent <span className="gradient-text">Pricing</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Start free. Scale as you grow.
            </p>

            <div className="inline-flex items-center gap-4 p-1 bg-card rounded-full border border-border">
              <button
                onClick={() => setAnnualPricing(false)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all",
                  !annualPricing ? "bg-accent text-white" : "text-muted-foreground hover:text-foreground"
                )}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnualPricing(true)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                  annualPricing ? "bg-accent text-white" : "text-muted-foreground hover:text-foreground"
                )}
              >
                Annual
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/20">Save 20%</span>
              </button>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "card p-8 relative",
                  plan.popular && "border-accent glow-effect"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-accent to-accent-secondary rounded-full text-sm font-medium text-white">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2 font-outfit text-foreground">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">
                    ${annualPricing ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Check size={16} className="text-accent flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={plan.popular ? "btn-primary w-full py-3 rounded-xl font-semibold" : "btn-secondary w-full py-3 rounded-xl font-semibold"}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-card/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-outfit text-foreground">
              Loved by <span className="gradient-text">Content Creators</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real results from real users who&apos;ve transformed their content strategy.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} fill="currentColor" className="text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <span className="text-accent font-medium text-sm">
                    {testimonial.results}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-outfit text-foreground">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={cn(
                      "text-muted-foreground transition-transform flex-shrink-0",
                      openFaq === i && "rotate-180"
                    )}
                  />
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-accent-secondary/20" />
        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-outfit text-foreground">
              Ready to Scale Your Content?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join 5,000+ content creators who&apos;ve automated their SEO content with wp-auto-blogger. Start your free trial today.
            </p>
            <a href="#pricing" className="btn-primary text-lg px-8 py-4">
              Start Free Trial <ArrowRight size={24} />
            </a>
            <p className="mt-4 text-muted-foreground text-sm">
              No credit card required. 14-day free trial.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center">
                <span className="text-white font-bold text-sm">W</span>
              </div>
              <span className="font-outfit font-bold text-foreground">wp-auto-blogger</span>
            </div>
            <p className="text-muted-foreground text-sm">
              © 2026 wp-auto-blogger. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SparklesIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 2v6h-6"/>
      <path d="M3 12a9 9 0 0 1 15-6.7L21 8"/>
      <path d="M3 22v-6h6"/>
      <path d="M21 12a9 9 0 0 1-15 6.7L3 16"/>
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </svg>
  );
}

function BarChartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="20" x2="12" y2="10"/>
      <line x1="18" y1="20" x2="18" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="16"/>
    </svg>
  );
}