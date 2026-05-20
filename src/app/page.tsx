"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Layout, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Invonext"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Automate Your Business Scale Your Growth"
      description="Website design, development, and intelligent automation for Instagram, Facebook, and WhatsApp. Let Invonext handle your digital presence while you focus on what matters."
      buttons={[
        {
          text: "Start Your Automation Journey",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-woman-working-digital-monitors_23-2148910247.jpg?_wi=1"
      imageAlt="Digital automation agency workflow"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/futuristic-data-interface_23-2152011741.jpg",
          alt: "Futuristic data interface",
        },
        {
          src: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150165975.jpg",
          alt: "Representation of user experience and interface design",
        },
        {
          src: "http://img.b2bpic.net/free-photo/empty-medical-cabinet-private-clinic-with-laptop-diagnostics_482257-122738.jpg",
          alt: "Empty medical cabinet in private clinic with a laptop and diagnostics",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241207.jpg",
          alt: "Modern and equipped computer lab",
        },
        {
          src: "http://img.b2bpic.net/free-photo/computer-dark-room-with-graphs-screen_169016-54998.jpg",
          alt: "Computer in a dark room with graphs on the screen",
        },
      ]}
      avatarText="Trusted by 100+ businesses"
      marqueeItems={[
        {
          type: "text",
          text: "WhatsApp Marketing",
        },
        {
          type: "text",
          text: "CRM Integration",
        },
        {
          type: "text",
          text: "Web Development",
        },
        {
          type: "text",
          text: "Automated Workflows",
        },
        {
          type: "text",
          text: "Performance Tuning",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Streamlining Digital Success"
      description="We blend creative design with technical automation to turn your digital presence into a high-performing engine. Efficiency isn't an option, it's our promise."
      metrics={[
        {
          value: "24/7",
          title: "Customer Reach",
        },
        {
          value: "50%",
          title: "Time Saved",
        },
        {
          value: "3x",
          title: "Growth Rate",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/teleworker-home-office-gathering-information-from-internet-seminar_482257-119301.jpg?_wi=1"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Smart Automation",
          description: "Seamless integration for IG, FB, and WhatsApp communication.",
          icon: Zap,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/futuristic-ai-dashboard-display_23-2151977856.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-biorobots-concept_23-2149524379.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-working-digital-monitors_23-2148910247.jpg?_wi=2",
          imageAlt: "social media automation concept",
        },
        {
          title: "Modern Web Design",
          description: "Custom websites that convert visitors into loyal customers.",
          icon: Layout,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/clock-time-reminder-alarm-countdown-graphic_53876-128050.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-business-colleagues-using-computer-while-working-together-office_637285-2676.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/teleworker-home-office-gathering-information-from-internet-seminar_482257-119301.jpg?_wi=2",
          imageAlt: "social media automation concept",
        },
        {
          title: "Operational Scaling",
          description: "End-to-end automation to keep your business running effortlessly.",
          icon: TrendingUp,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/general-director-reviewing-data-analytics-with-team-successful-development_482257-107920.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/anthropomorphic-robot-that-performs-regular-human-job_23-2151061701.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/happy-man-sitting-cafe-table-using-tablet_1262-969.jpg?_wi=1",
          imageAlt: "social media automation concept",
        },
      ]}
      title="Agency Core Services"
      description="Designed for SMBs and ecommerce brands to simplify operations and accelerate sales."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "95%",
          title: "Client Satisfaction",
          items: [
            "High-quality output",
            "Fast turnaround",
            "Expert support",
          ],
        },
        {
          id: "m2",
          value: "2.4k",
          title: "Automated Chats",
          items: [
            "WhatsApp integration",
            "Instagram bot flow",
            "Messenger automation",
          ],
        },
        {
          id: "m3",
          value: "40+",
          title: "Sites Launched",
          items: [
            "Custom design",
            "Responsive mobile",
            "SEO optimization",
          ],
        },
      ]}
      title="Performance Driven Results"
      description="Tangible impact for growing businesses."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "TechCorp",
        "InnovateLab",
        "GrowthCo",
        "StartupXYZ",
        "DigitalReach",
      ]}
      title="Trusted By Industry Leaders"
      description="Partnering with forward-thinking brands."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "CEO",
          testimonial: "Invonext transformed our manual processes into a fully automated system.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-man-sitting-cafe-table-using-tablet_1262-969.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "CTO",
          testimonial: "The website design and messaging automation were top tier.",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-woman-standing-with-coffee-busy-street-smiling-camera_1258-123421.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "Marketing Director",
          testimonial: "Our customer engagement has doubled since working with their team.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-young-woman-smiling_23-2148452672.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Founder",
          testimonial: "Highly recommended for any ecommerce brand scaling their presence.",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-man-with-diagram_23-2147669294.jpg",
        },
        {
          id: "5",
          name: "Jessica Lee",
          role: "Manager",
          testimonial: "Effortless automation that truly saved us dozens of hours weekly.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-wearing-apron_23-2149007469.jpg",
        },
      ]}
      title="Success Stories"
      description="What our clients say about us."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do you only work with ecommerce?",
          content: "We support various SMBs looking for automation and design services.",
        },
        {
          id: "q2",
          title: "How long does setup take?",
          content: "Websites take 2-4 weeks, while automation setup depends on complexity.",
        },
        {
          id: "q3",
          title: "Can you integrate with WhatsApp?",
          content: "Yes, we specialize in high-impact WhatsApp automation for customer service.",
        },
      ]}
      title="Common Questions"
      description="Answers to your concerns regarding digital agency services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Ready to Start?"
      title="Join Our Automation Journey"
      description="Get in touch and let's build your digital presence together."
      buttonText="Start Scaling Now"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Invonext"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Contact Us",
        href: "#contact",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
