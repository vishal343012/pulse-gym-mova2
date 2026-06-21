'use client';

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageSquare, 
  Dumbbell, 
  TrendingDown, 
  Shield, 
  Users, 
  Heart, 
  Activity, 
  Zap, 
  Apple, 
  Sparkles, 
  ClipboardCheck, 
  Star, 
  ArrowRight, 
  MapPin, 
  UserCheck, 
  Clock, 
  Gift, 
  Scale, 
  Crown, 
  Quote, 
  Send, 
  Navigation, 
  ExternalLink, 
  PhoneCall, 
  CheckCircle,
  XCircle,
  MessageCircle,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function GymHomePage() {
  // Mobile menu state
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Gallery category state filter
  const [galleryFilter, setGalleryFilter] = useState('all');

  // Stats counting states
  const [reviewsCount, setReviewsCount] = useState(0);
  const [trainersCount, setTrainersCount] = useState(0);
  const [programsCount, setProgramsCount] = useState(0);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: '',
    msg: ''
  });

  const gymWhatsAppNumber = "919302972999";

  // Manage header size on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set up stats counter animations on load
  useEffect(() => {
    const startCounters = () => {
      // Animate Reviews to 121
      let currentRev = 0;
      const intervalRev = setInterval(() => {
        currentRev += 4;
        if (currentRev >= 121) {
          setReviewsCount(121);
          clearInterval(intervalRev);
        } else {
          setReviewsCount(currentRev);
        }
      }, 30);

      // Animate Trainers to 3
      let currentTrainKey = 0;
      const intervalTrain = setInterval(() => {
        currentTrainKey += 1;
        if (currentTrainKey >= 3) {
          setTrainersCount(3);
          clearInterval(intervalTrain);
        } else {
          setTrainersCount(currentTrainKey);
        }
      }, 200);

      // Animate Programs to 10
      let currentProg = 0;
      const intervalProg = setInterval(() => {
        currentProg += 1;
        if (currentProg >= 10) {
          setProgramsCount(10);
          clearInterval(intervalProg);
        } else {
          setProgramsCount(currentProg);
        }
      }, 100);
    };

    // Delayed trigger for premium loading feel
    const timeout = setTimeout(startCounters, 500);
    return () => {
      clearTimeout(timeout);
    };
  }, []);

  // Handles active section detection via scroll position
  useEffect(() => {
    const handleScrollActive = () => {
      const scrollPosition = window.scrollY + 120;
      const sections = ['home', 'about', 'services', 'trainers', 'membership', 'renewal', 'offers', 'gallery', 'contact'];
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScrollActive);
    return () => window.removeEventListener('scroll', handleScrollActive);
  }, []);

  // Form handle changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Form submit handler - pre-populates WhatsApp template
  const handleFormSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.goal) {
      alert("Please fill in Name, Phone, and Fitness Goal.");
      return;
    }

    let msg = `*Pulse Gym Mowa - Website Enquiry*\n\n`;
    msg += `*Name:* ${formData.name}\n`;
    msg += `*Contact Number:* ${formData.phone}\n`;
    msg += `*Selected Target/Goal:* ${formData.goal}\n`;
    if (formData.msg) {
      msg += `*Guideline / Questions:* ${formData.msg}\n`;
    }
    msg += `\n_Please share active timings, enrollment procedures, and rates._`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${gymWhatsAppNumber}?text=${encoded}`, '_blank');
  };

  // Pre-populates package pricing inquiries on WhatsApp
  const handlePlanEnquiry = (planName: string) => {
    const textMsg = `Hi, I am interested in joining Pulse Gym Mowa on the ${planName} plan. Please share the membership duration options and pricing details.`;
    const encoded = encodeURIComponent(textMsg);
    window.open(`https://wa.me/${gymWhatsAppNumber}?text=${encoded}`, '_blank');
  };

  // Pre-populates offer inquiries on WhatsApp
  const handleOfferEnquiry = (offerName: string) => {
    const textMsg = `Hi! I saw the active promotional offer "${offerName}" on your Pulse Gym Mowa website. Can you please share details on how I can claim this?`;
    const encoded = encodeURIComponent(textMsg);
    window.open(`https://wa.me/${gymWhatsAppNumber}?text=${encoded}`, '_blank');
  };

  // Services datasets
  const services = [
    { id: 'strength', title: "Strength Training", icon: Dumbbell, num: '01', desc: "Heavier lifts, custom dumbbells, barbells, and racks optimized to construct strong lean muscle tissue." },
    { id: 'weightloss', title: "Weight Loss Programs", icon: TrendingDown, num: '02', desc: "Rigorous and safe high-intensity caloric burners optimized to drop fat layers efficiently." },
    { id: 'muscle', title: "Muscle Building", icon: Shield, num: '03', desc: "Proper progressive overload plans directed toward hypertrophy and safe physical framing." },
    { id: 'personal', title: "Personal Training", icon: Users, num: '04', desc: "1-on-1 focus targets overseen by Raipur’s most patient fitness lifestyle coaches." },
    { id: 'cardio', title: "Cardio Training", icon: Heart, num: '05', desc: "Excellent stationary treadmills, cycles, and stairclimbers built to strengthen your cardiovascular core." },
    { id: 'functional', title: "Functional Training", icon: Activity, num: '06', desc: "Improve dynamic agility, everyday joints flexibility, and posture through natural motion weights." },
    { id: 'transformation', title: "Body Transformation", icon: Zap, num: '07', desc: "Complete physical and lifestyle adaptation programs with highly measurable week-on-week output checkpoints." },
    { id: 'nutrition', title: "Nutrition Guidance", icon: Apple, num: '08', desc: "Simple real-world nutrition plans, avoiding fad diets, structured precisely around standard local diets." },
    { id: 'group', title: "Group Workout Sessions", icon: Sparkles, num: '09', desc: "High energy team workouts for shared motivation, focusing on functional HIIT setups." },
    { id: 'assessment', title: "Fitness Assessment", icon: ClipboardCheck, num: '10', desc: "Advanced metrics checks measuring body mass percentages, metabolic curves, and strength thresholds." }
  ];

  // Trainers datasets
  const trainers = [
    { name: "Rahul Verma", role: "Strength & Conditioning Coach", tag: "Postural Expert", img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=400", msg: "Hi Rahul Verma, I'm interested in strength coaching." },
    { name: "Amit Sahu", role: "Weight Loss & Transformation Expert", tag: "Transformation guru", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400", msg: "Hi Amit Sahu, I'm interested in weight loss programs." },
    { name: "Nitesh Sharma", role: "Personal Fitness Trainer", tag: "Agility Specialist", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400", msg: "Hi Nitesh Sharma, I'm interested in 1-on-1 personal training." }
  ];

  // Pricing datasets
  const pricingPlans = [
    {
      name: "Monthly Membership",
      badge: "Flexible",
      features: [
        { text: "Full Gym Floor Access", included: true },
        { text: "Cardio Zone Equipment", included: true },
        { text: "Locker & Shower Facilities", included: true },
        { text: "Personal Trainer Support", included: false },
        { text: "Nutrition Consultation", included: false }
      ]
    },
    {
      name: "Quarterly Membership",
      badge: "Most Popular",
      popular: true,
      features: [
        { text: "Full Floor & Cardio Access", included: true },
        { text: "Basic Trainer Support Floor Guidance", included: true },
        { text: "Dedicated Fitness Assessment", included: true },
        { text: "Shared Locker Room Access", included: true },
        { text: "Fully Custom Diet Worksheets", included: false }
      ]
    },
    {
      name: "Annual Membership",
      badge: "Best Value",
      premium: true,
      features: [
        { text: "Full Access to Gym + Cardio Zone", included: true },
        { text: "Personalized Workout Blueprint", included: true },
        { text: "Priority Support & Performance Checks", included: true },
        { text: "Free Nutritionist Intake Setup", included: true },
        { text: "Complimentary Locker Setup", included: true }
      ]
    }
  ];

  // Offers dataset
  const activeOffers = [
    { name: "New Member Special Offer", tag: "Top Seller", color: "bg-red-600", desc: "Get extra days complimentary plus zero registration fees on joining Raipur's elite circle.", icon: Gift },
    { name: "Free Fitness Assessment", tag: "Free", color: "bg-amber-500", desc: "Retrieve a full 14-metric body assessment outlining fat points, muscle stats, and metabolic rate values.", icon: Scale },
    { name: "Personal Training Discount", tag: "15% OFF", color: "bg-red-600", desc: "Book 12 dynamic personal trainer units at active seasonal values with Rahul Verma or Amit Sahu.", icon: Sparkles },
    { name: "Annual Membership Benefits", tag: "Elite", color: "bg-amber-600", desc: "Substantial savings, nutritional charts, and freeze options so your plan follows your travel timeline.", icon: Crown }
  ];

  // Gallery dataset
  const galleryPhotos = [
    { category: 'equipment', title: 'Gym Equipment', phrase: 'Raw Strength Zone', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=600' },
    { category: 'cardio', title: 'Cardio Area', phrase: 'Aerobic Stations', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600' },
    { category: 'workout', title: 'Workout Sessions', phrase: 'HIIT & Group Classes', img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600' },
    { category: 'strength', title: 'Strength Training', phrase: 'Olympic Platforms', img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=600' },
    { category: 'transform', title: 'Transformation', phrase: 'Real Member Output', img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=600' },
    { category: 'equipment', title: 'Premium Plates', phrase: 'Imported Cast Rigs', img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600' }
  ];

  // Filter gallery items
  const filteredGallery = galleryFilter === 'all' 
    ? galleryPhotos 
    : galleryPhotos.filter(photo => photo.category === galleryFilter);  return (
    <div 
      className="bg-[#0a0a0a] text-white min-h-screen font-sans selection:bg-[#ff0033] selection:text-white relative overflow-hidden" 
      id="main-app"
      style={{ background: 'radial-gradient(circle at 70% 30%, #1a1a1a 0%, #0a0a0a 100%)' }}
    >
      
      {/* Navigation Header */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'h-[70px] bg-black/90 border-b border-[#ff0033]/30 shadow-2xl' : 'h-[80px] bg-black/40 border-b border-white/5'} backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <div className="w-8 h-8 bg-[#ff0033] rounded flex items-center justify-center font-black text-white italic shadow-[0_0_15px_rgba(255,0,51,0.5)]">P</div>
            <span className="text-xl font-black uppercase tracking-tighter italic text-white">
              PULSE GYM <span className="text-[#ff0033]">MOWA</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {['home', 'about', 'services', 'trainers', 'membership', 'renewal', 'offers', 'gallery', 'contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item}`}
                className={`text-[11px] uppercase tracking-widest font-bold font-sans px-4 py-2 transition-all duration-200 relative group ${activeSection === item ? 'text-[#ff0033]' : 'text-neutral-400 hover:text-white'}`}
              >
                {item}
                <span className={`absolute bottom-0 left-4 right-4 h-0.5 bg-[#ff0033] transition-transform duration-300 origin-center ${activeSection === item ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </a>
            ))}
          </nav>

          {/* Action Section */}
          <div className="flex items-center gap-4">
            <a href="tel:09302972999" className="hidden sm:flex items-center gap-2 bg-[#151515] border border-white/10 px-4 py-2.5 rounded text-xs font-bold font-sans hover:bg-neutral-800 transition-colors">
              <Phone className="w-4 h-4 text-[#ff0033] animate-pulse" />
              <span>093029 72999</span>
            </a>
            
            {/* Hamburger Button */}
            <button 
              className="lg:hidden p-2 text-white hover:text-[#ff0033] transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-[80px] left-0 w-full h-[calc(100vh-80px)] bg-[#0a0a0a]/98 border-t border-white/5 z-40 lg:hidden flex flex-col items-center justify-center space-y-6"
          >
            {['home', 'about', 'services', 'trainers', 'membership', 'renewal', 'offers', 'gallery', 'contact'].map((item) => (
              <a 
                key={item}
                href={`#${item}`}
                onClick={() => setMenuOpen(false)}
                className={`text-lg uppercase tracking-widest font-extrabold font-sans py-2 text-center w-full transition-all duration-200 hover:text-[#ff0033] ${activeSection === item ? 'text-[#ff0033] scale-105' : 'text-neutral-300'}`}
              >
                {item}
              </a>
            ))}
            <a href="tel:09302972999" className="flex items-center gap-2 bg-[#ff0033] px-6 py-3 rounded-full text-sm font-extrabold font-sans shadow-lg shadow-[#ff0033]/30 hover:bg-[#ff0033]/90 transition-colors">
              <Phone className="w-4 h-4" />
              <span>Call: 093029 72999</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 px-6 bg-[linear-gradient(rgba(0,0,0,0.85),rgba(0,0,0,0.92)),url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1600')] bg-cover bg-center bg-fixed">
        <div className="absolute inset-0 bg-radial-gradient-left pointer-events-none opacity-40"></div>
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 text-[180px] font-black opacity-[0.02] select-none leading-none rotate-90 pointer-events-none text-white z-0">PULSE</div>
        <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-1 gap-12 text-left">
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-6 text-[#ff6600] font-bold tracking-[4px] text-xs uppercase">
              <span className="w-8 h-[1px] bg-[#ff6600]"></span>
              Evolution of Fitness
            </div>

            <h1 className="text-6xl md:text-8xl font-black italic uppercase leading-[0.9] tracking-tighter mb-8 text-white">
              PUSH <span className="text-[#ff0033] block">HARDER.</span> 
              GET <span className="text-white/20 outline-text">STRONGER.</span>
            </h1>

            <p className="text-sm md:text-base text-gray-400 max-w-xl mb-10 leading-relaxed font-light">
              Join Pulse Gym Mowa and transform your journey with expert trainers and elite equipment in Raipur.
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <a href="#membership" className="inline-flex items-center justify-center gap-2 bg-[#ff0033] text-white font-black uppercase tracking-widest text-[11px] px-8 py-4.5 rounded shadow-xl shadow-[#ff0033]/30 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] transition-all">
                <span>Join Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a href="tel:09302972999" className="inline-flex items-center justify-center gap-2 bg-white text-black font-bold uppercase tracking-widest text-[11px] px-8 py-4.5 rounded hover:scale-[1.02] active:scale-[0.98] transition-all">
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>

              <a 
                href={`https://wa.me/${gymWhatsAppNumber}?text=${encodeURIComponent("Hi, I am interested in joining Pulse Gym Mowa. Please share membership details.")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold uppercase tracking-widest text-[11px] px-8 py-4.5 rounded shadow-[0_4px_15px_rgba(37,211,102,0.3)] hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp</span>
              </a>

              <a 
                href="https://maps.google.com/?q=Pulse+Gym+Mowa+Raipur" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white/20 text-white font-bold uppercase tracking-widest text-[11px] px-8 py-4.5 rounded hover:bg-white hover:text-black hover:border-transparent transition-all"
              >
                <MapPin className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl">
              <div className="bg-white/5 p-5 border-l-2 border-[#ff0033] rounded-sm group hover:bg-white/10 transition-all duration-300">
                <div className="text-3xl font-black text-white">{reviewsCount}+</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1 font-bold">Google Reviews</div>
              </div>

              <div className="bg-white/5 p-5 border-l-2 border-[#ff6600] rounded-sm group hover:bg-white/10 transition-all duration-300">
                <div className="text-3xl font-black text-white">4.1 ★</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1 font-bold">Star Rating</div>
              </div>

              <div className="bg-white/5 p-5 border-l-2 border-[#ff0033] rounded-sm group hover:bg-white/10 transition-all duration-300">
                <div className="text-3xl font-black text-white">Modern</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1 font-bold">Elite Equipment</div>
              </div>

              <div className="bg-white/5 p-5 border-l-2 border-[#ff6600] rounded-sm group hover:bg-white/10 transition-all duration-300">
                <div className="text-3xl font-black text-white">{programsCount}+</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1 font-bold">Fitness Programs</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative overflow-hidden px-6">
        <div className="absolute top-1/4 right-[-10%] w-[500px] h-[500px] bg-[#ff0033]/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-6 relative">
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800" 
              alt="Gym Equipment Core" 
              className="rounded-2xl w-full min-h-[380px] max-h-[550px] object-cover border border-white/5 shadow-2xl"
            />
            <div className="absolute -inset-4 border-2 border-[#ff0033]/15 rounded-3xl pointer-events-none -z-10 animate-pulse"></div>
            
            <div className="absolute bottom-6 right-[-10px] bg-[#151515] border-l-2 border-[#ff6600] px-6 py-4 rounded-xl shadow-2xl">
              <span className="text-2xl font-black text-white font-mono tracking-tight">4.1★</span>
              <p className="text-[10px] font-black text-gray-500 tracking-widest uppercase mt-0.5">Top Rated Raipur</p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 mb-4 text-[#ff6600] font-bold tracking-[4px] text-xs uppercase">
              <span className="w-8 h-[1px] bg-[#ff6600]"></span>
              Since Day One
            </div>
            <h2 className="text-4xl md:text-5xl font-black italic uppercase leading-[0.9] tracking-tighter mb-6 text-white text-left">
              WHO <span className="text-white/20 outline-text">WE ARE</span>
            </h2>

            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-10 font-normal">
              Pulse Gym Mowa is one of the trusted fitness centers in Raipur, helping members achieve their fitness goals through structured workout plans, modern gym equipment, strength training, cardio sessions, and expert guidance.
            </p>

            <div className="space-y-6">
              {[
                { icon: Dumbbell, title: "Structured Workout Plans", desc: "Designed step-by-step workouts to maximize core hypertrophy and athletic conditioning safely.", colorClass: "border-[#ff0033]" },
                { icon: UserCheck, title: "Expert Certified guidance", desc: "Learn directly from local transformation pros who respect your body limits and goals.", colorClass: "border-[#ff6600]" },
                { icon: Clock, title: "Flexible timewise splits", desc: "Early morning and late evening slots to seamlessly fit busy lifestyles in Mowa.", colorClass: "border-[#ff0033]" }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start bg-[#151515] p-5 rounded-2xl border border-white/5 hover:border-white/10 transition-all">
                  <div className={`bg-white/5 border-l-2 ${item.colorClass} p-3 text-white shrink-0`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-black uppercase italic text-white mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#0a0a0a] px-6 border-y border-white/5 relative">
        <div className="absolute -left-20 top-10 w-96 h-96 bg-[#ff0033]/5 blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-[#ff0033]">Special Services</span>
            <h2 className="text-4xl md:text-5xl font-black italic uppercase mt-3 mb-4 tracking-tighter">Our Premium <span className="text-white/20 outline-text">Services</span></h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">Tailor-made fitness categories made to sculpt, strengthen, and support your healthy growth.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div 
                key={svc.id} 
                className="bg-[#151515] border border-white/5 rounded-2xl p-8 relative overflow-hidden hover:-translate-y-2 hover:border-[#ff0033]/30 hover:shadow-2xl hover:shadow-[#ff0033]/5 transition-all duration-300 group"
              >
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#ff0033]/5 blur-2xl group-hover:bg-[#ff0033]/15 transition-all"></div>
                <div className="bg-[#ff0033]/10 border border-[#ff0033]/20 text-[#ff0033] p-3.5 rounded-xl w-12 h-12 flex items-center justify-center mb-6 group-hover:bg-[#ff0033] group-hover:text-white transition-colors duration-200 shadow-sm">
                  <svc.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-black uppercase italic text-white mb-3 tracking-wide">{svc.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{svc.desc}</p>
                <span className="absolute top-4 right-6 text-4xl font-black text-white/[0.02] group-hover:text-[#ff0033]/10 transition-colors">{svc.num}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-24 px-6 relative">
        <div className="absolute -right-20 top-20 w-96 h-96 bg-[#ff6600]/5 blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-[#ff6600]">Expert Trainers</span>
            <h2 className="text-4xl md:text-5xl font-black italic uppercase mt-3 mb-4 tracking-tighter">Our Professional <span className="text-white/20 outline-text">Trainers</span></h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">Certified coaches eager to refine your lifting posture, correct details, and motivate consistency.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => {
              const initials = trainer.name
                .split(' ')
                .map(n => n[0])
                .join('');
              return (
                <div key={index} className="bg-[#151515] border border-white/5 rounded-2xl p-8 flex flex-col items-center text-center hover:-translate-y-1 hover:border-[#ff6600]/30 hover:shadow-2xl hover:shadow-[#ff6600]/5 transition-all duration-300 group relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#ff6600]/5 blur-2xl group-hover:bg-[#ff6600]/10 transition-all"></div>
                  
                  {/* Initials Avatar */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ff0033] to-[#ff6600] flex items-center justify-center font-black text-xl text-white shadow-lg shadow-[#ff0033]/20 mb-6">
                    {initials}
                  </div>

                  <h3 className="text-lg font-black uppercase italic text-white tracking-tight mb-1">{trainer.name}</h3>
                  <p className="text-[#ff6600] text-xs font-bold uppercase tracking-widest mb-3">{trainer.role}</p>
                  
                  <div className="mb-6">
                    <span className="inline-block text-[9px] uppercase font-black tracking-widest text-gray-500 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded">{trainer.tag}</span>
                  </div>

                  <a 
                    href={`https://wa.me/${gymWhatsAppNumber}?text=${encodeURIComponent(trainer.msg)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#25D366]/90 text-white font-black uppercase tracking-widest text-[9px] py-3.5 rounded-xl transition-all shadow-md shadow-[#25D366]/10"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Enquire with Trainer</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Membership Plans Section */}
      <section id="membership" className="py-24 bg-[#0a0a0a] border-y border-white/5 px-6 relative">
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-[#ff0033]/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-[#ff0033]">Invest In Yourself</span>
            <h2 className="text-4xl md:text-5xl font-black italic uppercase mt-3 mb-4 tracking-tighter">Flexible <span className="text-white/20 outline-text">Membership</span> PLANS</h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">Zero hidden charges. Excellent amenities. Contact us directly for active rates and seasonal bundles.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {pricingPlans.map((plan, idx) => (
              <div 
                key={idx} 
                className={`bg-[#151515] border rounded-2xl p-8 flex flex-col transition-all duration-300 relative overflow-hidden ${plan.popular ? 'border-[#ff6600] shadow-2xl shadow-[#ff6600]/10 lg:scale-105' : 'border-white/5 hover:border-white/10'}`}
              >
                {plan.popular && (
                  <div className="absolute -right-8 top-4 rotate-45 bg-[#ff6600] text-black text-[9px] font-black uppercase tracking-widest px-8 py-1">
                    POPULAR
                  </div>
                )}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className={`inline-block text-[9px] uppercase font-black tracking-widest px-2.5 py-1.5 rounded ${plan.popular ? 'bg-[#ff6600] text-black' : plan.premium ? 'bg-[#ff0033] text-white' : 'bg-white/5 text-gray-400'}`}>
                      {plan.badge}
                    </span>
                    <h3 className="text-lg font-black uppercase italic tracking-wide mt-3 text-white">{plan.name}</h3>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-2xl md:text-3xl font-black font-sans uppercase tracking-tight text-[#ff6600]">
                    Contact Price
                  </div>
                  <span className="text-xs text-gray-500 mt-1 block">Rates provided on inquiry</span>
                </div>

                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex gap-3 text-xs items-center">
                      {feature.included ? (
                        <CheckCircle className="w-4.5 h-4.5 text-[#ff6600] shrink-0" />
                      ) : (
                        <XCircle className="w-4.5 h-4.5 text-neutral-600 shrink-0" />
                      )}
                      <span className={feature.included ? "text-neutral-300" : "text-neutral-600 line-through"}>{feature.text}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => handlePlanEnquiry(plan.name)}
                  className={`w-full inline-flex items-center justify-center gap-2 font-black uppercase tracking-widest text-[10px] py-4.5 rounded-xl ${plan.popular ? 'bg-[#ff6600] text-black hover:brightness-110 shadow-lg shadow-[#ff6600]/25' : plan.premium ? 'bg-[#ff0033] text-white hover:brightness-110' : 'bg-white/5 text-white hover:bg-white/10 border border-white/5'} transition-all`}
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Renewal Section */}
      <section id="renewal" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-[#ff0033] to-[#ff6600] rounded-3xl p-10 md:p-14 relative overflow-hidden shadow-2xl shadow-[#ff0033]/15">
            <div className="absolute right-0 top-0 w-1/3 h-full bg-white/[0.03] clip-diagonal pointer-events-none hidden md:block"></div>
            
            <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
              <div className="md:col-span-7 space-y-4">
                <span className="text-white/80 text-xs tracking-[4px] font-black uppercase block">Existing Members</span>
                <h2 className="text-3xl md:text-5xl font-black italic uppercase leading-none tracking-tighter text-white">RENEW INSTANTLY</h2>
                <p className="text-white/90 text-xs md:text-sm leading-relaxed max-w-lg">Existing members can renew their gym membership through WhatsApp and continue training without delay.</p>
                <div className="space-y-2 mt-4">
                  <div className="flex gap-2 text-xs font-bold text-white"><span className="text-white">✔</span> Skip complex physical paperwork</div>
                  <div className="flex gap-2 text-xs font-bold text-white"><span className="text-white">✔</span> 100% secure direct payments setup</div>
                  <div className="flex gap-2 text-xs font-bold text-white"><span className="text-white">✔</span> Preserve your existing trainer schedules</div>
                </div>
              </div>
              <div className="md:col-span-5 flex flex-col items-start md:items-end gap-3 justify-center">
                <a 
                  href={`https://wa.me/${gymWhatsAppNumber}?text=${encodeURIComponent("Hi, I would like to renew my Pulse Gym Mowa membership. Please share the renewal details.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-black hover:bg-neutral-900 text-white font-black uppercase tracking-widest text-xs px-8 py-5 rounded-xl shadow-2xl hover:scale-[1.02] transition-all w-full md:w-auto"
                >
                  <MessageCircle className="w-5 h-5 text-white fill-current" />
                  <span>Renew on WhatsApp</span>
                </a>
                <span className="text-[10px] text-white/50 font-sans italic">Launches formatted message template instantly</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offers & Updates Section */}
      <section id="offers" className="py-24 bg-[#0a0a0a] border-y border-white/5 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-[#ff6600]">Limited Time Only</span>
            <h2 className="text-4xl md:text-5xl font-black italic uppercase mt-3 mb-4 tracking-tighter">Special Active <span className="text-white/20 outline-text">Offers</span></h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">Snatch exclusive membership discounts and value additions before seasonal schedules expire.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {activeOffers.map((offer, idx) => (
              <div key={idx} className="bg-[#151515] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col group hover:border-[#ff6600]/30 hover:shadow-2xl hover:shadow-[#ff6600]/5 transition-all duration-300">
                <div className={`absolute top-4 right-[-24px] text-[8px] font-black text-white uppercase tracking-widest px-8 py-1 rotate-45 text-center w-[100px] ${offer.color}`}>
                  {offer.tag}
                </div>
                
                <div className="text-[#ff6600] bg-[#ff6600]/10 border border-[#ff6600]/25 p-3.5 rounded-xl w-12 h-12 flex items-center justify-center mb-6">
                  <offer.icon className="w-5 h-5 animate-pulse" />
                </div>

                <h3 className="text-base font-black uppercase italic text-white mb-3 tracking-wide">{offer.name}</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-6 flex-grow">{offer.desc}</p>
                
                <button 
                  onClick={() => handleOfferEnquiry(offer.name)}
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-[#ff0033] hover:brightness-110 text-white font-black uppercase tracking-widest text-[9px] py-4 rounded-xl shadow-md shadow-[#ff0033]/15 transition-all border-none"
                >
                  <span>Check Offer</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-[#0a0a0a] px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-[#ff0033] block mb-3">Take A Peek Inside</span>
            <h2 className="text-4xl md:text-5xl font-black italic uppercase mt-3 mb-4 tracking-tighter">Our Modern <span className="text-white/20 outline-text">Gallery</span></h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">Experience our modern high-energy workout workspace, machines, and client efforts.</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2.5 justify-center mb-12">
            {[
              { id: 'all', label: 'All' },
              { id: 'equipment', label: 'Gym Equipment' },
              { id: 'cardio', label: 'Cardio Area' },
              { id: 'workout', label: 'Workout Sessions' },
              { id: 'strength', label: 'Strength Training' },
              { id: 'transform', label: 'Transformations' }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setGalleryFilter(btn.id)}
                className={`text-[9px] font-black tracking-widest uppercase px-5 py-3 rounded-full transition-all duration-200 cursor-pointer ${galleryFilter === btn.id ? 'bg-white text-black shadow-lg shadow-white/10' : 'bg-white/5 border border-white/10 text-neutral-400 hover:text-white'}`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Images Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, index) => (
              <div key={index} className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 cursor-pointer group">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center p-6 text-center transition-all duration-300">
                  <h4 className="text-lg font-black font-sans uppercase tracking-wider text-white mb-1.5">{item.title}</h4>
                  <span className="text-[#ff6600] text-[10px] font-extrabold uppercase tracking-widest">{item.phrase}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-[#0a0a0a] border-y border-white/5 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-[#ff0033] text-xs tracking-[4px] font-black uppercase">TRUST & REVIEWS</span>
            <h2 className="text-4xl md:text-5xl font-black italic uppercase mt-3 mb-4 tracking-tighter">RAIPUR&apos;S LOVED CLUB</h2>
            
            <div className="bg-[#151515] border border-white/5 px-8 py-4 rounded-2xl flex items-center gap-4 mt-4 shadow-xl">
              <span className="text-4xl font-extrabold text-[#ff0033]">4.1</span>
              <div>
                <div className="flex text-[#ff6600] gap-0.5">
                  {[...Array(4)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  <Star className="w-4 h-4 text-[#ff6600] opacity-50" />
                </div>
                <p className="text-xs text-gray-500 mt-1">Based on <strong className="text-white">121 Genuine Reviews</strong></p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { author: "Manish Kumar", tag: "Member since 2024", text: "Excellent gym with helpful trainers. Rahul mentored me throughout my leg recovery phase. Best spot in Mowa!", initial: "MK" },
              { author: "Priya Tandon", tag: "Regular Floor Member", text: "Affordable membership and good equipment compared to rest of places in Dubey Colony. Extremely clean floors as well.", initial: "PT" },
              { author: "Deepak Soni", tag: "Lost 12Kgs here", text: "Great place for fitness and weight loss. Amit Sahu structured a diet plan that is simple and works perfectly with home food.", initial: "DS" }
            ].map((usr, index) => (
              <div key={index} className="bg-[#151515] border border-white/5 rounded-2xl p-8 relative hover:border-[#ff0033]/20 transition-all duration-300">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-white/[0.02]" />
                <div className="flex text-[#ff6600] gap-0.5 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <p className="text-gray-400 text-xs italic leading-relaxed mb-6">“{usr.text}”</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff0033] to-[#ff6600] flex items-center justify-center font-black text-xs text-white">
                    {usr.initial}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase mb-0.5">{usr.author}</h4>
                    <p className="text-[10px] text-gray-500">{usr.tag}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-[#0a0a0a] px-6 relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Contact Details side */}
            <div className="lg:col-span-6 space-y-10">
              <div>
                <span className="text-[#ff6600] text-xs tracking-[4px] font-black uppercase">Reach Us</span>
                <h2 className="text-4xl md:text-5xl font-black italic uppercase mt-3 mb-4 tracking-tighter">GET IN <span className="text-white/20 outline-text">TOUCH</span></h2>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  Ready to train? Call us directly, ping WhatsApp, or trace the directions map below to initiate your physical overhaul instantly.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4 items-start bg-[#151515] p-5 rounded-2xl border border-white/5">
                  <div className="bg-white/5 border border-white/10 p-3 rounded-xl text-white shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-base font-black uppercase italic text-white mb-1">Gym Address</h4>
                    <p className="text-gray-400 text-xs leading-relaxed mb-2">In front of Shubhkamna Hospital, Dubey Colony, Mowa, Raipur, Chhattisgarh 492014</p>
                    <a href="https://maps.google.com/?q=Pulse+Gym+Mowa+Raipur" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] font-black text-[#ff6600] uppercase tracking-wider hover:underline">
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start bg-[#151515] p-5 rounded-2xl border border-white/5">
                  <div className="bg-white/5 border border-white/10 p-3 rounded-xl text-white shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-base font-black uppercase italic text-white mb-1">Call Registration</h4>
                    <p className="text-gray-400 text-xs leading-relaxed mb-1">093029 72999</p>
                    <a href="tel:09302972999" className="inline-flex items-center gap-1 text-[10px] font-black text-[#ff6600] uppercase tracking-wider hover:underline">
                      <span>Click to Call Now</span>
                      <PhoneCall className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start bg-[#151515] p-5 rounded-2xl border border-white/5">
                  <div className="bg-white/5 border border-white/10 p-3 rounded-xl text-white shrink-0">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-base font-black uppercase italic text-white mb-1">WhatsApp Support</h4>
                    <p className="text-gray-400 text-xs leading-relaxed mb-1">093029 72999 (Instant Chat)</p>
                    <a 
                      href={`https://wa.me/${gymWhatsAppNumber}?text=${encodeURIComponent("Hi, I'm interested in visiting Pulse Gym Mowa. What are the details?")}`}
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-1 text-[10px] font-black text-[#ff6600] uppercase tracking-wider hover:underline"
                    >
                      <span>Chat on WhatsApp</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Gym Timings Box */}
              <div className="bg-[#151515] border border-white/5 rounded-2xl p-6 max-w-md shadow-xl">
                <h4 className="text-[#ff6600] text-xs tracking-[4px] font-black uppercase mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#ff6600]" />
                  Gym Timings
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-start text-xs">
                    <span className="font-black text-white uppercase italic">Monday - Saturday</span>
                    <span className="text-right text-gray-400 font-semibold leading-relaxed">
                      6:00 AM – 10:30 AM<br />
                      5:00 PM – 10:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs pt-3 border-t border-white/5">
                    <span className="font-bold text-gray-600 uppercase">Sunday</span>
                    <span className="text-[#ff0033] font-black tracking-widest uppercase">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form side */}
            <div className="lg:col-span-6 bg-[#151515] border border-white/5 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h3 className="text-2xl font-black uppercase italic tracking-tight text-white mb-2">Send an Enquiry</h3>
              <p className="text-gray-500 text-xs mb-8">Enter your details below to generate an instant WhatsApp request.</p>
              
              <form onSubmit={handleFormSubmission} className="space-y-6">
                <div>
                  <label htmlFor="usr-name" className="text-[9px] uppercase font-black tracking-widest text-neutral-400 block mb-2">Your Full Name</label>
                  <input 
                    type="text" 
                    id="usr-name"
                    name="name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="E.g., Amit Gupta" 
                    className="w-full bg-[#0a0a0a] border border-white/10 font-sans px-4 py-3.5 rounded-xl text-sm text-white focus:outline-none focus:border-[#ff0033] focus:ring-1 focus:ring-[#ff0033]/20 transition-all"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="usr-phone" className="text-[9px] uppercase font-black tracking-widest text-neutral-400 block mb-2">Contact Number</label>
                  <input 
                    type="tel" 
                    id="usr-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange} 
                    placeholder="E.g., +91 98765 43210" 
                    className="w-full bg-[#0a0a0a] border border-white/10 font-sans px-4 py-3.5 rounded-xl text-sm text-white focus:outline-none focus:border-[#ff0033] focus:ring-1 focus:ring-[#ff0033]/20 transition-all"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="usr-goal" className="text-[9px] uppercase font-black tracking-widest text-neutral-400 block mb-2">Your Fitness Goal</label>
                  <select 
                    id="usr-goal" 
                    name="goal"
                    value={formData.goal}
                    onChange={handleInputChange}
                    className="w-full bg-[#0a0a0a] border border-white/10 font-sans px-4 py-3.5 rounded-xl text-sm text-neutral-300 focus:outline-none focus:border-[#ff0033] focus:ring-1 focus:ring-[#ff0033]/20 transition-all"
                    required
                  >
                    <option value="" disabled>Select Your Main Target</option>
                    <option value="Strength Training">Strength & Core Conditioning</option>
                    <option value="Weight Loss Program">Weight Loss & Fat Burn</option>
                    <option value="Muscle Hypertrophy">Muscle Mass Building</option>
                    <option value="1-on-1 Personal Trainer">Personal Training Support</option>
                    <option value="Renewal Inquiry">Existing Membership Renewal</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="usr-msg" className="text-[9px] uppercase font-black tracking-widest text-neutral-400 block mb-2">Additional Questions (Optional)</label>
                  <textarea 
                    id="usr-msg" 
                    name="msg"
                    value={formData.msg}
                    onChange={handleInputChange}
                    rows={3} 
                    placeholder="Tell us about special guidelines or timings you are considering..." 
                    className="w-full bg-[#0a0a0a] border border-white/10 font-sans px-4 py-3.5 rounded-xl text-sm text-white focus:outline-none focus:border-[#ff0033] focus:ring-1 focus:ring-[#ff0033]/20 transition-all"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#ff0033] to-[#ff6600] text-white font-black uppercase tracking-widest text-xs py-4.5 rounded-xl shadow-xl hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer border-none"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit to WhatsApp</span>
                </button>
              </form>
            </div>

          </div>

          {/* Maps Embed */}
          <div className="mt-16 relative rounded-2xl overflow-hidden border border-white/5 shadow-2xl h-[400px] w-full">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.065839088673!2d81.65961917604313!3d21.268846180371465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd30ebffffff%3A0xcda770dfefc6527b!2sPulse%20Gym!5e0!3m2!1sen!2sin!4v1717200000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.15)" }}
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade" 
              title="Pulse Gym Mowa Map Location"
            ></iframe>
            <div className="absolute top-4 right-4 z-10">
              <a 
                href="https://maps.google.com/?q=Pulse+Gym+Mowa+Raipur" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center justify-center gap-2 bg-[#151515] border border-white/10 text-white font-bold uppercase tracking-widest text-[10px] px-6 py-3.5 rounded shadow-xl hover:bg-neutral-900 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#ff6600] fill-current animate-pulse" />
                <span>Start Directions</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-[#0a0a0a] border-t border-white/5 py-16 px-6 relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 border-b border-white/5 pb-10">
          
          <div className="md:col-span-4 space-y-6">
            <a href="#home" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
              <div className="w-8 h-8 bg-[#ff0033] rounded flex items-center justify-center font-black text-white italic shadow-[0_0_15px_rgba(255,0,51,0.5)]">P</div>
              <span className="text-xl font-black uppercase tracking-tighter italic text-white">
                PULSE GYM <span className="text-[#ff0033]">MOWA</span>
              </span>
            </a>
            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              Unlock physical capability, improve daily posture, and optimize natural metabolic curves under the guidance of रायपुर’s elite coaches.
            </p>
            <p className="text-[9px] text-gray-500 font-sans tracking-wide">
              &copy; 2026 Pulse Gym Mowa. All Rights Reserved. Created as a static, search-optimized fitness landing page.
            </p>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] uppercase tracking-widest font-black text-white">Navigation Links</h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {['home', 'about', 'services', 'trainers', 'membership', 'renewal', 'offers', 'gallery', 'contact'].map((item) => (
                <a key={item} href={`#${item}`} className="text-neutral-400 hover:text-[#ff0033] text-xs capitalize transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] uppercase tracking-widest font-black text-white">Connect Now</h4>
            <div className="space-y-3 font-sans text-xs text-neutral-400">
              <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-[#ff6600]" /> 093029 72999</p>
              <p className="flex items-center gap-2"><MessageCircle className="w-3.5 h-3.5 text-[#ff6600]" /> wa.me/919302972999</p>
              <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#ff6600] shrink-0" /> Dubey Colony, Mowa, Raipur, Chhattisgarh 492014</p>
            </div>
            
            <div className="flex gap-4 pt-2">
              <a 
                href={`https://wa.me/${gymWhatsAppNumber}`}
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-neutral-400 hover:text-[#25D366] hover:border-[#25D366]/30 transition-all shadow"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
              <a 
                href="tel:09302972999" 
                className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-neutral-400 hover:text-[#ff0033] hover:border-[#ff0033]/30 transition-all shadow"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating WhatsApp Widget */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group">
        <div className="hidden sm:flex bg-[#151515]/95 backdrop-blur border border-white/5 px-4 py-2.5 rounded-xl shadow-2xl items-center gap-2 pointer-events-none opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping"></span>
          <p className="text-[9px] font-sans font-black tracking-wider uppercase text-neutral-200">Consult on WhatsApp!</p>
        </div>
        <a 
          href={`https://wa.me/${gymWhatsAppNumber}?text=${encodeURIComponent("Hi, I am interested in joining Pulse Gym Mowa. Please share membership details.")}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Contact support on WhatsApp"
          className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all outline-none"
        >
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.975L2 22l5.133-1.343a9.919 9.919 0 0 0 4.877 1.282h.005c5.507 0 9.99-4.478 9.99-9.985a9.988 9.988 0 0 0-2.927-7.062A9.957 9.957 0 0 0 12.012 2zm5.789 14.168c-.318.448-1.554 1.353-2.115 1.414-.543.058-.934.02-2.128-.466-2.581-1.053-4.148-3.791-4.276-3.963-.129-.172-.943-1.256-.943-2.399 0-1.144.595-1.704.81-1.933.214-.23.468-.287.625-.287h.448c.115 0 .267.043.382.316.12.287.41 1.004.448 1.08.038.077.063.167.013.268-.051.101-.077.163-.153.253-.077.091-.161.201-.23.273-.076.082-.153.163-.066.313.089.15.39.643.836 1.04.575.511 1.059.668 1.21.745.152.076.241.063.329-.038.089-.101.382-.445.485-.596.101-.15.203-.127.34-.076.139.051.879.414 1.033.491.154.077.254.115.292.178.038.063.038.366-.115.814z"/>
          </svg>
        </a>
      </div>

    </div>
  );
}
