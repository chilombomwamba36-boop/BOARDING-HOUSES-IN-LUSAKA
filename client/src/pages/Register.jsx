import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { CheckCircle } from 'lucide-react';

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [role, setRole] = useState('student'); // Default role
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { signUp } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setError('');
            setLoading(true);

            // Pass role and full_name in metadata so triggers can handle profile creation
            // Or client-side profile creation if triggers aren't set
            const { error } = await signUp(email, password, { role, full_name: fullName });

            if (error) throw error;

            // Note: Ideally, you'd show a "Check your email" screen, or auto-login if email confirm is off.
            // For MVP, assuming auto-confirm or simple flow:
            navigate('/');
        } catch (err) {
            setError('Failed to create account: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 -mx-4 -mt-8 min-h-[calc(100vh-64px)] justify-center">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg h-fit">
                <div className="text-center">
                    <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Create your account</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Already have an account? <Link to="/login" className="font-medium text-primary hover:text-blue-700">Sign in</Link>
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && <div className="bg-red-50 text-red-500 p-3 rounded text-sm text-center">{error}</div>}

                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <input
                                type="text"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                                placeholder="Full Name"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <input
                                type="password"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                                placeholder="Password (min 6 chars)"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">I am a:</label>
                        <div className="grid grid-cols-2 gap-4">
                            <label
                                className={`cursor-pointer border rounded-lg p-3 flex flex-col items-center justify-center gap-2 transition-all ${role === 'student' ? 'bg-blue-50 border-primary shadow-sm' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
                            >
                                <input
                                    type="radio"
                                    name="role"
                                    value="student"
                                    checked={role === 'student'}
                                    onChange={() => setRole('student')}
                                    className="sr-only"
                                />
                                {role === 'student' && <CheckCircle className="w-6 h-6 text-primary" />}
                                <span className={`font-medium ${role === 'student' ? 'text-primary' : 'text-gray-600'}`}>Student</span>
                            </label>

                            <label
                                className={`cursor-pointer border rounded-lg p-3 flex flex-col items-center justify-center gap-2 transition-all ${role === 'owner' ? 'bg-blue-50 border-primary shadow-sm' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
                            >
                                <input
                                    type="radio"
                                    name="role"
                                    value="owner"
                                    checked={role === 'owner'}
                                    onChange={() => setRole('owner')}
                                    className="sr-only"
                                />
                                {role === 'owner' && <CheckCircle className="w-6 h-6 text-primary" />}
                                <span className={`font-medium ${role === 'owner' ? 'text-primary' : 'text-gray-600'}`}>Boarding Owner</span>
                            </label>
                        </div>
                    </div>

                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </Button>
                </form>
            </div>
        </div>
    );
}
