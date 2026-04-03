"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/AuthContext";
import DashboardShell from "@/components/DashboardShell";
import ProtectedLayout from "@/components/ProtectedLayout";
import { members, groups } from "@/data/mockData";
import Link from "next/link";
import { 
  Users, Search, Plus, Edit, Trash2, Eye, Mail, Phone, 
  Calendar, UserCheck, UserX, Filter, Download, Printer,
  ChevronLeft, ChevronRight
} from "lucide-react";

export default function MembersPage() {
  const { user, hasPermission } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [groupFilter, setGroupFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const isAdmin = user?.role === "ADMIN";
  const isLeader = user?.role === "LEADER";

  let filteredMembers = isAdmin ? members : members.filter(m => m.groupId === user?.groupId);

  if (searchTerm) {
    filteredMembers = filteredMembers.filter(m => 
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  if (roleFilter !== "all") {
    filteredMembers = filteredMembers.filter(m => m.role === roleFilter);
  }

  if (isAdmin && groupFilter !== "all") {
    filteredMembers = filteredMembers.filter(m => m.groupId === groupFilter);
  }

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
  const paginatedMembers = filteredMembers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getRoleBadge = (role: string) => {
    const badges: Record<string, string> = {
      leader: "bg-blue-100 text-blue-700",
      member: "bg-green-100 text-green-700",
      seeker: "bg-amber-100 text-amber-700",
    };
    return badges[role] || "bg-gray-100 text-gray-700";
  };

  const getStatusIcon = (status: string) => {
    return status === "active" ? 
      <UserCheck size={14} className="text-green-500" /> : 
      <UserX size={14} className="text-red-500" />;
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete ${name}? This action cannot be undone.`)) {
      // API call would go here
      alert(`Delete ${name} - API integration needed`);
    }
  };

  const stats = {
    total: filteredMembers.length,
    leaders: filteredMembers.filter(m => m.role === "leader").length,
    members: filteredMembers.filter(m => m.role === "member").length,
    seekers: filteredMembers.filter(m => m.role === "seeker").length,
  };

  return (
    <ProtectedLayout requiredRoles={["ADMIN", "LEADER"]}>
      <DashboardShell>
        <div className="max-w-7xl mx-auto space-y-6 pb-20">
          {/* Header */}
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Users size={20} className="text-blue-600" />
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-wider">Member Management</span>
              </div>
              <h1 className="text-3xl lg:text-4xl font-black tracking-tighter">Members</h1>
              <p className="text-gray-500 text-sm mt-1">Manage your Care Group members</p>
            </div>
            <Link 
              href="/members/add"
              className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-wider hover:scale-105 transition-all shadow-lg"
            >
              <Plus size={16} /> Add Member
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-gray-100 text-center">
              <p className="text-[10px] font-black text-gray-400 uppercase">Total</p>
              <p className="text-2xl font-black text-blue-600">{stats.total}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-100 text-center">
              <p className="text-[10px] font-black text-gray-400 uppercase">Leaders</p>
              <p className="text-2xl font-black text-blue-600">{stats.leaders}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-100 text-center">
              <p className="text-[10px] font-black text-gray-400 uppercase">Members</p>
              <p className="text-2xl font-black text-green-600">{stats.members}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-100 text-center">
              <p className="text-[10px] font-black text-gray-400 uppercase">Seekers</p>
              <p className="text-2xl font-black text-amber-600">{stats.seekers}</p>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search members..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-400"
                  />
                </div>
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none"
              >
                <option value="all">All Roles</option>
                <option value="leader">Leaders</option>
                <option value="member">Members</option>
                <option value="seeker">Seekers</option>
              </select>
              {isAdmin && (
                <select
                  value={groupFilter}
                  onChange={(e) => setGroupFilter(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none"
                >
                  <option value="all">All Groups</option>
                  {groups.map(group => (
                    <option key={group.id} value={group.id}>{group.name}</option>
                  ))}
                </select>
              )}
              <button className="px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
                <Download size={16} />
              </button>
              <button className="px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
                <Printer size={16} />
              </button>
            </div>
          </div>

          {/* Members Table */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left p-4 text-[10px] font-black text-gray-500 uppercase tracking-wider">Member</th>
                    <th className="text-left p-4 text-[10px] font-black text-gray-500 uppercase tracking-wider">Role</th>
                    <th className="text-left p-4 text-[10px] font-black text-gray-500 uppercase tracking-wider">Contact</th>
                    <th className="text-left p-4 text-[10px] font-black text-gray-500 uppercase tracking-wider">Joined</th>
                    <th className="text-left p-4 text-[10px] font-black text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-left p-4 text-[10px] font-black text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginatedMembers.map((member) => {
                    const group = groups.find(g => g.id === member.groupId);
                    return (
                      <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4">
                          <div>
                            <p className="font-black text-sm">{member.name}</p>
                            {group && isAdmin && <p className="text-[9px] text-gray-500">{group.name}</p>}
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`text-[9px] font-black px-2 py-1 rounded-full ${getRoleBadge(member.role)}`}>
                            {member.role.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="space-y-1">
                            {member.email && (
                              <div className="flex items-center gap-1">
                                <Mail size={10} className="text-gray-400" />
                                <span className="text-[10px] text-gray-600">{member.email}</span>
                              </div>
                            )}
                            {member.phone && (
                              <div className="flex items-center gap-1">
                                <Phone size={10} className="text-gray-400" />
                                <span className="text-[10px] text-gray-600">{member.phone}</span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1">
                            <Calendar size={10} className="text-gray-400" />
                            <span className="text-[10px] text-gray-600">{new Date(member.joinedDate).toLocaleDateString()}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1">
                            {getStatusIcon(member.status)}
                            <span className="text-[10px] font-black capitalize">{member.status}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Link href={`/members/${member.id}`} className="p-1.5 text-gray-500 hover:text-blue-600 transition-colors">
                              <Eye size={14} />
                            </Link>
                            <Link href={`/members/${member.id}/edit`} className="p-1.5 text-gray-500 hover:text-amber-600 transition-colors">
                              <Edit size={14} />
                            </Link>
                            <button onClick={() => handleDelete(member.id, member.name)} className="p-1.5 text-gray-500 hover:text-red-600 transition-colors">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-between items-center p-4 border-t border-gray-100">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-gray-600 disabled:opacity-50"
                >
                  <ChevronLeft size={14} /> Previous
                </button>
                <span className="text-[10px] text-gray-500">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-gray-600 disabled:opacity-50"
                >
                  Next <ChevronRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </DashboardShell>
    </ProtectedLayout>
  );
}
