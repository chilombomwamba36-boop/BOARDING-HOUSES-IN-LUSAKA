import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Upload, DollarSign, BarChart, CheckCircle } from 'lucide-react';

export default function Advertise() {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [adImage, setAdImage] = useState(null); // URL
    const [formData, setFormData] = useState({
        link: '',
        duration_weeks: '1',
    });

    const handleImageUpload = async (e) => {
        try {
            setUploading(true);
            const file = e.target.files[0];
            if (!file) return;

            const fileExt = file.name.split('.').pop();
            const fileName = `ads/${Math.random()}.${fileExt}`;

            // Upload to 'listing-images' bucket for now (or a new 'ads' bucket)
            let { error: uploadError } = await supabase.storage
                .from('listing-images')
                .upload(fileName, file);

            if (uploadError) throw uploadError;

            const { data } = supabase.storage.from('listing-images').getPublicUrl(fileName);
            setAdImage(data.publicUrl);
        } catch (error) {
            alert('Upload failed: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            alert('Please login to submit an ad.');
            return;
        }
        if (!adImage) {
            alert('Please upload an advertisement banner.');
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase
                .from('advertisements')
                .insert([{
                    image_url: adImage,
                    link: formData.link,
                    paid_by_user: user.id,
                    status: 'pending' // Waiting for admin approval/payment
                }]);

            if (error) throw error;
            alert('Ad submitted successfully! Please contact Admin for payment to activate it.');
            setAdImage(null);
            setFormData({ link: '', duration_weeks: '1' });
        } catch (error) {
            alert('Error submitting ad: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto pb-12 space-y-12">
            {/* Hero / Pitch */}
            <div className="text-center space-y-4 py-10 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl px-6">
                <h1 className="text-4xl font-extrabold">Grow Your Business with Us</h1>
                <p className="text-xl max-w-2xl mx-auto text-blue-100">
                    Reach thousands of students and property owners in Lusaka.
                    Place your banner where it matters most.
                </p>
                <div className="flex justify-center gap-4 pt-4">
                    <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                        <BarChart className="w-5 h-5 text-yellow-400" />
                        <span>High Visibility</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                        <DollarSign className="w-5 h-5 text-green-400" />
                        <span>Affordable Rates</span>
                    </div>
                </div>
            </div>

            {/* Pricing */}
            <div className="grid md:grid-cols-3 gap-6">
                {/* Card 1 */}
                <div className="bg-white p-6 rounded-xl shadow-sm border text-center space-y-4">
                    <h3 className="font-bold text-gray-500">Weekly</h3>
                    <div className="text-3xl font-bold text-gray-900">K50<span className="text-sm font-normal text-gray-400">/week</span></div>
                    <ul className="text-sm space-y-2 text-gray-600">
                        <li>Homepage Banner</li>
                        <li>Analytics Report</li>
                        <li>24/7 Support</li>
                    </ul>
                </div>
                {/* Card 2 */}
                <div className="bg-white p-6 rounded-xl shadow-md border-2 border-primary text-center space-y-4 relative">
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs px-3 py-1 rounded-full uppercase font-bold tracking-wide">Popular</span>
                    <h3 className="font-bold text-gray-500">Monthly</h3>
                    <div className="text-3xl font-bold text-gray-900">K180<span className="text-sm font-normal text-gray-400">/mo</span></div>
                    <ul className="text-sm space-y-2 text-gray-600">
                        <li>Homepage Banner</li>
                        <li>Detail Pages Sidebar</li>
                        <li>Analytics Report</li>
                        <li>Priority Placement</li>
                    </ul>
                </div>
                {/* Card 3 */}
                <div className="bg-white p-6 rounded-xl shadow-sm border text-center space-y-4">
                    <h3 className="font-bold text-gray-500">Termly</h3>
                    <div className="text-3xl font-bold text-gray-900">K500<span className="text-sm font-normal text-gray-400">/term</span></div>
                    <ul className="text-sm space-y-2 text-gray-600">
                        <li>All Placements</li>
                        <li>Social Media Shoutout</li>
                        <li>Dedicated Account Manager</li>
                    </ul>
                </div>
            </div>

            {/* Submission Form */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Submit Your Ad</h2>

                {!user ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500 mb-4">You need to be logged in to submit an advertisement.</p>
                        <Button onClick={() => window.location.href = '/login'}>Login to Start</Button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Upload Banner Info</label>
                            <p className="text-xs text-gray-500 mb-2">Recommended size: 728x90px or 1200x400px</p>
                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 hover:border-primary">
                                {adImage ? (
                                    <img src={adImage} alt="Preview" className="h-full object-contain" />
                                ) : (
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <Upload className="w-8 h-8 text-gray-400 mb-2" />
                                        <p className="text-sm text-gray-500">{uploading ? 'Uploading...' : 'Click to upload image'}</p>
                                    </div>
                                )}
                                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={uploading} />
                            </label>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Target Link (Optional)</label>
                            <input
                                type="url"
                                placeholder="https://yourwebsite.com"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary focus:border-primary sm:text-sm"
                                value={formData.link}
                                onChange={e => setFormData({ ...formData, link: e.target.value })}
                            />
                        </div>

                        <Button type="submit" disabled={loading || !adImage} className="w-full">
                            {loading ? 'Submitting...' : 'Submit Review Request'}
                        </Button>
                        <p className="text-xs text-center text-gray-500">
                            * Payment instructions will be sent after submission review.
                        </p>
                    </form>
                )}
            </div>
        </div>
    )
}
