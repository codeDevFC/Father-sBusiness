"use client";

import { useAuth } from "@/lib/auth/AuthContext";
import DashboardShell from "@/components/DashboardShell";
import ProtectedLayout from "@/components/ProtectedLayout";
import { allStudySeries } from "@/data/bibleStudies";
import Link from "next/link";
import { 
  BookOpen, Heart, Activity, Sparkles, Users, 
  Target, ChevronRight, Clock, Award
} from "lucide-react";

const iconMap: Record<string, any> = {
  Heart, Activity, Sparkles, BookOpen, Users, Target, Award
};

export default function BibleStudiesPage() {
  const { user } = useAuth();

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName] || BookOpen;
    return <Icon size={24} />;
  };

  return (
    <ProtectedLayout>
      <DashboardShell>
        <div className="max-w-7xl mx-auto space-y-8 pb-20">
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full mb-4">
              <BookOpen size={14} className="text-indigo-600" />
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider">Study Resources</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black tracking-tighter" style={{ fontFamily: 'Georgia, serif' }}>
              Bible Study Library
            </h1>
            <p className="text-gray-500 text-lg mt-4 max-w-2xl mx-auto">
              Complete Care Group Bible study curriculum - over 90 lessons across 11 series.
              Perfect for seekers, new believers, and mature Christians.
            </p>
          </div>

          {/* Stats */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-8">
              <div>
                <p className="text-3xl font-black text-indigo-700">{allStudySeries.length}</p>
                <p className="text-[10px] font-black text-indigo-600">Study Series</p>
              </div>
              <div className="w-px h-10 bg-indigo-200"></div>
              <div>
                <p className="text-3xl font-black text-indigo-700">
                  {allStudySeries.reduce((acc, series) => acc + series.totalLessons, 0)}+
                </p>
                <p className="text-[10px] font-black text-indigo-600">Individual Lessons</p>
              </div>
              <div className="w-px h-10 bg-indigo-200"></div>
              <div>
                <p className="text-3xl font-black text-indigo-700">2+</p>
                <p className="text-[10px] font-black text-indigo-600">Years of Material</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-indigo-600" />
              <span className="text-[10px] font-black text-indigo-700">Complete Curriculum</span>
            </div>
          </div>

          {/* Series Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allStudySeries.map((series) => (
              <Link 
                key={series.id} 
                href={`/bible-studies/${series.id}`}
                className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${series.color}`}></div>
                <div className="p-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${series.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    {getIcon(series.icon)}
                  </div>
                  <h3 className="text-xl font-black tracking-tight mb-2 group-hover:text-indigo-600 transition-colors">
                    {series.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{series.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {series.targetAudience.slice(0, 2).map((audience, idx) => (
                      <span key={idx} className="text-[8px] font-black px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                        {audience}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <BookOpen size={12} className="text-gray-400" />
                      <span className="text-[10px] font-black text-gray-500">{series.totalLessons} lessons</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={12} className="text-gray-400" />
                      <span className="text-[10px] font-black text-gray-500">~60 min each</span>
                    </div>
                    <ChevronRight size={16} className="text-gray-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Download Section */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-black mb-2">Need Printable Materials?</h3>
            <p className="text-gray-300 text-sm mb-6">Download PDF versions of all Bible studies for your Care Group</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-6 py-3 bg-white text-gray-900 rounded-2xl font-black text-[10px] uppercase tracking-wider hover:scale-105 transition-all">
                Download All Studies
              </button>
              <button className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-wider hover:bg-indigo-500 transition-all">
                Request Leader Guide
              </button>
            </div>
          </div>
        </div>
      </DashboardShell>
    </ProtectedLayout>
  );
}
