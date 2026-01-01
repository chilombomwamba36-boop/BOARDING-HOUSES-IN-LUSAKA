import { Link } from 'react-router-dom';
import { MapPin, Home, Users, CheckCircle, Star, Phone, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardFooter } from './ui/Card';

export function ListingCard({ listing }) {
    const { id, name, compound, monthly_rent, gender_type, verified, is_featured, photos, distance_km, available_rooms } = listing;
    const coverImage = photos?.[0]?.url || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000'; // Fallback

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
            className="group"
        >
            <div className={`bg-white rounded-[2.5rem] p-4 shadow-xl shadow-blue-900/5 border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/10 ${is_featured ? 'ring-2 ring-[#F97316]' : ''}`}>
                {/* Image Container */}
                <div className="relative aspect-square rounded-[2rem] overflow-hidden mb-6">
                    <img
                        src={coverImage}
                        alt={name}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />

                    {/* Badge Overlays */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {verified && (
                            <div className="bg-white/90 backdrop-blur-md text-[#111827] text-[10px] font-black px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg border border-gray-100">
                                <CheckCircle className="w-3 h-3 text-green-500" /> VERIFIED
                            </div>
                        )}
                        {is_featured && (
                            <div className="bg-[#F97316] text-white text-[10px] font-black px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                                <Star className="w-3 h-3 fill-current" /> TOP CHOICE
                            </div>
                        )}
                    </div>

                    <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-black px-3 py-1.5 rounded-2xl border border-white/20">
                        {distance_km} KM FROM CAMPUS
                    </div>

                    {/* Hover Overlay Buttons */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-3">
                        <a
                            href={`https://wa.me/${listing.whatsapp_number}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="w-12 h-12 bg-green-500 hover:bg-green-600 text-white rounded-2xl flex items-center justify-center shadow-2xl transition-all transform hover:scale-110"
                        >
                            <Phone className="w-6 h-6" />
                        </a>
                        <Link to={`/listings/${id}`} className="w-12 h-12 bg-white text-[#1E3A8A] rounded-2xl flex items-center justify-center shadow-2xl transition-all transform hover:scale-110">
                            <ArrowUpRight className="w-6 h-6" />
                        </Link>
                    </div>
                </div>

                {/* Info */}
                <CardContent className="p-2 space-y-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-1 text-[10px] font-black text-[#F97316] uppercase tracking-widest">
                            <MapPin className="w-3 h-3" /> {compound}
                        </div>
                        <h3 className="text-xl font-black text-[#1E3A8A] line-clamp-1 group-hover:text-[#F97316] transition-colors Montserrat">{name}</h3>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-black text-[#1E3A8A]">K{monthly_rent}</span>
                            <span className="text-[10px] font-bold text-gray-400">/MO</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-xs font-bold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-xl">
                                <Users className="w-4 h-4 text-[#1E3A8A]" /> {gender_type}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </div>
        </motion.div>
    );
}
