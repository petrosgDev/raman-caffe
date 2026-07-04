/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, BookOpen, Clock, Heart, ArrowRight, User, HelpCircle, ChevronDown, CheckCircle2 } from 'lucide-react';

interface InfoPagesProps {
  activeSection: 'about' | 'blog' | 'gallery' | 'faq';
  theme: 'dark' | 'light';
}

export default function InfoPages({ activeSection, theme }: InfoPagesProps) {
  const isDark = theme === 'dark';

  // State managers
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  const faqItems = [
    {
      q: "What is the cultural background of Raman Cafe in Debre Birhan?",
      a: "Raman Cafe is deeply rooted in the cold, misty highlands of Debre Birhan. Inspired by the traditional communal spirit of Ethiopia, we specialize in authentic wood-roasted Jebena coffee ceremonies and sizzling meat Tibs, providing a cozy sanctuary from the high-altitude chill."
    },
    {
      q: "Do I need to book the traditional Jebena Bunna coffee ceremony in advance?",
      a: "While our standard tables are available for walk-ins, our specialized private traditional coffee ceremony alcoves are highly sought after. We recommend reserving via our platform at least 2 days prior to guarantee a full ritual set complete with custom frankincense smoke pairing."
    },
    {
      q: "Are the dishes suitable for vegetarian or fasting (Tsom) requirements?",
      a: "Yes! True to Ethiopian Orthodox fasting traditions, we offer a rich array of 100% vegan, plant-based (Tsom) dishes including spiced lentil Sambusas, roasted barley kinche, herbed gomen, and legume purees."
    },
    {
      q: "Do you source your coffee beans locally from specific Ethiopian regions?",
      a: "We hand-source our organic Arabica beans directly from smallholder forest farms in Sidamo, Yirgacheffe, and Harrar, then slow-roast them daily in-house over traditional clay pans in Debre Birhan."
    }
  ];

  const blogPosts = [
    {
      title: "The Alchemy of the Jebena Bunna Ceremony",
      category: "Rituals",
      author: "Almaz Demeke",
      image: "/src/assets/images/ethiopian_coffee_ceremony_woman_1783169804250.jpg",
      desc: "Discover the multi-sensory steps of the traditional Ethiopian coffee ritual—from raw green bean washing, clay-pan roasting, clay-pot brewing, to the critical frankincense smoke release."
    },
    {
      title: "Debre Birhan Spiced Butter (Niter Kibe) Secret",
      category: "Ingredients",
      author: "Chef Tariku Wolde",
      image: "https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&q=80&w=600",
      desc: "Learn about the complex infusion of cardamom, fenugreek, koseret, and sacred basil that gives our clarifying highland butter its unmistakable warm depth."
    },
    {
      title: "Teff Injera: The Iron-Rich Miracle Sourdough",
      category: "Nutrition",
      author: "Yared Raman",
      image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600",
      desc: "Explore the multi-day fermentation cycle of teff flour, the tiny ancient grain from the Ethiopian highlands that creates our signature airy, gluten-free flatbread."
    }
  ];

  const galleryItems = [
    { title: "Jebena Coffee Pour", category: "Brewing", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600" },
    { title: "Lentil Sambusa", category: "Appetizers", image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600" },
    { title: "Sizzling Tibs Prep", category: "Mains", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600" },
    { title: "Highland Spiced Butter", category: "Ingredients", image: "https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&q=80&w=600" },
    { title: "Fresh Teff Injera", category: "Heritage", image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600" },
    { title: "Espresso Macchiato", category: "Modern", image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&q=80&w=600" }
  ];

  return (
    <div className={`py-24 relative overflow-hidden ${isDark ? 'bg-royal-dark text-white' : 'bg-royal-light text-slate-900'}`}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- ABOUT US TAB --- */}
        {activeSection === 'about' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span className="font-mono text-xs text-gold-500 uppercase tracking-widest font-semibold block">The Raman Legacy</span>
                <h2 className="font-serif text-4xl sm:text-5xl font-light leading-tight">
                  Crafting Timeless <span className="font-semibold italic text-gold-500">Hospitality</span>
                </h2>
                <p className={`text-sm leading-relaxed font-light ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  Founded in Debre Birhan, Raman Cafe & Lounge exists to honor and elevate the deep culinary roots of Ethiopia.
                  By blending our sacred traditional brewing techniques with premium, organic mountain ingredients,
                  our lounge offers an immersive sensory sanctuary celebrating Habesha culture.
                </p>
                <p className={`text-sm leading-relaxed font-light ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  We hand-source our organic Arabica coffee beans directly from smallholder family collectives in Sidamo,
                  procure our premium teff grain from local highland farms, and slow-roast our custom blends daily
                  in traditional clay pans to stimulate connection and community.
                </p>
              </div>
              <div className="relative">
                <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-gold-600 to-amber-500 opacity-20 blur-sm pointer-events-none" />
                <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="/src/assets/images/ethiopian_coffee_ceremony_woman_1783169804250.jpg"
                    alt="Traditional Clay Pot Coffee Brew"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white text-xs">
                    <span className="font-serif italic text-lg text-gold-400">"Traditional coffee ceremony is not just about taste; it is a sacred gathering of community, blessing, and shared story."</span>
                    <span className="block mt-2 font-mono uppercase tracking-widest">— Yared Raman</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter Subscription section inside About/Legacy */}
            <div className={`p-8 rounded-2xl border ${
              isDark ? 'bg-royal-card border-white/5 gold-glow' : 'bg-white border-slate-200 shadow-xl'
            } text-center max-w-4xl mx-auto space-y-6`}>
              <div className="max-w-2xl mx-auto space-y-3">
                <h4 className="font-serif text-2xl font-semibold tracking-wide">Join the Raman Coffee Guild</h4>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Subscribe to receive notices on rare single-origin roast releases, traditional recipe insights,
                  and priority reservation invites.
                </p>
              </div>

              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <input
                  type="email"
                  required
                  placeholder="name@heritage.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`flex-1 px-4 py-3 rounded-lg border text-xs focus:outline-none focus:border-gold-500 transition-all ${
                    isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 text-white font-medium text-xs rounded-lg transition-all shadow cursor-pointer flex items-center justify-center gap-2"
                >
                  {subscribed ? <CheckCircle2 size={14} /> : null}
                  <span>{subscribed ? 'Subscribed' : 'Join Coffee Guild'}</span>
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {/* --- BLOG JOURNAL TAB --- */}
        {activeSection === 'blog' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="font-mono text-xs text-gold-500 uppercase tracking-widest block font-semibold">The Raman Journal</span>
              <h2 className="font-serif text-4xl font-light">Highland <span className="font-semibold italic text-gold-500">Insights</span></h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogPosts.map((post, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl overflow-hidden border group ${
                    isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow-md hover:shadow-xl'
                  } transition-all duration-300`}
                >
                  <div className="h-48 overflow-hidden relative">
                    <img src={post.image} alt={post.title} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] text-gold-400 border border-white/10">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                      <User size={12} className="text-gold-500" />
                      <span>{post.author}</span>
                      <span>•</span>
                      <span>July 2026</span>
                    </div>

                    <h4 className="font-serif text-lg font-bold group-hover:text-gold-400 transition-colors leading-tight">
                      {post.title}
                    </h4>
                    <p className={`text-xs line-clamp-3 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {post.desc}
                    </p>

                    <button className="text-xs text-gold-500 font-semibold flex items-center gap-1.5 hover:text-gold-400 transition-colors cursor-pointer pt-2">
                      Read full article <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* --- FINE ART GALLERY TAB --- */}
        {activeSection === 'gallery' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="font-mono text-xs text-gold-500 uppercase tracking-widest block font-semibold">Visual Plating</span>
              <h2 className="font-serif text-4xl font-light">The Atelier <span className="font-semibold italic text-gold-500">Gallery</span></h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryItems.map((item, idx) => (
                <div
                  key={idx}
                  className="h-72 rounded-2xl overflow-hidden relative group border border-white/5 shadow-lg"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                  
                  {/* Floating details on hover */}
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="font-mono text-[10px] text-gold-400 uppercase tracking-widest">{item.category}</span>
                    <h5 className="font-serif text-xl font-semibold tracking-wide mt-1">{item.title}</h5>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* --- FAQS ACCORDION TAB --- */}
        {activeSection === 'faq' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 max-w-4xl mx-auto">
            <div className="text-center space-y-3">
              <span className="font-mono text-xs text-gold-500 uppercase tracking-widest block font-semibold">Frequently Asked Queries</span>
              <h2 className="font-serif text-4xl font-light">The Guest <span className="font-semibold italic text-gold-500">Protocol</span></h2>
            </div>

            <div className="space-y-4">
              {faqItems.map((item, idx) => {
                const isOpen = expandedFaq === idx;
                
                return (
                  <div
                    key={idx}
                    className={`rounded-xl border overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? isDark ? 'bg-royal-card border-gold-500/30' : 'bg-slate-50 border-gold-500/30 shadow-md'
                        : isDark ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200'
                    }`}
                  >
                    <button
                      onClick={() => setExpandedFaq(isOpen ? null : idx)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif text-base font-semibold tracking-wide cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={16} className={`text-gold-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className={`px-6 pb-6 text-xs leading-relaxed font-light ${isDark ? 'text-slate-300 border-t border-white/5 pt-4' : 'text-slate-600 border-t border-slate-100 pt-4'}`}
                        >
                          {item.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
