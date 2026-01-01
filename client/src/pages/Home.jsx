import { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, MapPin, CheckCircle, ArrowRight, Star,
    Home as HomeIcon, Phone, Mail, Instagram, Facebook,
    Twitter, Quote, ShieldCheck, Zap, UserPlus
} from 'lucide-react';
import { Button } from '../components/ui/Button';

// Animation variants
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

export default function Home() {
    const navigate = useNavigate();
    const [universities, setUniversities] = useState([]);
    const [featuredListings, setFeaturedListings] = useState([]);
    const [ads, setAds] = useState([]);
    const [searchQuery, setSearchQuery] = useState({ universityId: '', gender: 'mixed' });
    const [activeAdIndex, setActiveAdIndex] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            // Fetch Universites
            const { data: unis } = await supabase.from('universities').select('*');
            if (unis) setUniversities(unis);

            // Fetch Advertisements
            const { data: activeAds } = await supabase.from('advertisements').select('*').eq('status', 'active');
            if (activeAds && activeAds.length > 0) setAds(activeAds);

            // Fetch Featured Listings
            const { data: featured } = await supabase
                .from('boarding_houses')
                .select('*, photos:boarding_house_photos(url)')
                .eq('is_featured', true)
                .limit(4);
            setFeaturedListings(featured || []);
        };
        fetchData();
    }, []);

    // Rotate Ads
    useEffect(() => {
        if (ads.length > 1) {
            const timer = setInterval(() => {
                setActiveAdIndex((prev) => (prev + 1) % ads.length);
            }, 5000);
            return () => clearInterval(timer);
        }
    }, [ads]);

    return (
        <div className="bg-[#F9FAFB]">
            {/* HERO SECTION */}
            <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=2000"
                        alt="Campus Background"
                        className="w-full h-full object-cover scale-105 animate-slow-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A]/90 to-transparent" />
                    <div className="absolute inset-0 bg-black/30" />
                </div>

                <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="text-white space-y-8"
                    >
                        <motion.h1
                            variants={fadeInUp}
                            className="text-5xl md:text-7xl font-black leading-tight Montserrat"
                        >
                            Your Perfect <span className="text-[#F97316]">Student Home</span> in Lusaka
                        </motion.h1>
                        <motion.p
                            variants={fadeInUp}
                            className="text-xl md:text-2xl text-gray-200 font-medium max-w-lg OpenSans"
                        >
                            Find safe, verified, and affordable boarding houses near your university with just a few clicks.
                        </motion.p>

                        <motion.div
                            variants={fadeInUp}
                            className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 shadow-2xl max-w-xl"
                        >
                            <div className="grid md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-300">University</label>
                                    <select
                                        className="w-full bg-transparent border-b border-white/30 text-white font-bold py-2 focus:outline-none focus:border-[#F97316] transition-colors appearance-none"
                                        value={searchQuery.universityId}
                                        onChange={(e) => setSearchQuery({ ...searchQuery, universityId: e.target.value })}
                                    >
                                        <option value="" className="text-black">All Unis</option>
                                        {universities.map(u => <option key={u.id} value={u.id} className="text-black">{u.name}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-wider font-bold text-gray-300">Gender</label>
                                    <select
                                        className="w-full bg-transparent border-b border-white/30 text-white font-bold py-2 focus:outline-none focus:border-[#F97316] transition-colors appearance-none"
                                        value={searchQuery.gender}
                                        onChange={(e) => setSearchQuery({ ...searchQuery, gender: e.target.value })}
                                    >
                                        <option value="mixed" className="text-black">Mixed</option>
                                        <option value="male" className="text-black">Male</option>
                                        <option value="female" className="text-black">Female</option>
                                    </select>
                                </div>
                                <div className="flex items-end">
                                    <button
                                        onClick={() => navigate(`/listings?university=${searchQuery.universityId}&gender=${searchQuery.gender}`)}
                                        className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white py-3 rounded-2xl font-black transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30"
                                    >
                                        <Search className="w-5 h-5" /> SEARCH
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* ADVERTISEMENT SECTION (Top) */}
            <AnimatePresence mode="wait">
                {ads.length > 0 && (
                    <motion.div
                        key={activeAdIndex}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, borderHeight: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-white border-b overflow-hidden"
                    >
                        <div className="container mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-4 flex-1">
                                <span className="bg-gray-100 text-[10px] font-black tracking-widest px-2 py-1 rounded text-gray-400">SPONSORED</span>
                                <a href={ads[activeAdIndex].link} target="_blank" rel="noreferrer" className="flex-1">
                                    <img src={ads[activeAdIndex].image_url} alt="Advertisement" className="h-16 md:h-20 object-contain w-full" />
                                </a>
                            </div>
                            <Link to="/advertise" className="text-blue-600 font-bold text-sm hover:underline shrink-0">
                                Advertise with us →
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* FEATURED LISTINGS */}
            <section className="py-24 container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-16">
                    <div className="space-y-4">
                        <span className="text-[#F97316] font-black tracking-[0.2em] text-sm uppercase">Recommended for you</span>
                        <h2 className="text-4xl md:text-5xl font-black text-[#1E3A8A]">Featured Houses</h2>
                    </div>
                    <Link to="/listings" className="group flex items-center gap-3 font-bold text-[#1E3A8A] hover:text-[#F97316] transition-colors">
                        View All Listings <div className="w-10 h-10 rounded-full border border-[#1E3A8A] flex items-center justify-center group-hover:border-[#F97316] group-hover:bg-[#F97316] group-hover:text-white transition-all"><ArrowRight className="w-5 h-5" /></div>
                    </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredListings.map((listing) => (
                        <motion.div
                            key={listing.id}
                            whileHover={{ y: -10 }}
                            className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 group"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden">
                                <img
                                    src={listing.photos?.[0]?.url || 'https://via.placeholder.com/600x800'}
                                    alt={listing.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                                <div className="absolute top-4 left-4 flex gap-2">
                                    {listing.verified && (
                                        <div className="bg-green-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg backdrop-blur-md">
                                            <CheckCircle className="w-3 h-3" /> VERIFIED
                                        </div>
                                    )}
                                </div>

                                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-300">
                                        <MapPin className="w-3 h-3 text-[#F97316]" /> {listing.compound} • {listing.distance_km}km
                                    </div>
                                    <h3 className="text-xl font-black leading-tight line-clamp-1 group-hover:text-[#F97316] transition-colors">{listing.name}</h3>
                                    <div className="flex items-center justify-between pt-2 border-t border-white/20">
                                        <div>
                                            <span className="text-2xl font-black">K{listing.monthly_rent}</span>
                                            <span className="text-[10px] font-bold text-gray-400"> /mo</span>
                                        </div>
                                        <a href={`https://wa.me/${listing.whatsapp_number}`} onClick={(e) => e.stopPropagation()} className="w-10 h-10 bg-green-500 hover:bg-green-600 rounded-xl flex items-center justify-center transition-colors shadow-lg">
                                            <Phone className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <Link to={`/listings/${listing.id}`} className="block text-center py-4 text-[10px] font-black tracking-widest text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white transition-all uppercase">
                                View Full Details
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 text-center space-y-20">
                    <div className="space-y-4">
                        <span className="text-blue-600 font-black tracking-widest text-sm uppercase">Process</span>
                        <h2 className="text-4xl md:text-5xl font-black text-[#1E3A8A]">How It Works</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-16 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-[60px] left-[20%] right-[20%] h-0.5 bg-gray-100 z-0" />

                        {[
                            { icon: <MapPin className="w-10 h-10" />, title: "Select University", desc: "Start by picking your institution to see nearby options.", color: "bg-blue-600" },
                            { icon: <HomeIcon className="w-10 h-10" />, title: "Browse Listings", desc: "Filter through verified houses by price, distance and gender.", color: "bg-orange-500" },
                            { icon: <Phone className="w-10 h-10" />, title: "Contact Owner", desc: "Directly chat with owners on WhatsApp to book your room.", color: "bg-green-500" }
                        ].map((step, i) => (
                            <motion.div
                                key={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeInUp}
                                className="relative z-10 space-y-6"
                            >
                                <div className={`w-24 h-24 ${step.color} text-white rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-gray-200 rotate-3 transition-transform hover:rotate-0`}>
                                    {step.icon}
                                </div>
                                <h3 className="text-2xl font-black text-[#1E3A8A]">{i + 1}. {step.title}</h3>
                                <p className="text-gray-500 font-medium leading-relaxed max-w-xs mx-auto">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="py-24 container mx-auto px-6">
                <div className="bg-[#1E3A8A] rounded-[3rem] p-12 md:p-24 relative overflow-hidden text-center text-white space-y-12">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-48 -mt-48" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl -ml-48 -mb-48" />

                    <Quote className="w-16 h-16 text-[#F97316] mx-auto opacity-50" />
                    <h2 className="text-3xl md:text-5xl font-black max-w-3xl mx-auto leading-tight">
                        "Finding a home at UNZA was always stressful until I found this app. Verified houses and direct WhatsApp contact changed everything!"
                    </h2>

                    <div className="space-y-4">
                        <img src="https://i.pravatar.cc/100?u=student1" className="w-20 h-20 rounded-full mx-auto border-4 border-[#F97316] shadow-xl" alt="Student" />
                        <div>
                            <p className="font-black text-xl">Mwamba T.</p>
                            <p className="text-gray-400 font-bold uppercase tracking-wider text-xs">UNZA Student</p>
                        </div>
                        <div className="flex justify-center gap-1">
                            {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-5 h-5 text-yellow-500 fill-current" />)}
                        </div>
                    </div>
                </div>
            </section>

            {/* OWNER CTA */}
            <section className="py-24 container mx-auto px-6">
                <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-2xl shadow-blue-900/10 border border-gray-100 grid lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <span className="text-[#F97316] font-black tracking-widest text-sm uppercase">Partner with us</span>
                        <h2 className="text-4xl md:text-6xl font-extrabold text-[#1E3A8A] leading-tight">Own a Boarding House in Lusaka?</h2>
                        <p className="text-xl text-gray-500 font-medium leading-relaxed">
                            Join the #1 platform for student accommodation. List your property or advertise your business to reach thousands of potential tenants.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button onClick={() => navigate('/owner')} className="btn-primary py-4 px-10 flex items-center justify-center gap-3 shadow-xl shadow-blue-600/30">
                                <Zap className="w-5 h-5 fill-current" /> LIST YOUR PROPERTY
                            </button>
                            <button onClick={() => navigate('/advertise')} className="btn-accent py-4 px-10 flex items-center justify-center gap-3 shadow-xl shadow-orange-500/30">
                                <Zap className="w-5 h-5 fill-current" /> ADVERTISE WITH US
                            </button>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4 mt-12">
                            <div className="bg-blue-50 p-8 rounded-[2rem] space-y-4">
                                <ShieldCheck className="w-12 h-12 text-blue-600" />
                                <h4 className="font-black text-[#1E3A8A]">Get Verified</h4>
                                <p className="text-xs text-gray-500 font-bold leading-relaxed">Increase trust by 80% with our verification badge.</p>
                            </div>
                            <div className="bg-orange-50 p-8 rounded-[2rem] space-y-4">
                                <Zap className="w-12 h-12 text-orange-500" />
                                <h4 className="font-black text-[#1E3A8A]">Instant Views</h4>
                                <p className="text-xs text-gray-500 font-bold leading-relaxed">Reach students the moment they start searching.</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-green-50 p-8 rounded-[2rem] space-y-4">
                                <UserPlus className="w-12 h-12 text-green-600" />
                                <h4 className="font-black text-[#1E3A8A]">Direct Contact</h4>
                                <p className="text-xs text-gray-500 font-bold leading-relaxed">Get inquiries straight to your WhatsApp.</p>
                            </div>
                            <div className="bg-purple-50 p-8 rounded-[2rem] space-y-4">
                                <Instagram className="w-12 h-12 text-purple-600" />
                                <h4 className="font-black text-[#1E3A8A]">Social REACH</h4>
                                <p className="text-xs text-gray-500 font-bold leading-relaxed">We promote premium houses on our socials.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-[#111827] text-white pt-32 pb-12 overflow-hidden relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-20 bg-white rounded-[100%] border-b shadow-2xl shadow-black/20" />

                <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-4 gap-16 mb-24">
                    <div className="space-y-8">
                        <h3 className="text-3xl font-black tracking-tighter">Boarding<span className="text-[#F97316]">Houses</span></h3>
                        <p className="text-gray-400 font-medium leading-relaxed">
                            Connecting students to verified homes near campuses. Built with ❤️ for Lusaka students.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-[#F97316] hover:text-white transition-all transform hover:-translate-y-2">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-lg font-black tracking-widest uppercase">Quick Links</h4>
                        <ul className="space-y-4 text-gray-400 font-bold text-sm">
                            <li><Link to="/" className="hover:text-[#F97316] transition-colors">Home</Link></li>
                            <li><Link to="/universities" className="hover:text-[#F97316] transition-colors">Universities</Link></li>
                            <li><Link to="/listings" className="hover:text-[#F97316] transition-colors">Listings</Link></li>
                            <li><Link to="/advertise" className="hover:text-[#F97316] transition-colors">Advertise</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-lg font-black tracking-widest uppercase">Support</h4>
                        <ul className="space-y-4 text-gray-400 font-bold text-sm">
                            <li><a href="#" className="hover:text-[#F97316] transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-[#F97316] transition-colors">Terms of Use</a></li>
                            <li><a href="#" className="hover:text-[#F97316] transition-colors">Cookie Policy</a></li>
                            <li><a href="#" className="hover:text-[#F97316] transition-colors">Report Abuse</a></li>
                        </ul>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-lg font-black tracking-widest uppercase">Newsletter</h4>
                        <p className="text-sm text-gray-400 font-medium">Join our mailing list for student updates.</p>
                        <div className="p-1.5 bg-white/5 rounded-2xl flex border border-white/10 group focus-within:border-[#F97316] transition-all">
                            <input
                                type="email"
                                placeholder="Email address..."
                                className="bg-transparent border-none focus:ring-0 text-sm px-4 flex-1 font-bold"
                            />
                            <button className="bg-white text-[#111827] px-6 py-3 rounded-xl font-black text-xs hover:bg-[#F97316] hover:text-white transition-all active:scale-90">
                                JOIN
                            </button>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 font-black tracking-tighter text-xs">
                    <p>© {new Date().getFullYear()} BOARDING HOUSES LUSAKA. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-8">
                        <a href="#">ZAMBIA</a>
                        <a href="#">STUDENT CARE</a>
                    </div>
                </div>
            </footer>

            <style>{`
                @keyframes slow-zoom {
                    from { transform: scale(1.05); }
                    to { transform: scale(1.15); }
                }
                .animate-slow-zoom {
                    animation: slow-zoom 20s infinite alternate ease-in-out;
                }
                .Montserrat { font-family: 'Montserrat', sans-serif; }
                .OpenSans { font-family: 'Open Sans', sans-serif; }
            `}</style>
        </div>
    );
}
