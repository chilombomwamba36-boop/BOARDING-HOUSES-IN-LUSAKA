import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { MapPin, Home, Users, CheckCircle, Star, Phone, ArrowLeft, Share2 } from 'lucide-react';
import { Button } from '../components/ui/Button';

const MOCK_DETAILS = {
    id: '1',
    name: 'Sunshine Student Lodge',
    university_id: '1',
    location: 'Marshlands',
    price: 1500,
    gender: 'female',
    rooms_available: 2,
    is_verified: true,
    is_featured: true,
    is_pro: true,
    distance_to_uni: '500m',
    contact_number: '260970000000',
    description: 'A beautiful student lodge located just 5 minutes walk from UNZA Great East Road campus. Secure, clean, and conducive for studying. Features include free Wi-Fi, 24/7 security, water tank, and study area.',
    photos: [
        { id: 'p1', url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000' },
        { id: 'p2', url: 'https://images.unsplash.com/photo-1596276020587-8044fe049813?auto=format&fit=crop&q=80&w=1000' },
        { id: 'p3', url: 'https://images.unsplash.com/photo-1512918760532-3ed4659018b7?auto=format&fit=crop&q=80&w=1000' }
    ]
};

export default function ListingDetails() {
    const { id } = useParams();
    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activePhoto, setActivePhoto] = useState(0);

    useEffect(() => {
        fetchListingDetails();
    }, [id]);

    async function fetchListingDetails() {
        try {
            setLoading(true);
            // Mock check
            if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL.includes('YOUR_SUPABASE')) {
                throw new Error('Supabase URL missing');
            }

            const { data, error } = await supabase
                .from('boarding_houses')
                .select(`
          *,
          photos:boarding_house_photos(id, url)
        `)
                .eq('id', id)
                .single();

            if (error) throw error;
            setListing(data);
        } catch (err) {
            console.warn('Using mock details:', err.message);
            // In a real app, we'd filter MOCK_LISTINGS by ID, using static obj for demo
            setListing({ ...MOCK_DETAILS, id });
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
    if (!listing) return <div className="text-center py-20">Listing not found</div>;

    const handleWhatsApp = () => {
        const text = `Hi, I am interested in ${listing.name} listed on BoardingHouses Lusaka. Is it still available?`;
        window.open(`https://wa.me/${listing.contact_number}?text=${encodeURIComponent(text)}`, '_blank');
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
            {/* Navigation */}
            <Link to="/listings" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Listings
            </Link>

            {/* Image Gallery */}
            <div className="space-y-4">
                <div className="aspect-video w-full bg-gray-100 rounded-2xl overflow-hidden relative">
                    <img
                        src={listing.photos?.[activePhoto]?.url || 'https://via.placeholder.com/800'}
                        alt={listing.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 flex gap-2">
                        <button className="bg-white/90 p-2 rounded-full shadow hover:bg-white transition">
                            <Share2 className="w-5 h-5 text-gray-700" />
                        </button>
                    </div>
                </div>

                {/* Thumbnails */}
                {listing.photos?.length > 1 && (
                    <div className="flex gap-4 overflow-x-auto py-2">
                        {listing.photos.map((photo, idx) => (
                            <button
                                key={photo.id || idx}
                                onClick={() => setActivePhoto(idx)}
                                className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 ${activePhoto === idx ? 'border-primary' : 'border-transparent'}`}
                            >
                                <img src={photo.url} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Main Info */}
                <div className="md:col-span-2 space-y-8">
                    <div>
                        <div className="flex items-start justify-between gap-4">
                            <h1 className="text-3xl font-bold text-gray-900">{listing.name}</h1>
                            {listing.is_verified && (
                                <span className="flex-shrink-0 inline-flex items-center gap-1 bg-green-100 text-green-700 text-sm font-bold px-3 py-1 rounded-full">
                                    <CheckCircle className="w-4 h-4" /> Verified
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-2 mt-2 text-gray-500">
                            <MapPin className="w-4 h-4" />
                            <span>{listing.location} (Approx. {listing.distance_to_uni})</span>
                        </div>
                    </div>

                    <div className="prose max-w-none">
                        <h3 className="text-lg font-semibold">About this place</h3>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                            {listing.description || 'No description provided.'}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-3">Amenities & Features</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="flex items-center gap-2 text-gray-600 bg-gray-50 p-3 rounded-lg">
                                <Users className="w-5 h-5 text-primary" />
                                <span className="capitalize">{listing.gender} Only</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600 bg-gray-50 p-3 rounded-lg">
                                <Home className="w-5 h-5 text-primary" />
                                <span>{listing.rooms_available} Rooms Left</span>
                            </div>
                            {/* Add dynamic amenities here later */}
                        </div>
                    </div>
                </div>

                {/* Sidebar / Floating Card */}
                <div className="md:col-span-1">
                    <div className="bg-white p-6 rounded-2xl border shadow-sm sticky top-24 space-y-6">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Monthly Rent</p>
                            <div className="flex items-baseline gap-1">
                                <span className="text-3xl font-bold text-primary">K{listing.price}</span>
                                <span className="text-gray-500">/mo</span>
                            </div>
                        </div>

                        <Button onClick={handleWhatsApp} className="w-full bg-green-500 hover:bg-green-600 text-white gap-2 py-3 text-lg">
                            <Phone className="w-5 h-5" /> Chat on WhatsApp
                        </Button>

                        <p className="text-xs text-center text-gray-400">
                            Mention "BoardingHouses Lusaka" when contacting.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
