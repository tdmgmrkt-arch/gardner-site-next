"use client";

import {Breadcrumbs} from "@/components/Breadcrumbs"
import Link from "next/link";
import { SchedulerModal } from "./SchedulerModal";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Input } from "./ui/input";
import Image from "next/image";
import { Checkbox } from "./ui/checkbox";
import { SmsConsentText } from "./SmsConsentText";
import { Turnstile, isTurnstileUnavailable } from "./Turnstile";
import { Textarea } from "./ui/textarea";
import { useState, type FormEvent, type ChangeEvent } from "react"; 
import { Label } from "./ui/label";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Calendar,
  Send,
  Shield,
  Wrench,
  Home,
  Building,
  Users,
  Star,
  CheckCircle,
  ArrowRight,
  CreditCard,
  Percent,
  Tag,
  Gift
} from "lucide-react";

export function Contact() {
const [schedulerOpen, setSchedulerOpen] = useState(false);

  // --- Component State and Data ---
  const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    primary: "(951) 246-4337",
    secondary: "24/7 Emergency Line",
    action: "Call Now",
    href: "tel:9512464337"   // 📞 Click-to-call
  },
  {
    icon: Mail,
    title: "Email",
    primary: "office@gardnerplumbingco.com",
    secondary: "Response within 24 hours",
    action: "Send Email",
    href: "mailto:office@gardnerplumbingco.com"   // 📧 Opens email client
  },
  {
    icon: MapPin,
    title: "Service Area",
    primary: "Riverside County",
    secondary: "Temecula, Murrieta & Surrounding",
    action: "View Coverage",
    href: "/service-areas"   // 📍 Internal route or map link
  },
  {
    icon: Clock,
    title: "Office Hours",
    primary: "Mon-Fri: 8AM-4PM",
    secondary: "Emergency: 24/7",
    action: "Schedule Service",
    isScheduler: true    // 🕑 Online booking
  }
];

  const serviceAreas = [
    "Temecula", "Murrieta", "Perris", "Menifee", "Canyon Lake", 
    "Lake Elsinore", "Corona", "Moreno Valley", "Riverside", "Wildomar",
    "Winchester", "French Valley", "Sun City", "Hemet", "San Jacinto"
  ];
  
  const cityLinks: Record<string, string> = {
    "Temecula": "https://temeculaca.gov/",
    "Murrieta": "https://www.murrietaca.gov/",
    "Perris": "https://www.cityofperris.org/",
    "Menifee": "https://www.cityofmenifee.us/",
    "Canyon Lake": "https://www.canyonlakepoa.com/",
    "Lake Elsinore": "https://www.lake-elsinore.org/",
    "Corona": "https://www.coronaca.gov/",
    "Moreno Valley": "https://moval.gov/",
    "Riverside": "https://www.riversideca.gov/",
    "Wildomar": "https://wildomar.hdlgov.com/",
    "Winchester": "https://www.winchestermac.org/",
    "French Valley": "https://www.rivco.org/",
    "Sun City": "https://www.cityofmenifee.us/",
    "Hemet": "https://www.hemetca.gov/",
    "San Jacinto": "https://www.sanjacintoca.gov/"
  };

  const emergencyServices = [
    { icon: Wrench, service: "Burst Pipes", response: "30 min response", href: "/services/plumbing/burst-pipes" },
    { icon: Home, service: "Water Heater Failure", response: "Same day service", href: "/services/plumbing/no-hot-water" },
    { icon: Building, service: "Sewer Backup", response: "Emergency cleanup", href: "/services/plumbing/backups" },
    { icon: Phone, service: "Gas Line Issues", response: "Immediate response", href: "/services/plumbing/gas-lines" }
  ];

  // State for form data
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    postalCode: "",
    desiredService: "",
    consent: false,
  });

  // State for submission success message
  const [success, setSuccess] = useState("");

  /* Turnstile tokens are single-use: hand out a fresh one after any failure. */
  const [turnstileReset, setTurnstileReset] = useState(0);

  // --- Event Handlers ---

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    /* The widget writes its token into a hidden input inside this form. */
    const token = String(
      new FormData(e.currentTarget).get("cf-turnstile-response") ?? ""
    );

    try {
      /* Only an affirmative rejection blocks the lead; an unreachable or
         erroring check tags it instead, so a real customer is never lost. */
      let verification = "unavailable";

      /* The check is on screen but not finished: ask them to complete it. */
      if (!token && !isTurnstileUnavailable()) {
        setSuccess("❌ Please complete the security check above, then try again.");
        return;
      }

      /* No token here means the widget could not load (ad blocker, network).
         Skip verification and let the lead through tagged `unavailable`. */
      try {
        if (token) {
          const res = await fetch("/api/verify-turnstile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token }),
          });
          const data = await res.json();
          verification = data?.verification ?? "unavailable";
        }
      } catch (err) {
        console.error("Turnstile verification unreachable:", err);
      }

      if (verification === "rejected") {
        setSuccess("❌ Security check failed. Please try again.");
        setTurnstileReset((n) => n + 1);
        return;
      }

      const response = await fetch(
        "https://services.leadconnectorhq.com/hooks/kfDjJzsEadItLomlnfYH/webhook-trigger/bc3b8cb4-2ed4-49b5-85a9-99ba593b29ad",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            first_name: formData.firstName,
            last_name: formData.lastName,
            email: formData.email,
            phone: formData.phone,
            postal_code: formData.postalCode,
            desired_service: formData.desiredService,
            terms_and_conditions: formData.consent,
            verification,
          }),
        }
      );

      if (response.ok) {
        setSuccess("✅ Thanks! Your request has been submitted. We’ll contact you shortly.");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          postalCode: "",
          desiredService: "",
          consent: false,
        });
        setTurnstileReset((n) => n + 1);
      } else {
        setSuccess("❌ There was an error submitting the form. Please try again.");
        setTurnstileReset((n) => n + 1);
      }
    } catch (err) {
      console.error("⚡ Submission error:", err);
      setSuccess("⚡ Submission failed, please check your connection and try again.");
      setTurnstileReset((n) => n + 1);
    }
  };

  // --- JSX Render ---
  return (
    <div className="min-h-screen">
      {/* Combined Contact Hero & Information Section */}
      <section className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
  {/* Backgrounds */}
  <div className="absolute inset-0">
    <div
      className="absolute inset-0"
      style={{
        background: `
          radial-gradient(ellipse at center, #1f2937 0%, #111827 50%, #000000 100%),
          linear-gradient(135deg, #202020 0%, #374151 50%, #1f2937 100%)
        `
      }}
    />
    <div
      className="absolute inset-0 opacity-15"
      style={{
        backgroundImage: `
          radial-gradient(circle at 20% 80%, rgba(220, 38, 38, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(220, 38, 38, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)
        `
      }}
    />
  </div>

  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* ✅ Breadcrumbs */}
    <nav className="mb-6">
      <div className="flex items-center space-x-2 text-sm text-gray-400">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Contact Us" } // no href = current page
          ]}
        />
      </div>
    </nav>     
        {/* Two Column Layout - Hero Content and Hero Image + Contact Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          
          {/* Left Column - Hero Content */}
          <div className="text-left animate-fade-in">
            <div className="mb-6">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-red-600/20 to-red-500/20 rounded-full border border-red-500/30 backdrop-blur-sm">
                <Phone className="h-5 w-5 text-red-400" />
                <span className="text-red-400 font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[rgba(255,255,255,1)] mb-8 drop-shadow-lg leading-tight">
              Contact <span className="text-gradient bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">Gardner Plumbing Co.</span>
            </h1>
            
            {/* Hero Image */}
            <div className="relative group mb-8">
              <div className="relative overflow-hidden rounded-3xl shadow-luxury hover:shadow-2xl transition-all duration-500 max-w-lg">
              <Image
                src="/GardnerPlumbingCoCSrep.webp"
                alt="Professional Gardner Plumbing Co. technician ready to help with your plumbing needs"
                width={1000}
                height={750}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                style={{ aspectRatio: "4/3", objectPosition: "center center" }}
              />

                
                {/* Premium overlay effects */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 via-transparent to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* Floating badge */}
                <div className="absolute bottom-6 left-6 glassmorphism-dark rounded-2xl p-4 border border-white/20 shadow-luxury animate-fade-in bg-black/60 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-500 rounded-full flex items-center justify-center">
                      <Phone className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm">Ready to Help</div>
                      <div className="text-gray-300 text-xs">Call (951) 246-4337</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-xl text-gray-300 leading-relaxed mb-8 max-w-xl">
              Ready to solve your plumbing needs? Our expert team is here to help with professional service, transparent pricing, and 30+ years of experience serving <Link href="/about-us" className="text-red-400 hover:text-red-300 underline">Riverside County</Link>. We follow <a href="https://www.iapmo.org/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">IAPMO plumbing codes</a>.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="tel:9512464337" className="w-full sm:w-auto">
                <Button size="lg" className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-8 py-4 rounded-xl shadow-lg border border-red-400/20 group">
                  <span className="flex items-center justify-center gap-3">
                    <Phone className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                    Call (951) 246-4337
                  </span>
                </Button>
                </Link>
              <Link href="mailto:office@gardnerplumbingco.com" className="w-full sm:w-auto">
                <Button size="lg" className="w-full border-2 border-white/60 text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-xl shadow-lg transition-all duration-300 group bg-transparent">
                  <span className="flex items-center justify-center gap-3">
                    <Mail className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                    office@gardnerplumbingco.com
                  </span>
                </Button>
              </Link>
            </div>

            <p className="text-gray-300 mt-6 text-base">
              Prefer to book online?{" "}
              <Link href="/book-online" className="text-blue-400 hover:text-blue-300 underline font-semibold">
                Schedule your appointment here →
              </Link>
            </p>

          </div>

          {/* Right Column - Contact Information Cards */}
          <div className="space-y-8 animate-slide-up mt-16">

            {/* Contact Information Cards */}
            <div className="glassmorphism-dark rounded-3xl backdrop-blur-xl border border-white/10 shadow-luxury overflow-hidden hover-lift">
              {/* Premium Red Banner Header */}
              <div className="relative overflow-hidden px-6 sm:px-8 py-6 sm:py-8" style={{ 
                background: `linear-gradient(135deg, #8B0000 0%, #DC2626 50%, #B91C1C 100%)`,
                boxShadow: `
                  inset 0 2px 0 rgba(255, 255, 255, 0.2),
                  inset 0 -2px 0 rgba(0, 0, 0, 0.2),
                  0 8px 32px rgba(139, 0, 0, 0.4)
                `
              }}>
                <div 
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: `linear-gradient(135deg, 
                      transparent 0%, 
                      rgba(255, 255, 255, 0.1) 25%, 
                      rgba(255, 255, 255, 0.2) 50%, 
                      rgba(255, 255, 255, 0.1) 75%, 
                      transparent 100%
                    )`
                  }}
                />
                <div className="relative flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30 shadow-inner">
                    <Phone className="h-6 w-6 text-white drop-shadow-sm" />
                  </div>
                  <h2 className="text-2xl font-bold text-white drop-shadow-lg">Contact Information</h2>
                </div>
              </div>
              
              {/* Contact Cards */}
              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {contactInfo.map((info, index) => {
                    const IconComponent = info.icon;
                    return (
                      <Card key={index} className="group relative border-none overflow-hidden shadow-luxury hover-lift transition-all duration-500 animate-fade-in" style={{ 
                        backgroundColor: '#202020',
                        backgroundImage: 'linear-gradient(145deg, #202020 0%, #1a1a1a 100%)',
                        animationDelay: `${index * 150}ms`
                      }}>
                        {/* Gradient Border Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                        <div className="absolute inset-[1px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg"></div>
                        
                        <CardContent className="relative z-10 p-4 text-center">
                        <div className="relative mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-500 rounded-xl flex items-center justify-center mx-auto shadow-lg border border-red-400/20">
                            <IconComponent className="h-6 w-6 text-white drop-shadow-sm group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-500 rounded-xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-500"></div>
                        </div>

                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-red-100 transition-colors duration-300">{info.title}</h3>
                        <p className="text-base text-gray-300 font-semibold mb-1 group-hover:text-gray-200 transition-colors duration-300">{info.primary}</p>
                        <p className="text-xs text-gray-400 mb-3 group-hover:text-gray-300 transition-colors duration-300">{info.secondary}</p>

                        {/* Action */}
                        {info.isScheduler ? (
                          <SchedulerModal />
                        ) : (
                          <a href={info.href} target={info.href?.startsWith("http") ? "_blank" : "_self"} rel="noopener noreferrer">
                            <Button
                              size="sm"
                              className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white border-none shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg py-1 text-sm group/btn"
                            >
                              <span className="flex items-center justify-center gap-2">
                                {info.action}
                                <ArrowRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform duration-300" />
                              </span>
                            </Button>
                          </a>
                        )}
                        </CardContent>


                        </Card>
                    );
                  })}
                </div>
              </div>
            </div>
            
            {/* Trust Badges - Horizontal Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                  <CheckCircle className="h-5 w-5 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-white font-semibold text-sm group-hover:text-green-100 transition-colors duration-300">Licensed & Insured</h3>
                  <p className="text-gray-400 text-xs group-hover:text-gray-300 transition-colors duration-300">Certified professionals</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                  <Shield className="h-5 w-5 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-white font-semibold text-sm group-hover:text-blue-100 transition-colors duration-300">Guaranteed Work</h3>
                  <p className="text-gray-400 text-xs group-hover:text-gray-300 transition-colors duration-300">100% satisfaction</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                  <Star className="h-5 w-5 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-white font-semibold text-sm group-hover:text-purple-100 transition-colors duration-300">30+ Years Experience</h3>
                  <p className="text-gray-400 text-xs group-hover:text-gray-300 transition-colors duration-300">Trusted local experts</p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
              <span className="text-gray-400 text-sm font-medium">Follow Us</span>
              <div className="flex items-center gap-3">
                <a href="https://www.facebook.com/gardnerplumbingco" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 hover:bg-blue-600/20 rounded-lg flex items-center justify-center transition-all duration-300 group">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="https://www.instagram.com/gardnerplumbingco" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 hover:bg-pink-600/20 rounded-lg flex items-center justify-center transition-all duration-300 group">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-pink-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="https://www.youtube.com/@gardnerplumbingco" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 hover:bg-red-600/20 rounded-lg flex items-center justify-center transition-all duration-300 group">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
                <a href="https://www.yelp.com/biz/gardner-plumbing-murrieta" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 hover:bg-red-600/20 rounded-lg flex items-center justify-center transition-all duration-300 group">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-red-600 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M20.16 12.594l-4.995 1.433c-.96.276-1.74-.8-1.176-1.63l2.905-4.308a1.072 1.072 0 0 1 1.596-.206 9.194 9.194 0 0 1 2.364 3.252 1.073 1.073 0 0 1-.694 1.459zm-3.622 5.39l-3.546-3.51c-.703-.696-.18-1.893.79-1.806l5.006.44a1.073 1.073 0 0 1 .94 1.218 9.194 9.194 0 0 1-1.418 3.523 1.073 1.073 0 0 1-1.772.135zm-5.931-1.896l-.695-5.04c-.134-.973 1.053-1.546 1.79-.865l3.79 3.497c.736.68.173 1.846-.85 1.758l-2.9-.255a1.073 1.073 0 0 1-1.135-1.095zM8.91 8.412l2.905 4.308c.564.83-.216 1.906-1.176 1.63l-4.995-1.433a1.073 1.073 0 0 1-.694-1.459 9.194 9.194 0 0 1 2.364-3.252 1.072 1.072 0 0 1 1.596.206zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-.769 5.752l.001-4.68a1.073 1.073 0 0 1 1.073-1.072h.012a9.194 9.194 0 0 1 3.954.887 1.073 1.073 0 0 1 .365 1.676l-3.28 4.09c-.503.628-1.507.458-1.758-.324l-.367-1.146z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Contact Form & Offers Section */}
    <section className="py-16 sm:py-20 relative overflow-hidden">
      <div className="absolute inset-0">
          <div 
            className="absolute inset-0"
            style={{ 
              background: `
                radial-gradient(ellipse at center, #1f2937 0%, #111827 50%, #000000 100%),
                linear-gradient(135deg, #202020 0%, #374151 50%, #1f2937 100%)
              `
            }}
          />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          
          {/* Left Column - Contact Form & Special Offers */}
          <div className="space-y-8 animate-fade-in">
            {/* Contact Form */}
            <div
              className="relative overflow-hidden rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 w-full border border-white/20"
              style={{
                background: `linear-gradient(145deg, #202020 0%, #1a1a1a 100%)`,
                boxShadow: `
                  0 25px 50px rgba(0, 0, 0, 0.4),
                  0 10px 25px rgba(0, 0, 0, 0.2),
                  inset 0 1px 0 rgba(255, 255, 255, 0.1),
                  inset 0 -1px 0 rgba(0, 0, 0, 0.2),
                  0 0 0 1px rgba(220, 38, 38, 0.1)
                `,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/10 rounded-2xl sm:rounded-3xl" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-red-500/10 rounded-full blur-3xl" />

              <div className="text-center mb-4 sm:mb-6 relative z-10">
                 <div className="relative group mb-4">
                   <div className="relative overflow-hidden rounded-2xl shadow-lg">
                      <Image
                        src="/gpcsrep2.webp"
                        alt="Gardner Plumbing Co. customer service representative"
                        width={800}
                        height={600}
                        className="w-full h-auto object-cover"
                      />

                       <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                       <div className="absolute bottom-4 left-4 text-left">
                          <h3 className="text-xl font-bold text-white">Request Service</h3>
                       </div>
                   </div>
                 </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 relative z-10">
                {/* Name Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="group">
                    <Label htmlFor="firstName" className="text-gray-200 font-semibold mb-1.5 sm:mb-2 block text-xs sm:text-sm">
                      First Name*
                    </Label>
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange("firstName", e.target.value)}
                      className="border-2 border-gray-600 bg-gray-800/50 text-white placeholder:text-gray-400 rounded-lg focus:border-red-500 focus:ring-red-500/20"
                      required
                    />
                  </div>
                  <div className="group">
                    <Label htmlFor="lastName" className="text-gray-200 font-semibold mb-1.5 sm:mb-2 block text-xs sm:text-sm">
                      Last Name*
                    </Label>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange("lastName", e.target.value)}
                      className="border-2 border-gray-600 bg-gray-800/50 text-white placeholder:text-gray-400 rounded-lg focus:border-red-500 focus:ring-red-500/20"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="group">
                  <Label htmlFor="email" className="text-gray-200 font-semibold mb-1.5 sm:mb-2 block text-xs sm:text-sm">
                    Email*
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange("email", e.target.value)}
                    className="border-2 border-gray-600 bg-gray-800/50 text-white placeholder:text-gray-400 rounded-lg focus:border-red-500 focus:ring-red-500/20"
                    required
                  />
                </div>

                {/* Phone + ZIP */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="group">
                    <Label htmlFor="phone" className="text-gray-200 font-semibold mb-1.5 sm:mb-2 block text-xs sm:text-sm">
                      Phone*
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={formData.phone}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange("phone", e.target.value)}
                      className="border-2 border-gray-600 bg-gray-800/50 text-white placeholder:text-gray-400 rounded-lg focus:border-red-500 focus:ring-red-500/20"
                      required
                    />
                  </div>
                  <div className="group">
                    <Label htmlFor="postalCode" className="text-gray-200 font-semibold mb-1.5 sm:mb-2 block text-xs sm:text-sm">
                      ZIP Code*
                    </Label>
                    <Input
                      id="postalCode"
                      type="text"
                      placeholder="92555"
                      value={formData.postalCode}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange("postalCode", e.target.value)}
                      className="border-2 border-gray-600 bg-gray-800/50 text-white placeholder:text-gray-400 rounded-lg focus:border-red-500 focus:ring-red-500/20"
                      required
                    />
                  </div>
                </div>

                {/* Desired Service */}
                <div className="group relative">
                  <Label
                    htmlFor="desiredService"
                    className="text-gray-200 font-semibold mb-1.5 sm:mb-2 block text-xs sm:text-sm group-focus-within:text-red-400 transition-colors"
                  >
                    Desired Service*
                  </Label>
                  <select
                    id="desiredService"
                    value={formData.desiredService}
                    onChange={(e: ChangeEvent<HTMLSelectElement>) => handleInputChange("desiredService", e.target.value)}
                    className="appearance-none border-2 border-gray-600 bg-gray-800/70 text-white focus:border-red-500 focus:ring-red-500/20 focus:bg-gray-800 h-10 sm:h-11 text-xs sm:text-sm font-medium transition-all duration-300 rounded-lg shadow-sm hover:border-red-400 hover:bg-gray-800/90 backdrop-blur-sm w-full px-3 pr-8 cursor-pointer"
                    required
                  >
                    <option value="" disabled hidden> Select a service </option>
                    <option value="Drain Cleaning">Drain Cleaning</option>
                    <option value="Leak Detection">Leak Detection</option>
                    <option value="Water Heaters">Water Heaters</option>
                    <option value="Toilet Repair">Toilet Repair</option>
                    <option value="Piping & Repiping">Piping & Repiping</option>
                    <option value="Garbage Disposals">Garbage Disposals</option>
                    <option value="Commercial Plumbing">Commercial Plumbing</option>
                    <option value="Hydro Jetting">Hydro Jetting</option>
                    <option value="Sewer & Septic">Sewer & Septic</option>
                    <option value="Maintenance Plans">Maintenance Plans</option>
                    <option value="Emergency Service">Emergency Service</option>
                    <option value="Moen Flo Installation">Moen Flo Installation</option>
                    <option value="System Inspections">System Inspections</option>
                    <option value="Gas Lines">Gas Lines</option>
                    <option value="Water Filtration">Water Filtration</option>
                    <option value="Other">Other</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 top-7 right-3 flex items-center">
                    <svg className="h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* SMS Consent Disclosure */}
                <div className="flex items-start gap-2 sm:gap-3 pt-1 sm:pt-2">
                  <Checkbox
                    id="smsConsent"
                    checked={formData.consent}
                    onCheckedChange={(checked) => handleInputChange("consent", !!checked)}
                    className="mt-0.5 border-2 border-gray-500 data-[state=checked]:bg-red-600 data-[state=checked]:border-red-600 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded shadow-sm hover:border-red-400 transition-colors bg-gray-800/50 flex-shrink-0"
                    required
                  />
                  <Label htmlFor="smsConsent" className="text-[10px] sm:text-xs text-gray-300 leading-relaxed block!">
                    <span>
                      <SmsConsentText linkClassName="text-red-400 underline hover:text-red-300" />
                    </span>
                  </Label>
                </div>

                {/* Bot check */}
                <Turnstile action="lead" resetKey={turnstileReset} />

                {/* Submit */}
                <div className="pt-3 sm:pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={!formData.consent}
                    className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 hover:from-red-700 hover:via-red-600 hover:to-red-700 text-white px-6 sm:px-8 py-3 text-sm sm:text-base font-bold w-full rounded-xl border-2 border-red-400/20 hover-lift disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-2" />
                    SEND REQUEST
                  </Button>
                  {success && (
                    <p className="text-green-400 font-semibold mt-3 text-center text-sm">{success}</p>
                  )}
                </div>
              </form>
            </div>
            
            {/* Special Offers Card */}
            <div className="glassmorphism-dark rounded-3xl backdrop-blur-xl border border-white/10 shadow-luxury overflow-hidden hover-lift animate-slide-up">
              <div className="relative overflow-hidden px-6 sm:px-8 py-6 sm:py-8" style={{ background: `linear-gradient(135deg, #8B0000 0%, #DC2626 50%, #B91C1C 100%)`, boxShadow: `inset 0 2px 0 rgba(255, 255, 255, 0.2), inset 0 -2px 0 rgba(0, 0, 0, 0.2), 0 8px 32px rgba(139, 0, 0, 0.4)` }}>
                <div className="relative flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30 shadow-inner">
                    <Gift className="h-6 w-6 text-white drop-shadow-sm" />
                  </div>
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">Special Offers</h3>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="flex flex-col items-center text-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-500 rounded-xl flex items-center justify-center shadow-lg mb-3 group-hover:scale-110 transition-transform duration-300">
                      <CreditCard className="h-6 w-6 text-white drop-shadow-sm" />
                    </div>
                    <h4 className="text-white font-bold text-sm mb-1 group-hover:text-green-100 transition-colors duration-300">Financing Available</h4>
                    <p className="text-gray-400 text-xs group-hover:text-gray-300 transition-colors duration-300">Easy payment plans</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg mb-3 group-hover:scale-110 transition-transform duration-300">
                      <Percent className="h-6 w-6 text-white drop-shadow-sm" />
                    </div>
                    <h4 className="text-white font-bold text-sm mb-1 group-hover:text-blue-100 transition-colors duration-300">0% APR Plans</h4>
                    <p className="text-gray-400 text-xs group-hover:text-gray-300 transition-colors duration-300">Qualified customers</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-500 rounded-xl flex items-center justify-center shadow-lg mb-3 group-hover:scale-110 transition-transform duration-300">
                      <Tag className="h-6 w-6 text-white drop-shadow-sm" />
                    </div>
                    <h4 className="text-white font-bold text-sm mb-1 group-hover:text-purple-100 transition-colors duration-300">Exclusive Coupons</h4>
                    <p className="text-gray-400 text-xs group-hover:text-gray-300 transition-colors duration-300">Save on services</p>
                  </div>
                </div>
                <a href = "/financing">
                <Button className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white px-8 py-4 transition-all duration-300 rounded-xl shadow-lg border border-green-400/20 group">
                  <span className="flex items-center justify-center gap-3">
                    <Gift className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                    View Current Specials
                  </span>
                </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Stacked Cards */}
          <div className="space-y-8 animate-slide-up">
            {/* Service Areas Card */}
            <div className="glassmorphism-dark rounded-3xl backdrop-blur-xl border border-white/10 shadow-luxury overflow-hidden hover-lift">
              <div className="relative overflow-hidden px-6 sm:px-8 py-6 sm:py-8" style={{ background: `linear-gradient(135deg, #8B0000 0%, #DC2626 50%, #B91C1C 100%)`, boxShadow: `inset 0 2px 0 rgba(255, 255, 255, 0.2), inset 0 -2px 0 rgba(0, 0, 0, 0.2), 0 8px 32px rgba(139, 0, 0, 0.4)` }}>
                <div className="relative flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30 shadow-inner">
                    <MapPin className="h-6 w-6 text-white drop-shadow-sm" />
                  </div>
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">Service Areas</h3>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-gray-300 mb-6 leading-relaxed text-center">
                  Proudly serving Riverside County and surrounding communities.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {serviceAreas.map((area) => (
                    <a key={area} href={cityLinks[area]} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-2 hover:bg-white/5 rounded-lg transition-all duration-300 group">
                      <CheckCircle className="h-4 w-4 text-green-400 group-hover:text-green-300 transition-colors duration-300" />
                      <span className="text-gray-300 text-sm group-hover:text-gray-200 transition-colors duration-300">{area}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* 24/7 Emergency Card */}
            <div className="glassmorphism-dark rounded-3xl backdrop-blur-xl border border-white/10 shadow-luxury overflow-hidden hover-lift">
              <div className="relative overflow-hidden px-6 sm:px-8 py-6 sm:py-8" style={{ background: `linear-gradient(135deg, #8B0000 0%, #DC2626 50%, #B91C1C 100%)`, boxShadow: `inset 0 2px 0 rgba(255, 255, 255, 0.2), inset 0 -2px 0 rgba(0, 0, 0, 0.2), 0 8px 32px rgba(139, 0, 0, 0.4)` }}>
                <div className="relative flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30 shadow-inner">
                    <Shield className="h-6 w-6 text-white drop-shadow-sm" />
                  </div>
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">24/7 Emergency</h3>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <Image
                  src="/gplumbingtruckguy.webp"
                  alt="Gardner Plumbing Co. service van"
                  width={1000}
                  height={700}
                  className="w-full h-auto object-cover rounded-2xl mb-6"
                />

                <p className="text-gray-300 mb-6 leading-relaxed text-center">
                  Plumbing emergencies don't wait. Our certified technicians are available 24/7 for urgent issues.
                </p>
                <div className="space-y-4">
                  {emergencyServices.map((service) => {
                    const IconComponent = service.icon;
                    return (
                      <Link key={service.service} href={service.href} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group">
                        <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-500 rounded-xl flex items-center justify-center shadow-lg border border-red-400/20">
                          <IconComponent className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white font-semibold group-hover:text-red-100 transition-colors duration-300">{service.service}</h4>
                          <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">{service.response}</p>
                        </div>
                        <ArrowRight className="h-5 w-5 text-red-400 group-hover:translate-x-1 group-hover:text-red-300 transition-all duration-300" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}