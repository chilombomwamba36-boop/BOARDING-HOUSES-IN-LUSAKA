import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { FolderPlus, Edit, Trash2, AlertCircle } from 'lucide-react';

export default function OwnerDashboard() {
    const { user } = useAuth();
    const [myListings, setMyListings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) fetchMyListings();
    }, [user]);

    async function fetchMyListings() {
        try {
            setLoading(true);
            // Ensure URL is present
            if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL.includes('YOUR_SUPABASE')) {
                setLoading(false);
                return; // Stay in loading or show error? For now just empty.
            }

            const { data, error } = await supabase
                .from('boarding_houses')
                .select('*')
                .eq('owner_id', user.id);

            if (error) throw error;
            setMyListings(data || []);
        } catch (err) {
            console.warn('Error fetching own listings:', err.message);
            // Mock data for demo
            if (err.message.includes('URL missing') || err.message.includes('fetch')) {
                setMyListings([
                    { id: '1', name: 'My Sample Lodge', compound: 'Marshlands', monthly_rent: 1500, verified: false, status: 'pending' },
                ]);
            }
        } finally {
            setLoading(false);
        }
    }

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this listing?')) return;

        try {
            const { error } = await supabase.from('boarding_houses').delete().eq('id', id);
            if (error) throw error;
            setMyListings(myListings.filter(l => l.id !== id));
        } catch (error) {
            alert('Error deleting: ' + error.message);
        }
    };

}
