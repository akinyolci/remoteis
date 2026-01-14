import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { ExternalLink, Clock, DollarSign, Briefcase } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const jobs = [
    {
        id: 1,
        title: "Senior React Developer",
        company: "TechFlow Inc.",
        platform: "Upwork",
        matchScore: 98,
        posted: "2 hours ago",
        salary: "$60 - $80 / hr",
        description: "Looking for an expert React developer to help us migrate our legacy app to Next.js. Must have experience with Tailwind and TypeScript.",
        tags: ["React", "TypeScript", "Tailwind"]
    },
    {
        id: 2,
        title: "Frontend Engineer (Contract)",
        company: "Creative Studio",
        platform: "LinkedIn",
        matchScore: 95,
        posted: "4 hours ago",
        salary: "$5,000 / mo",
        description: "We need a frontend engineer to build landing pages for our clients. Pixel perfect implementation required.",
        tags: ["HTML/CSS", "JavaScript", "Figma"]
    },
    {
        id: 3,
        title: "Full Stack Developer",
        company: "StartupX",
        platform: "Toptal",
        matchScore: 92,
        posted: "5 hours ago",
        salary: "$90 - $120 / hr",
        description: "Join our fast-paced startup. You will work on both the Rails backend and React frontend.",
        tags: ["Ruby on Rails", "React", "PostgreSQL"]
    },
    {
        id: 4,
        title: "UI/UX Designer",
        company: "Digital Agancy",
        platform: "Freelancer",
        matchScore: 89,
        posted: "1 day ago",
        salary: "$40 - $50 / hr",
        description: "Redesign our mobile app. Need someone with strong mobile design principles.",
        tags: ["Figma", "Mobile Design", "iOS"]
    }
];

const DashboardHome = (): JSX.Element => {
    const { t } = useTranslation();

    return (
        <DashboardLayout>
            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{t('dashboard.home.title')}</h1>
                    <p className="text-gray-500">{t('dashboard.home.subtitle', { count: jobs.length })}</p>
                </div>
                <div className="flex space-x-2">
                    <select className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md border">
                        <option>{t('dashboard.home.sort.best')}</option>
                        <option>{t('dashboard.home.sort.newest')}</option>
                        <option>{t('dashboard.home.sort.highest')}</option>
                    </select>
                </div>
            </div>

            <div className="space-y-4">
                {jobs.map((job) => (
                    <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                            <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                    ${job.matchScore >= 95 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                                        {job.matchScore}% {t('dashboard.home.match')}
                                    </span>
                                    <span className="text-xs text-gray-500 font-medium px-2 py-0.5 rounded-full bg-gray-100 border border-gray-200">
                                        {job.platform}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                                    {job.title}
                                </h3>
                                <p className="text-sm text-gray-500 font-medium mb-3">{job.company}</p>

                                <p className="text-gray-600 mb-4 line-clamp-2">
                                    {job.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {job.tags.map(tag => (
                                        <span key={tag} className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-100">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                    <div className="flex items-center">
                                        <Clock className="h-4 w-4 mr-1" />
                                        {job.posted}
                                    </div>
                                    <div className="flex items-center">
                                        <DollarSign className="h-4 w-4 mr-1" />
                                        {job.salary}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 md:mt-0 md:ml-6 flex flex-col space-y-3">
                                <button className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary min-w-[120px]">
                                    {t('dashboard.home.apply')}
                                    <ExternalLink className="ml-2 h-4 w-4" />
                                </button>
                                <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 min-w-[120px]">
                                    {t('dashboard.home.save')}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    );
};

export default DashboardHome;

