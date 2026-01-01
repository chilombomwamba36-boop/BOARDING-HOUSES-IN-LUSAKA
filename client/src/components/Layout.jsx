import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, User, Zap, LogOut, Home, Search, Heart, Briefcase } from 'lucide-react';
import { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

const Layout = () => {
    const { user, role, signOut } = useAuth();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isHome = location.pathname === '/';

    const navLinks = [
        { name: 'Home', path: '/', icon: <Home className="w-5 h-5" /> },
        { name: 'Explore', path: '/listings', icon: <Search className="w-5 h-5" /> },
        { name: 'Unis', path: '/universities', icon: <Briefcase className="w-5 h-5" /> },
        { name: 'Promo', path: '/advertise', icon: <Zap className="w-5 h-5" /> }
    ];

    return (
        <div className="min-h-screen flex flex-col bg-[#F9FAFB] safe-area-inset">
            {/* STICKY HEADER - Hidden on mobile home to feel more "app-like" */}
            <header
                className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 pt-[env(safe-area-inset-top)] ${scrolled
                    ? 'bg-white/80 backdrop-blur-lg border-b shadow-sm py-4'
                    : isHome ? 'bg-transparent py-6 md:bg-transparent' : 'bg-white py-6 border-b'
                    } ${isHome ? 'hidden md:block' : 'block'}`}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3">
                        <img
                            src={logo}
                            alt="Boarding Houses Lusaka"
                            className="h-10 md:h-12 w-auto transition-all"
                        />
                        <span className={`text-xl font-black Montserrat tracking-tighter hidden sm:block ${!scrolled && isHome ? 'text-white' : 'text-[#1E3A8A]'}`}>
                            Boarding<span className="text-[#F97316]">Houses</span>
                        </span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`text-sm font-black uppercase tracking-widest transition-colors ${!scrolled && isHome ? 'text-gray-200 hover:text-white' : 'text-gray-500 hover:text-[#1E3A8A]'
                                    } ${location.pathname === link.path ? 'text-[#F97316] !important' : ''}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-6 pl-6 border-l border-gray-200">
                                {role === 'owner' && (
                                    <Link to="/owner" className="flex items-center gap-2 text-sm font-black text-[#F97316] hover:scale-105 transition-transform">
                                        <Zap className="w-4 h-4 fill-current" /> DASHBOARD
                                    </Link>
                                )}
                                <button onClick={signOut} className="p-2 rounded-xl bg-gray-100 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className={`px-8 py-3 rounded-2xl font-black text-sm transition-all transform hover:scale-105 active:scale-95 ${!scrolled && isHome
                                    ? 'bg-white text-[#1E3A8A] hover:shadow-2xl shadow-white/20'
                                    : 'bg-[#1E3A8A] text-white hover:shadow-2xl shadow-blue-900/20'
                                    }`}
                            >
                                LOGIN
                            </Link>
                        )}
                        <button className="md:hidden p-2 rounded-xl bg-gray-100">
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </header>

            {/* MAIN CONTENT */}
            <main className={`flex-1 ${isHome ? '' : 'pt-24 md:pt-32'} pb-24 md:pb-0`}>
                <Outlet />
            </main>

            {/* MOBILE BOTTOM NAVIGATION */}
            <nav className="md:hidden fixed bottom-6 left-6 right-6 h-16 bg-[#111827]/90 backdrop-blur-xl rounded-[2rem] border border-white/10 shadow-2xl z-[100] flex items-center justify-around px-4">
                {navLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={`flex flex-col items-center gap-1 transition-all ${location.pathname === link.path ? 'text-[#F97316] scale-110' : 'text-gray-400'
                            }`}
                    >
                        {link.icon}
                        <span className="text-[10px] font-bold uppercase tracking-tighter">{link.name}</span>
                    </Link>
                ))}
                {user ? (
                    <Link
                        to={role === 'owner' ? '/owner' : role === 'admin' ? '/admin' : '/profile'}
                        className={`flex flex-col items-center gap-1 ${location.pathname.startsWith('/owner') ? 'text-[#F97316]' : 'text-gray-400'}`}
                    >
                        <User className="w-5 h-5" />
                        <span className="text-[10px] font-bold uppercase tracking-tighter">Account</span>
                    </Link>
                ) : (
                    <Link to="/login" className="flex flex-col items-center gap-1 text-gray-400">
                        <User className="w-5 h-5" />
                        <span className="text-[10px] font-bold uppercase tracking-tighter">Login</span>
                    </Link>
                )}
            </nav>
        </div>
    );
};

export default Layout;
