import React, { useState } from "react";

import Sidebar from "@/Components/instructor/Sidebar";
import InstructorMain from "./Instructormain";
import MyCourses from "./MyCourses";

// Sample Data

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <InstructorMain />;

      case "courses":
        return <MyCourses />;

      case "create":
        return <div className="text-xl font-semibold">Create New Course</div>;

      case "assignments":
        return <div className="text-xl font-semibold">Assignments</div>;

      case "quizzes":
        return <div className="text-xl font-semibold">Quizzes</div>;

      case "submissions":
        return <div className="text-xl font-semibold">Submissions</div>;

      case "live":
        return <div className="text-xl font-semibold">Live Sessions</div>;

      case "announcements":
        return <div className="text-xl font-semibold">Announcements</div>;

      case "forum":
        return <div className="text-xl font-semibold">Discussion Forum</div>;

      case "notifications":
        return <div className="text-xl font-semibold">Notifications</div>;

      case "profile":
        return <div className="text-xl font-semibold">Profile Settings</div>;

      default:
        return <div>Coming Soon...</div>;
    }
  };

  return (
    <div className="flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 bg-gray-50 p-6 overflow-y-auto h-screen">
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;
