import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { ArrowLeft, Upload, X } from 'lucide-react';

export default function AddListing() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [universities, setUniversities] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [photos, setPhotos] = useState([]); // Array of strings (URLs)

    const [formData, setFormData] = useState({
        name: '',
        location: '',
        university_id: '',
        distance_to_uni: '',
        price: '',
        gender: 'mixed',
        description: '',
        contact_number: '',
        rooms_available: 1
    });

    useEffect(() => {
        // Fetch unis for dropdown
        const fetchUnis = async () => {
            try {
                const { data } = await supabase.from('universities').select('id, name');
                if (data) setUniversities(data);
            } catch (e) {
                console.error('Err fetching unis', e);
            }
        };
        fetchUnis();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = async (e) => {
        try {
            setUploading(true);
            const files = e.target.files;
            if (!files || files.length === 0) return;

            const uploadedUrls = [];

            for (const file of files) {
                const fileExt = file.name.split('.').pop();
                const fileName = `${Math.random()}.${fileExt}`;
                const filePath = `${user.id}/${fileName}`;

                // Only works if Storage bucket 'listing-images' exists. 
                // We will assume user needs to create it or we handle error.
                let { error: uploadError } = await supabase.storage
                    .from('listing-images')
                    .upload(filePath, file);

                if (uploadError) {
                    // Fallback for demo if bucket doesn't exist: use a placeholder
                    console.warn('Upload failed (Bucket likely missing), using mock.', uploadError);
                    alert("Upload failed: Ensure 'listing-images' bucket exists in Supabase Storage. Using placeholder.");
                    uploadedUrls.push('https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000');
                } else {
                    const { data } = supabase.storage.from('listing-images').getPublicUrl(filePath);
                    uploadedUrls.push(data.publicUrl);
                }
            }
            setPhotos(prev => [...prev, ...uploadedUrls]);

        } catch (error) {
            alert('Error uploading: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    const removePhoto = (index) => {
        setPhotos(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Create Listing
            const { data: listing, error } = await supabase
                .from('boarding_houses')
                .insert([{
                    ...formData,
                    owner_id: user.id,
                    is_verified: false
                }])
                .select()
                .single();

            if (error) throw error;

            // 2. Add Photos
            if (photos.length > 0) {
                const photoInserts = photos.map(url => ({
                    boarding_house_id: listing.id,
                    url: url
                }));
                const { error: pError } = await supabase.from('boarding_house_photos').insert(photoInserts);
                if (pError) console.error('Error saving photos', pError);
            }

            navigate('/owner');
        } catch (error) {
            console.error('Error creating listing:', error);
            alert('Failed to create listing: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6 pb-12">
            <button onClick={() => navigate('/owner')} className="flex items-center text-sm text-gray-500 hover:text-gray-900">
                <ArrowLeft className="w-4 h-4 mr-1" /> Cancel
            </button>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Add New Listing</h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Boarding House Name</label>
                            <input required name="name" onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary focus:border-primary sm:text-sm" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">University</label>
                            <select required name="university_id" onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary focus:border-primary sm:text-sm">
                                <option value="">Select University</option>
                                {universities.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Distance from Uni</label>
                            <input required name="distance_to_uni" placeholder="e.g. 500m" onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary focus:border-primary sm:text-sm" />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Location / Compound</label>
                            <input required name="location" onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary focus:border-primary sm:text-sm" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Monthly Rent (ZMW)</label>
                            <input required type="number" name="price" onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary focus:border-primary sm:text-sm" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">WhatsApp Number</label>
                            <input required type="tel" name="contact_number" placeholder="26097..." onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary focus:border-primary sm:text-sm" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Gender</label>
                            <select name="gender" onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary focus:border-primary sm:text-sm">
                                <option value="mixed">Mixed</option>
                                <option value="male">Male Only</option>
                                <option value="female">Female Only</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Rooms Available</label>
                            <input required type="number" name="rooms_available" defaultValue={1} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary focus:border-primary sm:text-sm" />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Photos</label>
                            <div className="flex flex-wrap gap-4 mb-3">
                                {photos.map((url, idx) => (
                                    <div key={idx} className="relative w-24 h-24 rounded-lg overflow-hidden border">
                                        <img src={url} alt="Uploaded" className="w-full h-full object-cover" />
                                        <button type="button" onClick={() => removePhoto(idx)} className="absolute top-0 right-0 p-1 bg-red-600 text-white rounded-bl-lg">
                                            <X className="w-3 h-3" />
                                        </button>
                                    </div>
                                ))}
                                <label className="w-24 h-24 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary hover:bg-gray-50 transition-colors">
                                    <Upload className="w-6 h-6 text-gray-400" />
                                    <span className="text-xs text-gray-500 mt-1">{uploading ? '...' : 'Add'}</span>
                                    <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                                </label>
                            </div>
                            <p className="text-xs text-gray-500">Supported types: JPG, PNG. Max 5MB per file. (Requires 'listing-images' bucket)</p>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea name="description" rows={3} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary focus:border-primary sm:text-sm" />
                        </div>
                    </div>

                    <div className="flex justify-end pt-5">
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Submitting...' : 'Submit listing for Review'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
