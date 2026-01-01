import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { ListingCard } from '../components/ListingCard';
import { Filter, Search } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const MOCK_LISTINGS = [
    { id: '1', name: 'Sunshine Student Lodge', university_id: '1', location: 'Marshlands', price: 1500, gender: 'female', rooms_available: 2, is_verified: true, is_featured: true, is_pro: true, distance_to_uni: '500m', photos: [{ url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000' }] },
    { id: '2', name: 'Scholars Haven', university_id: '1', location: 'Kalingalinga', price: 900, gender: 'male', rooms_available: 5, is_verified: true, is_featured: false, is_pro: false, distance_to_uni: '1.2km', photos: [{ url: 'https://images.unsplash.com/photo-1596276020587-8044fe049813?auto=format&fit=crop&q=80&w=1000' }] },
    { id: '3', name: 'UniStay Complex', university_id: '2', location: 'Rhodes Park', price: 2500, gender: 'mixed', rooms_available: 1, is_verified: false, is_featured: false, is_pro: false, distance_to_uni: '200m', photos: [{ url: 'https://images.unsplash.com/photo-1512918760532-3ed4659018b7?auto=format&fit=crop&q=80&w=1000' }] },
    { id: '4', name: 'Elite Hostels', university_id: '1', location: 'Handsworth', price: 1800, gender: 'female', rooms_available: 3, is_verified: true, is_featured: true, is_pro: true, distance_to_uni: '800m', photos: [{ url: 'https://images.unsplash.com/photo-1628563694622-5a76953c005e?auto=format&fit=crop&q=80&w=1000' }] },
];

export default function Listings() {
    const [searchParams] = useSearchParams();
    const universityId = searchParams.get('university');

    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [useMock, setUseMock] = useState(false);

    useEffect(() => {
        fetchListings();
    }, [universityId]);

    async function fetchListings() {
        try {
            setLoading(true);
            setError(null);

            // Early exit to mock if setup known incomplete
            if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL.includes('YOUR_SUPABASE')) {
                throw new Error('Supabase URL missing');
            }

            let query = supabase
                .from('boarding_houses')
                .select(`
          *,
          photos:boarding_house_photos(url)
        `)
                .eq('is_verified', true); // Only verified per requirements

            if (universityId) {
                query = query.eq('university_id', universityId);
            }

            const { data, error } = await query;

            if (error) throw error;

            setListings(data || []);
            setUseMock(false);
        } catch (err) {
            console.warn('Using mock listings:', err.message);
            setUseMock(true);

            // Filter mock data
            const mockData = universityId
                ? MOCK_LISTINGS.filter(l => l.university_id === universityId)
                : MOCK_LISTINGS;
            setListings(mockData);

            if (!err.message.includes('URL missing') && !err.message.includes('Failed to fetch')) {
                // setError('Live data unavailable. Showing demo listings.');
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-6">
            {/* Header / Filter Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {universityId ? 'Boarding Houses Near Campus' : 'All Boarding Houses'}
                    </h1>
                    <p className="text-sm text-gray-500">
                        {listings.length} verified places found
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="gap-2">
                        <Filter className="w-4 h-4" /> Filter
                    </Button>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-full md:w-64"
                        />
                    </div>
                </div>
            </div>

            {/* Warnings */}
            {useMock && (
                <div className="bg-blue-50 text-blue-800 px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                    <span>ℹ️ Demo Mode: Showing sample data until database is connected.</span>
                </div>
            )}

            {/* Grid */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => <div key={i} className="h-96 bg-gray-100 rounded-xl animate-pulse" />)}
                </div>
            ) : listings.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {listings.map(listing => (
                        <ListingCard key={listing.id} listing={listing} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900">No boarding houses found</h3>
                    <p className="text-gray-500">Try changing your filters or university selection.</p>
                    <div className="mt-4">
                        <Link to="/" className="text-primary hover:underline">View all universities</Link>
                    </div>
                </div>
            )}
        </div>
    );
}
