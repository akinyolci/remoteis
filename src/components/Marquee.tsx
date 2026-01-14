import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

type MarqueeProps = {
    images?: string[];
    titleKey?: string;
    titleText?: string;
    dark?: boolean;
    contained?: boolean;
    compact?: boolean;
    showBorders?: boolean;
    bgClass?: string;
    titleClassName?: string;
};

const platforms = [
    "Upwork", "Freelancer", "Toptal", "Fiverr", "LinkedIn", "Guru", "PeoplePerHour", "SimplyHired", "WeWorkRemotely", "Dribbble", "Behance", "99designs"
];

// Duplicate helper for continuous scroll
const duplicate = <T,>(arr: T[], times = 3): T[] => {
    const out: T[] = [];
    for (let i = 0; i < times; i += 1) out.push(...arr);
    return out;
};

const Marquee = ({
    images,
    titleKey = 'marquee.title',
    titleText,
    dark = false,
    contained = false,
    compact = false,
    showBorders = true,
    bgClass,
    titleClassName,
}: MarqueeProps): JSX.Element => {
    const { t } = useTranslation();
    const marqueeTextItems = duplicate(platforms, 3);
    const marqueeImageItems = images ? duplicate(images, 6) : null; // more repeats for images to feel denser
    // Daha ferah aralıklar
    const spaceClass = compact ? 'space-x-12 md:space-x-16' : 'space-x-20';
    const imgSizeClass = compact ? 'h-6 md:h-8' : 'h-8 md:h-10';
    const duration = compact ? 40 : 30;

    const wrapperBase = contained
        ? 'py-10'
        : `${dark ? 'bg-gray-900' : 'bg-white'} ${showBorders ? (dark ? 'border-y border-gray-800' : 'border-y border-gray-100') : ''} py-12`;

    return (
        <div className={`${wrapperBase} overflow-hidden`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
                <p className={`text-base md:text-lg font-semibold tracking-wider uppercase ${titleClassName ?? (dark ? 'text-gray-300' : 'text-gray-500')}`}>
                    {titleText ?? t(titleKey)}
                </p>
            </div>

            <div className={`relative ${contained ? '' : 'flex'} overflow-x-hidden group`}>
                <div className={`${contained ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full' : 'w-full'}`}>
                    <div className={`${contained ? `${bgClass ?? 'bg-white'} ${showBorders ? 'border border-gray-200' : ''} rounded-2xl px-6` : ''}`}>
                        <motion.div
                    className={`flex ${spaceClass} whitespace-nowrap py-4`}
                    animate={{ x: [0, -1000] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration,
                            ease: "linear",
                        },
                    }}
                >
                    {marqueeImageItems
                        ? marqueeImageItems.map((src, index) => {
                            const alt = src.split('/').pop()?.replace(/\.[^/.]+$/, '') ?? 'logo';
                            return (
                                <img
                                    key={`${src}-${index}`}
                                    src={src}
                                    alt={alt}
                                    className={`${imgSizeClass} w-auto transition-opacity select-none ${dark
                                        ? 'opacity-90 hover:opacity-100'
                                        : 'filter invert brightness-0 opacity-85 hover:opacity-100'
                                        }`}
                                    loading="lazy"
                                />
                            );
                        })
                        : marqueeTextItems.map((item, index) => (
                            <span key={index} className="text-2xl font-bold text-gray-300 hover:text-gray-400 transition-colors cursor-default select-none">
                                {item}
                            </span>
                        ))
                    }
                </motion.div>
                    </div>
                </div>

                {/* Gradients for smooth fade effect at edges */}
                {!contained && (
                    <>
                        <div className={`absolute top-0 left-0 w-32 h-full bg-gradient-to-r ${dark ? 'from-gray-900' : 'from-white'} to-transparent pointer-events-none`}></div>
                        <div className={`absolute top-0 right-0 w-32 h-full bg-gradient-to-l ${dark ? 'from-gray-900' : 'from-white'} to-transparent pointer-events-none`}></div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Marquee;

