import React, { useEffect } from 'react';
import LandingLayout from '../layouts/LandingLayout';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Features from '../components/Features';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import LiveJobFeed from '../components/LiveJobFeed';
import { useLocation } from 'react-router-dom';

const LandingPage = (): JSX.Element => {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const id = location.hash.replace('#', '');
            // Bir sonraki paint'i bekleyip hedefe kaydır
            requestAnimationFrame(() => {
                const el = document.getElementById(id);
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }
    }, [location.hash]);

    return (
        <LandingLayout>
            <Hero />
            <LiveJobFeed />
            <Marquee />
            <Features />
            <Pricing />
            <Testimonials />
            <FAQ />
        </LandingLayout>
    );
};

export default LandingPage;

