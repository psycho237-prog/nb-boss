"use client";

import React, { useState } from 'react';
import { useCMS } from '../lib/useCMS';
import { EditableText, EditableImage } from './Editable';

const LandingPageLayout: React.FC<{ adminMode?: boolean }> = ({ adminMode = false }) => {
    const { content, isEditMode, setIsEditMode, updateContent } = useCMS();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Sync adminMode with isEditMode
    React.useEffect(() => {
        if (adminMode) setIsEditMode(true);
    }, [adminMode, setIsEditMode]);

    const navItems = [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#about' },
        { label: 'Services', href: '#services' },
    ];

    return (
        <div className={`min-h-screen bg-[#121212] text-white font-sans ${isEditMode ? 'edit-mode' : 'view-mode'}`}>
            {/* Navbar */}
            <header className="fixed w-full top-0 z-50 bg-[#121212]/80 backdrop-blur-md border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="text-2xl font-bold text-yellow-500">
                        <EditableText id="navLogo" content={content.navLogo} isEditMode={isEditMode} onSave={updateContent} tag="span" />
                    </div>

                    <nav className="hidden md:block">
                        <ul className="flex items-center gap-8">
                            {navItems.map((item) => (
                                <li key={item.label}>
                                    <a href={item.href} className="hover:text-yellow-500 transition-colors font-medium">{item.label}</a>
                                </li>
                            ))}
                            <li>
                                <a href="#contact" className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-md font-semibold transition-all hover:-translate-y-1 hover:shadow-lg">Contact</a>
                            </li>
                        </ul>
                    </nav>

                    <button className="md:hidden text-2xl" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? '✕' : '☰'}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <nav className="md:hidden bg-[#121212] border-b border-white/10 p-6">
                        <ul className="flex flex-col gap-4">
                            {navItems.map((item) => (
                                <li key={item.label}>
                                    <a href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="block py-2 hover:text-yellow-500">{item.label}</a>
                                </li>
                            ))}
                            <li>
                                <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block py-3 bg-teal-600 text-center rounded-md">Contact</a>
                            </li>
                        </ul>
                    </nav>
                )}
            </header>

            <main className="pt-24">
                {/* Hero Section */}
                <section id="home" className="py-20 bg-gradient-to-br from-[#121212] to-[#1a2a2a]">
                    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8 text-center md:text-left">
                            <EditableText id="heroTitle" content={content.heroTitle} isEditMode={isEditMode} onSave={updateContent} tag="h1" className="text-4xl md:text-6xl font-bold leading-tight" />
                            <EditableText id="heroSubtitle" content={content.heroSubtitle} isEditMode={isEditMode} onSave={updateContent} tag="p" className="text-lg md:text-xl text-gray-400 max-w-lg" />
                            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                <a href="#services" className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-md font-bold transition-all hover:-translate-y-1">Partner with us</a>
                                <a href="#about" className="border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-md font-bold transition-all">Learn More</a>
                            </div>
                        </div>
                        <div className="rounded-2xl overflow-hidden shadow-2xl">
                            <EditableImage id="heroImg" src={content.heroImg} isEditMode={isEditMode} onSave={updateContent} className="aspect-video md:aspect-[4/3]" />
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section id="about" className="py-20 bg-[#1e1e1e]">
                    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                        <div className="rounded-2xl overflow-hidden shadow-xl order-2 md:order-1">
                            <EditableImage id="aboutImg" src={content.aboutImg} isEditMode={isEditMode} onSave={updateContent} className="aspect-square md:aspect-[4/5]" />
                        </div>
                        <div className="space-y-6 order-1 md:order-2">
                            <h2 className="text-3xl md:text-4xl font-bold relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-16 after:h-1 after:bg-yellow-500">About NB BOSS</h2>
                            <EditableText id="aboutP1" content={content.aboutP1} isEditMode={isEditMode} onSave={updateContent} className="text-gray-400 text-lg" />
                            <EditableText id="aboutP2" content={content.aboutP2} isEditMode={isEditMode} onSave={updateContent} className="text-gray-400 text-lg" />
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section id="services" className="py-20">
                    <div className="max-w-7xl mx-auto px-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-16 after:h-1 after:bg-yellow-500">Our Services</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[1, 2, 3].map((num) => (
                                <div key={num} className="bg-white/5 backdrop-blur-lg p-10 rounded-2xl border border-white/10 hover:border-yellow-500/50 transition-all group">
                                    <div className="text-4xl mb-6">{num === 1 ? '🔍' : num === 2 ? '⚙️' : '📈'}</div>
                                    <EditableText id={`service${num}Title` as keyof CMSContent} content={content[`service${num}Title` as keyof CMSContent] as string} isEditMode={isEditMode} onSave={updateContent} tag="h3" className="text-xl font-bold mb-4" />
                                    <EditableText id={`service${num}Desc` as keyof CMSContent} content={content[`service${num}Desc` as keyof CMSContent] as string} isEditMode={isEditMode} onSave={updateContent} tag="p" className="text-gray-400" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Gallery Section */}
                <section id="gallery" className="py-20 bg-[#1e1e1e]">
                    <div className="max-w-7xl mx-auto px-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-16 after:h-1 after:bg-yellow-500">Image Gallery</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {content.gallery.map((img, idx) => (
                                <div key={idx} className="rounded-lg overflow-hidden h-64 grayscale hover:grayscale-0 transition-all duration-500">
                                    <EditableImage
                                        id={`gallery` as any}
                                        src={img}
                                        isEditMode={isEditMode}
                                        onSave={(id, val) => {
                                            const newGallery = [...content.gallery];
                                            newGallery[idx] = val;
                                            updateContent('gallery', newGallery);
                                        }}
                                        className="h-full w-full"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-20">
                    <div className="max-w-7xl mx-auto px-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-16 after:h-1 after:bg-yellow-500">Contact Us</h2>
                        <div className="grid md:grid-cols-2 gap-16">
                            <div className="space-y-8">
                                <EditableText id="contactIntro" content={content.contactIntro} isEditMode={isEditMode} onSave={updateContent} className="text-gray-400 text-lg" />
                                <ul className="space-y-4">
                                    <li className="flex items-center gap-4 text-lg">
                                        <span className="text-yellow-500">📧</span>
                                        <EditableText id="contactEmail" content={content.contactEmail} isEditMode={isEditMode} onSave={updateContent} tag="span" />
                                    </li>
                                    <li className="flex items-center gap-4 text-lg">
                                        <span className="text-yellow-500">📞</span>
                                        <EditableText id="contactPhone" content={content.contactPhone} isEditMode={isEditMode} onSave={updateContent} tag="span" />
                                    </li>
                                    <li className="flex items-center gap-4 text-lg">
                                        <span className="text-yellow-500">📍</span>
                                        <EditableText id="contactAddress" content={content.contactAddress} isEditMode={isEditMode} onSave={updateContent} tag="span" />
                                    </li>
                                </ul>
                            </div>
                            <form className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10 space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <input type="text" placeholder="Name" className="w-full bg-[#121212] border border-white/10 p-4 rounded-lg focus:border-yellow-500 outline-none transition-all" />
                                <input type="email" placeholder="Email" className="w-full bg-[#121212] border border-white/10 p-4 rounded-lg focus:border-yellow-500 outline-none transition-all" />
                                <textarea placeholder="Message" rows={5} className="w-full bg-[#121212] border border-white/10 p-4 rounded-lg focus:border-yellow-500 outline-none transition-all resize-none"></textarea>
                                <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-4 rounded-lg font-bold text-lg transition-all hover:shadow-lg">Send Message</button>
                            </form>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="py-12 border-t border-white/10 text-center">
                <div className="max-w-7xl mx-auto px-6">
                    <EditableText id="footerText" content={content.footerText} isEditMode={isEditMode} onSave={updateContent} tag="p" className="text-gray-500" />
                </div>
            </footer>

            {/* Admin Controls Floating Toolbar (Only if adminMode is true) */}
            {adminMode && (
                <div className="fixed bottom-10 right-10 z-[100] flex flex-col gap-4">
                    <button
                        onClick={() => setIsEditMode(!isEditMode)}
                        className={`px-8 py-3 rounded-full font-bold shadow-2xl transition-all ${isEditMode ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-yellow-500 hover:bg-yellow-600 text-black'}`}
                    >
                        {isEditMode ? 'Exit Edit Mode' : 'Enter Edit Mode'}
                    </button>
                </div>
            )}
        </div>
    );
};

export default LandingPageLayout;
