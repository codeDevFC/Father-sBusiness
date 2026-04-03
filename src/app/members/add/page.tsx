"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/AuthContext";
import { useRouter } from "next/navigation";
import DashboardShell from "@/components/DashboardShell";
import ProtectedLayout from "@/components/ProtectedLayout";
import { groups } from "@/data/mockData";
import Link from "next/link";
import { ArrowLeft, UserPlus, Mail, Phone, Calendar, Shield, AlertCircle, CheckCircle } from "lucide-react";

export default function AddMemberPage() {
  const { user, hasPermission } = useAuth();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "member",
    groupId: user?.groupId || "",
    status: "active",
    notes: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setSuccess(true);
    setTimeout(() => {
      router.push("/members");
    }, 1500);
    setSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isAdmin = user?.role === "ADMIN";

  return (
    <ProtectedLayout requiredRoles={["ADMIN", "LEADER"]}>
      <DashboardShell>
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Link href="/members" className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <UserPlus size={16} className="text-green-600" />
                <span className="text-[10px] font-black text-green-600 uppercase tracking-wider">Add New</span>
              </div>
              <h1 className="text-3xl font-black tracking-tighter">Add Member</h1>
              <p className="text-gray-500 text-sm">Add a new member to your Care Group</p>
            </div>
          </div>

          {success && (
            <div className="bg-green-50 rounded-2xl p-4 flex items-center gap-3 border border-green-200">
              <CheckCircle size={20} className="text-green-600" />
              <div>
                <p className="font-black text-green-800">Member Added Successfully!</p>
                <p className="text-sm text-green-600">Redirecting to members list...</p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 space-y-6">
              {/* Basic Information */}
              <div>
                <h2 className="font-black text-lg mb-4">Basic Information</h2>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400"
                      placeholder="+44 1234 567890"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">Role *</label>
                    <select
                      name="role"
                      required
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400"
                    >
                      <option value="member">Member</option>
                      <option value="leader">Leader</option>
                      <option value="seeker">Seeker</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Group Selection (Admin only) */}
              {isAdmin && (
                <div>
                  <h2 className="font-black text-lg mb-4">Group Assignment</h2>
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">Care Group *</label>
                    <select
                      name="groupId"
                      required
                      value={formData.groupId}
                      onChange={handleChange}
                      className="w-full md:w-1/2 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400"
                    >
                      <option value="">Select a group</option>
                      {groups.map(group => (
                        <option key={group.id} value={group.id}>{group.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Additional Information */}
              <div>
                <h2 className="font-black text-lg mb-4">Additional Information</h2>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase mb-1">Notes</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400"
                      placeholder="Any additional information about this member..."
                    />
                  </div>
                </div>
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle size={18} className="text-blue-600 mt-0.5" />
                <div>
                  <p className="font-black text-xs text-blue-800">Important Note</p>
                  <p className="text-[10px] text-blue-600 mt-1">
                    New members will receive a welcome email with login credentials. 
                    Seekers will have limited access to the platform.
                  </p>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-3 p-6 bg-gray-50 border-t border-gray-100">
              <Link
                href="/members"
                className="px-6 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-black text-[10px] uppercase hover:bg-gray-100 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-xl font-black text-[10px] uppercase tracking-wider hover:scale-105 transition-all disabled:opacity-50"
              >
                {submitting ? "Adding..." : "Add Member"}
              </button>
            </div>
          </form>
        </div>
      </DashboardShell>
    </ProtectedLayout>
  );
}
