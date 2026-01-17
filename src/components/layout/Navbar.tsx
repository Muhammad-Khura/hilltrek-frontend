"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Menu, X, User, LayoutDashboard, LogOut, Compass } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

export default function Navbar() {
    const { settings } = useSiteSettings();
    const [isOpen, setIsOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const router = useRouter();

    useEffect(() => {
        // ... existing useEffect
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);

        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');
        setIsLoggedIn(!!token);
        if (user) {
            try {
                const userData = JSON.parse(user);
                setIsAdmin(userData.role === 'admin');
            } catch (e) {
                console.error("Failed to parse user data", e);
            }
        }

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSignOut = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setIsLoggedIn(false);
        router.push('/');
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-4" : "py-6"
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`glass rounded-[2rem] px-8 flex justify-between h-20 items-center shadow-premium transition-all duration-500 ${scrolled ? "border-white/10" : "bg-transparent border-transparent"
                    }`}>
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="flex items-center gap-4 group">
                            <div className="relative">
                                <img src={settings.logo_url || "/logo.png"} alt="Hilltrek Logo" className="w-12 h-12 object-contain relative z-10" />
                            </div>
                            <span className="text-xl font-bold text-white hidden sm:block">
                                {settings.site_name || "HillTrek"}
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex space-x-8 items-center">
                        <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Home</Link>
                        <Link href="/destinations" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Destinations</Link>
                        <Link href="/tours" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Tours</Link>
                        <Link href="/custom-booking" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Custom Booking</Link>
                        <Link href="/gallery" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Gallery</Link>
                        <Link href="/blog" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Blog</Link>
                        <Link href="/about" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">About Us</Link>
                        <Link href="/contact" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Contact</Link>

                        <div className="h-4 w-px bg-white/10 mx-2"></div>

                        {isLoggedIn ? (
                            <div className="flex items-center gap-4">
                                {isAdmin && (
                                    <Link href="/admin" className="flex items-center gap-2 text-xs font-bold text-primary hover:text-white transition-colors border border-primary/20 px-4 py-2 rounded-lg bg-primary/5">
                                        <LayoutDashboard size={14} />
                                        Admin Panel
                                    </Link>
                                )}
                                <Link href="/dashboard" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all border border-white/10 group">
                                    <User size={18} className="text-white" />
                                </Link>
                                <button
                                    onClick={handleSignOut}
                                    className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-all border border-red-500/10"
                                    title="Sign Out"
                                >
                                    <LogOut size={18} />
                                </button>
                            </div>
                        ) : (
                            <Link href="/login" className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-orange transition-transform active:scale-95">
                                Login / Sign Up
                            </Link>
                        )}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-3 text-white hover:bg-white/5 rounded-xl transition-all border border-white/10"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden fixed inset-0 z-40 bg-[#0f172a]/95 backdrop-blur-xl transition-all duration-500 ${isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
                }`}>
                <div className="flex flex-col items-center justify-center h-full space-y-8 px-8">
                    <button onClick={() => setIsOpen(false)} className="absolute top-10 right-10 text-white/50 border border-white/10 p-3 rounded-full hover:bg-white/5"><X size={24} /></button>

                    <Link onClick={() => setIsOpen(false)} href="/" className="text-xl font-bold text-white">Home</Link>
                    <Link onClick={() => setIsOpen(false)} href="/destinations" className="text-xl font-bold text-white">Destinations</Link>
                    <Link onClick={() => setIsOpen(false)} href="/tours" className="text-xl font-bold text-white">Tours</Link>
                    <Link onClick={() => setIsOpen(false)} href="/custom-booking" className="text-xl font-bold text-white">Custom Booking</Link>
                    <Link onClick={() => setIsOpen(false)} href="/gallery" className="text-xl font-bold text-white">Gallery</Link>
                    <Link onClick={() => setIsOpen(false)} href="/blog" className="text-xl font-bold text-white">Blog</Link>
                    <Link onClick={() => setIsOpen(false)} href="/about" className="text-xl font-bold text-white">About Us</Link>
                    <Link onClick={() => setIsOpen(false)} href="/contact" className="text-xl font-bold text-white">Contact</Link>

                    <div className="w-20 h-px bg-white/10"></div>

                    {isLoggedIn ? (
                        <div className="flex flex-col items-center gap-6 w-full">
                            <Link onClick={() => setIsOpen(false)} href="/dashboard" className="text-white font-bold">Dashboard</Link>
                            <button onClick={handleSignOut} className="text-red-400 font-bold flex items-center gap-2">
                                <LogOut size={16} /> Sign Out
                            </button>
                        </div>
                    ) : (
                        <Link onClick={() => setIsOpen(false)} href="/login" className="w-full max-w-xs bg-primary text-white text-center py-4 rounded-xl font-bold shadow-lg">Login</Link>
                    )}
                </div>
            </div>
        </nav>
    );
}


