import { BookOpen, Users, FileText, TrendingUp } from "lucide-react";

function InstructorMain() {
  const sampleAssignments = [
    {
      id: 1,
      title: "React Component Building",
      course: "Introduction to React",
      dueDate: "2024-08-15",
    },
    {
      id: 2,
      title: "JavaScript ES6 Features",
      course: "Advanced JavaScript",
      dueDate: "2024-08-20",
    },
    {
      id: 3,
      title: "Design System Creation",
      course: "UI/UX Design Fundamentals",
      dueDate: "2024-08-25",
    },
  ];

  const sampleNotifications = [
    {
      id: 1,
      title: "New assignment submitted",
      time: "2 hours ago",
    },
    {
      id: 2,
      title: "Course update: JS",
      time: "1 day ago",
    },
    {
      id: 3,
      title: "Discussion reply",
      time: "3 days ago",
    },
  ];

  const stats = [
    {
      label: "Total Courses",
      value: "12",
      icon: BookOpen,
      color: "text-blue-600",
    },
    {
      label: "Active Students",
      value: "248",
      icon: Users,
      color: "text-green-600",
    },
    {
      label: "Assignments",
      value: "45",
      icon: FileText,
      color: "text-yellow-600",
    },
    {
      label: "Completion Rate",
      value: "87%",
      icon: TrendingUp,
      color: "text-purple-600",
    },
  ];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Quick Actions
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {sampleNotifications.map((n) => (
              <div key={n.id} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{n.title}</p>
                  <p className="text-xs text-gray-500">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Upcoming Deadlines
          </h3>
          <div className="space-y-4">
            {sampleAssignments.map((assignment) => (
              <div
                key={assignment.id}
                className="flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {assignment.title}
                  </p>
                  <p className="text-xs text-gray-500">{assignment.course}</p>
                </div>
                <span className="text-xs text-gray-500">
                  {assignment.dueDate}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default InstructorMain;
