"use client";

import { useAuth } from "@/lib/auth/AuthContext";
import DashboardShell from "@/components/DashboardShell";
import ProtectedLayout from "@/components/ProtectedLayout";
import { useState, useEffect } from "react";
import { 
  Users, Church, Heart, Calendar, Target, Award, ArrowRight, 
  TrendingUp, UserPlus, CheckCircle, Clock, AlertCircle,
  Edit, Trash2, Plus, Search, Filter, Download, Printer,
  Eye, Star, Shield, Activity
} from "lucide-react";
import Link from "next/link";
import { groups, members, prayerRequests, attendanceRecords, discipleshipProgress, missionStages } from "@/data/mockData";

export default function DashboardPage() {
  const { user } = useAuth();
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  
  useEffect(() => {
    // Combine recent activities from different sources
    const activities = [
      ...attendanceRecords.slice(0, 3).map(a => ({ type: 'attendance', ...a })),
      ...prayerRequests.slice(0, 3).map(p => ({ type: 'prayer', ...p })),
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setRecentActivities(activities.slice(0, 5));
  }, []);

  const userGroup = user?.groupId ? groups.find(g => g.id === user.groupId) : null;
  const filteredMembers = user?.role === "ADMIN" ? members : members.filter(m => m.groupId === user?.groupId);
  const activePrayers = prayerRequests.filter(p => p.status === "active").length;
  const weeklyAttendance = attendanceRecords.filter(a => {
    const date = new Date(a.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return date >= weekAgo && a.status === "present";
  }).length;
  
  const stats = [
    { label: "Members", value: filteredMembers.length, icon: Users, color: "blue", change: "+12%", changeColor: "text-green-600" },
    { label: "Groups", value: user?.role === "ADMIN" ? groups.length : 1, icon: Church, color: "purple", change: "0%", changeColor: "text-gray-500" },
    { label: "Prayers", value: activePrayers, icon: Heart, color: "rose", change: "+3", changeColor: "text-green-600" },
    { label: "Attendance", value: weeklyAttendance, icon: Calendar, color: "green", change: "+8%", changeColor: "text-green-600" },
  ];

  const quickActions = [
    { title: "Mark Attendance", icon: Calendar, href: "/attendance", color: "green", description: "Record today's attendance" },
    { title: "Add Prayer Request", icon: Heart, href: "/prayer/add", color: "rose", description: "Share prayer needs" },
    { title: "Add Member", icon: UserPlus, href: "/members/add", color: "blue", description: "Add new member" },
    { title: "View Groups", icon: Church, href: "/groups", color: "purple", description: "Manage care groups" },
    { title: "Mission Pipeline", icon: Target, href: "/mission", color: "amber", description: "Track seekers" },
    { title: "Discipleship", icon: Award, href: "/discipleship", color: "indigo", description: "Track progress" },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: "bg-blue-50 text-blue-600",
      purple: "bg-purple-50 text-purple-600",
      rose: "bg-rose-50 text-rose-600",
      green: "bg-green-50 text-green-600",
      amber: "bg-amber-50 text-amber-600",
      indigo: "bg-indigo-50 text-indigo-600",
    };
    return colors[color] || colors.blue;
  };

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      leader: "bg-blue-100 text-blue-700",
      member: "bg-green-100 text-green-700",
      seeker: "bg-amber-100 text-amber-700",
    };
    return colors[role] || "bg-gray-100 text-gray-700";
  };

  return (
    <ProtectedLayout>
      <DashboardShell>
        <div className="max-w-7xl mx-auto space-y-8 pb-20">
          {/* Welcome Header */}
          <div className="bg-gradient-to-r from-blue-900 to-red-600 rounded-3xl p-8 text-white">
            <div className="flex flex-wrap justify-between items-start gap-4">
              <div>
                <p className="text-blue-200 text-sm font-black uppercase tracking-wider">Welcome back,</p>
                <h1 className="text-3xl lg:text-5xl font-black tracking-tighter mt-1">{user?.name}</h1>
                <p className="text-blue-100 mt-2 flex items-center gap-2">
                  <Church size={16} />
                  {user?.role === "ADMIN" ? "Church Administrator" : `${user?.groupName || "Care Group"} • ${user?.role}`}
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-3 text-center">
                <p className="text-[10px] font-black uppercase tracking-wider">Role</p>
                <p className="text-2xl font-black">{user?.role}</p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl ${getColorClasses(stat.color)} flex items-center justify-center`}>
                    <stat.icon size={20} />
                  </div>
                  <span className={`text-[10px] font-black ${stat.changeColor}`}>{stat.change}</span>
                </div>
                <p className="text-2xl font-black">{stat.value}</p>
                <p className="text-[10px] text-gray-500 font-black uppercase tracking-wider mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-black tracking-tight">Quick Actions</h2>
              <Link href="#" className="text-[10px] font-black text-blue-600 uppercase tracking-wider">View All</Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {quickActions.map((action, idx) => (
                <Link key={idx} href={action.href} className={`flex items-center justify-between p-4 rounded-2xl transition-all ${getColorClasses(action.color)} hover:opacity-80 group`}>
                  <div className="flex items-center gap-3">
                    <action.icon size={18} />
                    <div>
                      <p className="font-black text-sm">{action.title}</p>
                      <p className="text-[9px] opacity-70">{action.description}</p>
                    </div>
                  </div>
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
                </Link>
              ))}
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                <h3 className="font-black">Recent Activity</h3>
                <button className="text-[9px] font-black text-blue-600">View All</button>
              </div>
              <div className="divide-y">
                {recentActivities.map((activity, idx) => (
                  <div key={idx} className="p-4 flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl ${activity.type === 'attendance' ? 'bg-green-100' : 'bg-rose-100'} flex items-center justify-center`}>
                      {activity.type === 'attendance' ? <CheckCircle size={14} className="text-green-600" /> : <Heart size={14} className="text-rose-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-black text-sm">{activity.memberName}</p>
                      <p className="text-[10px] text-gray-500">{activity.type === 'attendance' ? `Marked ${activity.status}` : activity.request?.substring(0, 50)}</p>
                    </div>
                    <p className="text-[9px] text-gray-400">{new Date(activity.date).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Discipleship Progress */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                <h3 className="font-black">Discipleship Progress</h3>
                <Link href="/discipleship" className="text-[9px] font-black text-blue-600">View All</Link>
              </div>
              <div className="divide-y">
                {discipleshipProgress.slice(0, 4).map((disciple) => (
                  <div key={disciple.id} className="p-4">
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-black text-sm">{disciple.memberName}</p>
                      <span className={`text-[8px] font-black px-2 py-1 rounded-full ${getRoleColor(disciple.level)}`}>
                        {disciple.level.toUpperCase()}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${Math.min(100, (disciple.scripturesMemorized / 25) * 100)}%` }}></div>
                    </div>
                    <p className="text-[9px] text-gray-500 mt-2">{disciple.scripturesMemorized}/25 verses • {disciple.devotionsCompleted} devotions</p>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t bg-gray-50">
                <Link href="/discipleship/assign" className="flex items-center justify-center gap-2 text-[10px] font-black text-indigo-600">
                  <UserPlus size={12} /> Assign New Mentee
                </Link>
              </div>
            </div>
          </div>

          {/* Mission Pipeline Summary */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-black text-amber-800">Mission Pipeline Summary</h3>
              <Link href="/mission" className="text-[9px] font-black text-amber-600">View Full Pipeline →</Link>
            </div>
            <div className="grid grid-cols-5 gap-2 text-center">
              {[
                { stage: "Praying", count: missionStages.filter(m => m.stage === "praying").length, icon: Heart, color: "bg-amber-100 text-amber-700" },
                { stage: "Invited", count: missionStages.filter(m => m.stage === "invited").length, icon: Users, color: "bg-blue-100 text-blue-700" },
                { stage: "Attending", count: missionStages.filter(m => m.stage === "attending").length, icon: Church, color: "bg-green-100 text-green-700" },
                { stage: "Decided", count: missionStages.filter(m => m.stage === "decided").length, icon: CheckCircle, color: "bg-purple-100 text-purple-700" },
                { stage: "Baptized", count: missionStages.filter(m => m.stage === "baptized").length, icon: TrendingUp, color: "bg-emerald-100 text-emerald-700" },
              ].map((stage, idx) => (
                <div key={idx}>
                  <div className={`w-8 h-8 rounded-xl ${stage.color} flex items-center justify-center mx-auto mb-1`}>
                    <stage.icon size={14} />
                  </div>
                  <p className="text-xl font-black">{stage.count}</p>
                  <p className="text-[8px] font-black uppercase">{stage.stage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DashboardShell>
    </ProtectedLayout>
  );
}
