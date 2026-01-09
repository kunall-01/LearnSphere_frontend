import React, { useState } from "react";
import {
  Bell,
  BookOpen,
  Users,
  UserCheck,
  BarChart3,
  LogOut,
  Menu,
  X,
  TrendingUp,
  Calendar,
  Award,
  Activity,
} from "lucide-react";
import AdminLayout from "@/Components/layout/AdminLayout";

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  const stats = [
    {
      title: "Total Courses",
      value: "0",
      change: "+12%",
      icon: BookOpen,
      color: "from-violet-500 to-purple-600",
    },
    {
      title: "Total Users",
      value: "0",
      change: "+8%",
      icon: Users,
      color: "from-blue-500 to-cyan-600",
    },
    {
      title: "Active Instructors",
      value: "0",
      change: "+5%",
      icon: UserCheck,
      color: "from-emerald-500 to-teal-600",
    },
  ];

  return (
    <>
      <AdminLayout>
        {/* Content */}
        <div className="p-6 overflow-auto h-full">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-gray-200 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} shadow-lg`}
                  >
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-gray-600 font-medium mb-2">{stat.title}</h3>
                <p className="text-3xl font-bold text-gray-900 group-hover:scale-105 transition-transform">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AdminLayout>
    </>
  );
}

export default Dashboard;
