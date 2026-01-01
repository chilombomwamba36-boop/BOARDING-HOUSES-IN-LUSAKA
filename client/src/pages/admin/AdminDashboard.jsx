import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Button } from '../../components/ui/Button';
import { CheckCircle, XCircle, ShieldCheck, MapPin } from 'lucide-react';

export default function AdminDashboard() {
    const [unverifiedListings, setUnverifiedListings] = useState([]);
    const [universities, setUniversities] = useState([]);
    const [activeTab, setActiveTab] = useState('listings'); // 'listings' | 'universities'

    useEffect(() => {
        fetchUnverifiedListings();
        fetchUniversities();
    }, []);

    async function fetchUnverifiedListings() {
        try {
            if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL.includes('YOUR_SUPABASE')) return;
            const { data } = await supabase.from('boarding_houses').select('*').eq('is_verified', false);
            setUnverifiedListings(data || []);
        } catch (e) {
            console.error(e);
        }
    }

    async function fetchUniversities() {
        try {
            if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL.includes('YOUR_SUPABASE')) return;
            const { data } = await supabase.from('universities').select('*');
            setUniversities(data || []);
        } catch (e) {
            console.error(e);
        }
    }

    const handleVerify = async (id, status) => {
        try {
            if (status === 'approve') {
                await supabase.from('boarding_houses').update({ is_verified: true }).eq('id', id);
                setUnverifiedListings(prev => prev.filter(l => l.id !== id));
            } else {
                // Reject - maybe delete or mark rejected
                if (confirm('Reject and delete this listing?')) {
                    await supabase.from('boarding_houses').delete().eq('id', id);
                    setUnverifiedListings(prev => prev.filter(l => l.id !== id));
                }
            }
        } catch (error) {
            alert('Action failed: ' + error.message);
        }
    };

    const handleAddUniversity = async (e) => {
        e.preventDefault();
        const name = prompt('University Name:');
        const location = prompt('Location:');
        if (name && location) {
            await supabase.from('universities').insert([{ name, location }]);
            fetchUniversities();
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                    <ShieldCheck className="w-8 h-8 text-primary" /> Admin Portal
                </h1>
            </div>

            <div className="flex gap-4 border-b">
                <button
                    onClick={() => setActiveTab('listings')}
                    className={`pb-3 px-4 font-medium transition-colors ${activeTab === 'listings' ? 'text-primary border-b-2 border-primary' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    Pending Verifications ({unverifiedListings.length})
                </button>
                <button
                    onClick={() => setActiveTab('universities')}
                    className={`pb-3 px-4 font-medium transition-colors ${activeTab === 'universities' ? 'text-primary border-b-2 border-primary' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    Manage Universities
                </button>
            </div>

            {activeTab === 'listings' && (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {unverifiedListings.length === 0 ? (
                        <div className="p-12 text-center text-gray-500">All caught up! No pending verifications.</div>
                    ) : (
                        <ul className="divide-y divide-gray-100">
                            {unverifiedListings.map(listing => (
                                <li key={listing.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">{listing.name}</h3>
                                        <div className="text-sm text-gray-500 flex gap-4 mt-1">
                                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {listing.location}</span>
                                            <span>K{listing.price}</span>
                                            <span>{listing.gender}</span>
                                            <span>0{listing.contact_number}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Button onClick={() => handleVerify(listing.id, 'reject')} variant="danger" size="sm" className="bg-red-50 text-red-600 hover:bg-red-100 border-none ring-0">
                                            <XCircle className="w-5 h-5 mr-1" /> Reject
                                        </Button>
                                        <Button onClick={() => handleVerify(listing.id, 'approve')} size="sm" className="bg-green-600 hover:bg-green-700">
                                            <CheckCircle className="w-5 h-5 mr-1" /> Verify
                                        </Button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}

            {activeTab === 'universities' && (
                <div className="space-y-4">
                    <Button onClick={handleAddUniversity}>Add University</Button>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {universities.map(uni => (
                            <div key={uni.id} className="p-4 bg-white border rounded-lg shadow-sm flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold">{uni.name}</h4>
                                    <p className="text-sm text-gray-500">{uni.location}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
