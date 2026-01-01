import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Link } from 'react-router-dom';
import { School, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';

export default function Universities() {
    const [universities, setUniversities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUnis = async () => {
            try {
                const { data, error } = await supabase.from('universities').select('*');
                if (error) throw error;
                setUniversities(data || []);
            } catch (err) {
                console.error('Error:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchUnis();
    }, []);

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-12">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-gray-900">Universities in Lusaka</h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Browse boarding houses by university. Select your institution to find the closest and most convenient accommodation.
                </p>
            </div>

            {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => <div key={i} className="h-48 bg-gray-100 rounded-xl animate-pulse" />)}
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {universities.map(uni => (
                        <Link key={uni.id} to={`/listings?university=${uni.id}`} className="group block">
                            <Card className="h-full hover:shadow-lg transition-all border-gray-200 hover:border-primary/30">
                                <div className="aspect-[16/9] w-full bg-gray-50 overflow-hidden relative">
                                    {uni.image_url ? (
                                        <img src={uni.image_url} alt={uni.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                                            <School className="w-16 h-16" />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                                </div>
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-xl text-gray-900 group-hover:text-primary mb-2 line-clamp-1">{uni.name}</h3>
                                    <p className="text-sm text-gray-500 mb-4">{uni.location}</p>
                                    <div className="flex items-center text-primary font-medium text-sm">
                                        View Boarding Houses <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
