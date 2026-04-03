"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/AuthContext";
import DashboardShell from "@/components/DashboardShell";
import ProtectedLayout from "@/components/ProtectedLayout";
import { resourceCategories } from "@/data/resources";
import Link from "next/link";
import { 
  Book, FileText, Users, Heart, Target, Activity, 
  Download, Printer, Sparkles, Library, Award, 
  Search, ChevronRight, Filter
} from "lucide-react";

const iconMap: Record<string, any> = {
  BookOpen: Book,
  FileText: FileText,
  Users: Users,
  Heart: Heart,
  Target: Target,
  Activity: Activity,
  Calendar: Book,
  UserPlus: Users,
  Home: Book,
  Utensils: Book,
  Music: Book,
  Mail: Book,
  MessageCircle: Book,
  ClipboardList: FileText,
};

export default function ResourcesPage() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName] || FileText;
    return <Icon size={20} />;
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      PDF: "bg-red-100 text-red-600",
      DOCX: "bg-blue-100 text-blue-600",
      XLSX: "bg-green-100 text-green-600",
      LINK: "bg-purple-100 text-purple-600",
      VIDEO: "bg-amber-100 text-amber-600",
    };
    return colors[type] || "bg-gray-100 text-gray-600";
  };

  let filteredCategories = resourceCategories;
  
  if (selectedCategory) {
    filteredCategories = filteredCategories.filter(c => c.id === selectedCategory);
  }

  if (searchTerm) {
    filteredCategories = filteredCategories.map(category => ({
      ...category,
      resources: category.resources.filter(r => 
        r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })).filter(c => c.resources.length > 0);
  }

  const totalResources = resourceCategories.reduce((acc, cat) => acc + cat.resources.length, 0);

  return (
    <ProtectedLayout>
      <DashboardShell>
        <div className="max-w-7xl mx-auto space-y-6 pb-20">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Library size={20} className="text-purple-600" />
              <span className="text-[10px] font-black text-purple-600 uppercase tracking-wider">Resources & Tools</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-black tracking-tighter">Resources Corner</h1>
            <p className="text-gray-500 text-sm mt-2 max-w-2xl">
              Quick Tips • Manuals • Templates • Tools for Ministry
            </p>
          </div>

          {/* Stats */}
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-5 flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-2xl font-black text-purple-700">{resourceCategories.length}</p>
                <p className="text-[9px] font-black text-purple-600">Categories</p>
              </div>
              <div className="w-px h-8 bg-purple-200"></div>
              <div>
                <p className="text-2xl font-black text-purple-700">{totalResources}</p>
                <p className="text-[9px] font-black text-purple-600">Resources</p>
              </div>
              <div className="w-px h-8 bg-purple-200"></div>
              <div>
                <p className="text-2xl font-black text-purple-700">PDF/DOCX</p>
                <p className="text-[9px] font-black text-purple-600">Downloadable</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-white rounded-xl text-purple-600 text-[10px] font-black">
                <Download size={12} className="inline mr-1" /> Download All
              </button>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search resources..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>
              <select
                value={selectedCategory || ""}
                onChange={(e) => setSelectedCategory(e.target.value || null)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none"
              >
                <option value="">All Categories</option>
                {resourceCategories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Resources by Category */}
          <div className="space-y-8">
            {filteredCategories.map((category) => (
              <div key={category.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className={`bg-gradient-to-r ${category.color} p-5 text-white`}>
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-xl">
                      {getIcon(category.icon)}
                    </div>
                    <div>
                      <h2 className="text-xl font-black tracking-tight">{category.name}</h2>
                      <p className="text-white/80 text-sm">{category.description}</p>
                    </div>
                    <span className="ml-auto bg-white/20 px-3 py-1 rounded-full text-[10px] font-black">
                      {category.resources.length} resources
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {category.resources.map((resource) => (
                      <div key={resource.id} className="group flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-indigo-50 transition-all cursor-pointer border border-transparent hover:border-purple-200">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <FileText size={14} className="text-gray-400 group-hover:text-purple-600" />
                            <span className={`text-[8px] font-black px-2 py-0.5 rounded-full ${getTypeColor(resource.type)}`}>
                              {resource.type}
                            </span>
                            {resource.featured && (
                              <span className="text-[8px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                                FEATURED
                              </span>
                            )}
                          </div>
                          <h3 className="font-black text-sm group-hover:text-purple-700">{resource.title}</h3>
                          <p className="text-[10px] text-gray-500 mt-1">{resource.description}</p>
                          {resource.pages && (
                            <p className="text-[8px] text-gray-400 mt-1">{resource.pages} pages</p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all">
                            <Download size={14} />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                            <Printer size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Request More */}
          <div className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl p-8 text-white text-center">
            <Sparkles size={32} className="mx-auto mb-4 text-indigo-300" />
            <h3 className="text-2xl font-black mb-2">Need More Resources?</h3>
            <p className="text-indigo-200 text-sm mb-6">Contact your group leader or pastor for additional materials</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-6 py-3 bg-white text-indigo-900 rounded-2xl font-black text-[10px] uppercase tracking-wider hover:scale-105 transition-all">
                Request Resource
              </button>
              <button className="px-6 py-3 bg-indigo-700 text-white rounded-2xl font-black text-[10px] uppercase tracking-wider hover:bg-indigo-600 transition-all">
                Suggest a Resource
              </button>
            </div>
          </div>
        </div>
      </DashboardShell>
    </ProtectedLayout>
  );
}
