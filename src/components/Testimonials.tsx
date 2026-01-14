import React from 'react';
import { Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Testimonials = (): JSX.Element => {
    const { t } = useTranslation();

    const testimonials = (t('testimonials.reviews', { returnObjects: true }) as Array<{ content: string; name: string; role: string }>).map((review, index) => {
        // Mock avatars order to match
        const avatars = [
            "https://randomuser.me/api/portraits/women/44.jpg",
            "https://randomuser.me/api/portraits/men/32.jpg",
            "https://randomuser.me/api/portraits/women/68.jpg"
        ];
        return { ...review, avatar: avatars[index] };
    });

    return (
        <section id="referanslar" className="py-24 bg-gray-50 border-t border-gray-100 scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                        {t('testimonials.title')}
                    </h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        {t('testimonials.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex items-center space-x-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                                ))}
                            </div>
                            <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                            <div className="flex items-center">
                                <img
                                    src={(testimonial as any).avatar}
                                    alt={testimonial.name}
                                    className="h-10 w-10 rounded-full object-cover mr-3"
                                />
                                <div>
                                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

