"use client";

import { useState, useEffect } from 'react';
import { Container } from './Container';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import logoColor from '@/core/assets/brand/logo-f-union-2027@4x.png';
import logoWhite from '@/core/assets/brand/logo-f-union-2027-blanc@4x.png';
import { NewsletterSignupButton } from '@/features/newsletter/components/NewsletterSignupButton';

export const Navbar = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isDarkBackground = pathname === '/' && !isScrolled;
  const navigationTextColor = isDarkBackground ? 'text-white/90' : 'text-[#0d1f36]';


  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 z-50 w-full border-b py-3 transition-all duration-300 ${
        isDarkBackground
          ? 'border-white/10 bg-white/10 backdrop-blur-md'
          : 'border-gray-200 bg-white/90 shadow-lg backdrop-blur-xl'
      }`}>

        <Container className="flex items-center justify-between relative">
          <Link href="/" className="font-bold text-2xl flex items-center gap-2">
            <Image
              src={isDarkBackground ? logoWhite : logoColor}
              alt="F-UNION Africa Summit 2027"
              preload
              className="h-12 w-40 object-contain transition-all duration-300"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 text-[15px] font-semibold">
            <Link href="#programme" className={`${navigationTextColor} hover:text-gray-600 transition-colors uppercase tracking-wide`}>Programme</Link>
            <Link href="/recrutement" className={`${navigationTextColor} hover:text-gray-600 transition-colors uppercase tracking-wide`}>Rejoignez-Nous</Link>
            <Link href="#contact" className={`${navigationTextColor} hover:text-gray-600 transition-colors uppercase tracking-wide`}>Contact</Link>
            <Link href="/communique-presse" className={`${navigationTextColor} hover:text-gray-600 transition-colors uppercase tracking-wide`}>Presse</Link>
          </div>

          <div className="flex items-center gap-4">
            {/* Desktop Button*/}
            <div className="hidden lg:block">
              <NewsletterSignupButton variant="pinkOutline">
                Être informée de l’ouverture
              </NewsletterSignupButton>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden">
              <button
                className={`flex min-h-11 min-w-11 items-center justify-center p-2 transition-colors focus:outline-none ${
                  isDarkBackground ? 'text-white/90 hover:text-white' : 'text-fu-navy hover:text-fu-purple'
                }`}
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#845ec2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
        </Container>
      </nav>

      {/* Mobile Sidebar (Drawer) */}
      <div className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'visible' : 'invisible'}`}>
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={toggleMobileMenu}
        />

        {/* Sidebar content */}
        <div className={`absolute top-0 right-0 h-full w-[85%] max-w-[320px] bg-gradient-to-br from-[#2D0A54] via-[#3a2051] to-[#1a0a2e] shadow-2xl transform transition-transform duration-500 ease-out border-l border-white/10 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full">
            {/* Header with Close Button */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <Image
                src={logoWhite}
                alt="F-UNION Africa Summit 2027"
                width={869}
                height={297}
                className="h-8 w-24 object-contain transition-all duration-300"
              />
              <button
                onClick={toggleMobileMenu}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 p-2 text-white/70 transition-colors hover:text-white"
                aria-label="Close menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col py-10 px-8 gap-1 flex-grow overflow-y-auto">
              {[
                {
                  href: "#programme",
                  label: "Programme",
                },
                { href: "/recrutement", label: "Rejoignez-Nous" },
                { href: "#contact", label: "Contact" },
                { href: "/communique-presse", label: "Presse" }
              ].map((link) => (
                <div key={link.href} className="flex flex-col border-b border-white/5">
                  <Link
                    href={link.href}
                    onClick={toggleMobileMenu}
                    className="text-[#b39ddb] hover:text-white transition-all duration-300 uppercase tracking-widest font-black text-sm py-5 flex items-center justify-between group"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#845ec2] transition-all duration-300 group-hover:w-full" />
                    </span>
                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#845ec2] transform group-hover:translate-x-2 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
              ))}
            </div>

            {/* Footer / Brand Text */}
            <div className="p-8 mt-auto border-t border-white/10">
              <p className="text-[11px] text-white/60 uppercase tracking-[0.3em] font-bold text-center">
                © 2027 F-Union. Tous droits réservés.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
