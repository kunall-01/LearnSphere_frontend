import React, { useState } from "react";
import {
  BookOpen,
  Users,
  FileText,
  Video,
  Bell,
  MessageSquare,
  Plus,
  Upload,
  TrendingUp,
  User,
} from "lucide-react";

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BookOpen },
    { id: "courses", label: "My Courses", icon: BookOpen },
    { id: "create", label: "Create Course", icon: Plus },
    { id: "assignments", label: "Assignments", icon: FileText },
    { id: "quizzes", label: "Quizzes", icon: FileText },
    { id: "submissions", label: "Submissions", icon: Upload },
    { id: "live", label: "Live Sessions", icon: Video },
    { id: "announcements", label: "Announcements", icon: Bell },
    { id: "forum", label: "Discussion Forum", icon: MessageSquare },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <div className="w-64 bg-white shadow-sm border-r border-gray-200 h-screen overflow-y-auto">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800">EduPlatform</h2>
      </div>
      <nav className="mt-6">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
              activeTab === item.id
                ? "bg-blue-50 text-blue-600 border-r-2 border-blue-600"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
