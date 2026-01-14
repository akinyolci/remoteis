import React, { ReactNode } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

type LandingLayoutProps = {
    children: ReactNode;
};

const LandingLayout = ({ children }: LandingLayoutProps): JSX.Element => {
    return (
        <div className="min-h-screen bg-white flex flex-col font-sans text-dark antialiased">
            <Header />
            <main className="flex-grow pt-16">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default LandingLayout;

