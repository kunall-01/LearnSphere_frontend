const LiveSessions = () => {
  const [sessions, setSessions] = useState([
    {
      id: 1,
      title: "React Hooks Deep Dive",
      course: "Introduction to React",
      date: "2024-08-15",
      time: "10:00 AM",
      duration: "2 hours",
      attendees: 25,
      status: "scheduled",
      meetingLink: "https://meet.example.com/react-hooks",
    },
    {
      id: 2,
      title: "JavaScript Async/Await",
      course: "Advanced JavaScript",
      date: "2024-08-17",
      time: "2:00 PM",
      duration: "1.5 hours",
      attendees: 18,
      status: "live",
      meetingLink: "https://meet.example.com/js-async",
    },
    {
      id: 3,
      title: "Design System Workshop",
      course: "UI/UX Design Fundamentals",
      date: "2024-08-12",
      time: "3:00 PM",
      duration: "3 hours",
      attendees: 22,
      status: "completed",
      meetingLink: "https://meet.example.com/design-system",
    },
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-50 text-blue-700";
      case "live":
        return "bg-green-50 text-green-700";
      case "completed":
        return "bg-gray-50 text-gray-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Live Sessions</h1>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2 inline" />
          Schedule Session
        </button>
      </div>

      {showCreateForm && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Schedule New Session
          </h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session Title
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter session title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Select course</option>
                  <option>Introduction to React</option>
                  <option>Advanced JavaScript</option>
                  <option>UI/UX Design Fundamentals</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time
                </label>
                <input
                  type="time"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="2 hours"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Schedule Session
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                  session.status
                )}`}
              >
                {session.status}
              </span>
              {session.status === "live" && (
                <div className="flex items-center text-red-500">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></div>
                  <span className="text-sm font-medium">LIVE</span>
                </div>
              )}
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {session.title}
            </h3>
            <p className="text-sm text-gray-600 mb-4">{session.course}</p>

            <div className="space-y-2 text-sm text-gray-500 mb-4">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                {session.date} at {session.time}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                {session.duration}
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-2" />
                {session.attendees} attendees
              </div>
            </div>

            <div className="flex space-x-2">
              {session.status === "live" && (
                <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                  <Play className="h-4 w-4 mr-2 inline" />
                  Join Live
                </button>
              )}
              {session.status === "scheduled" && (
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  <Video className="h-4 w-4 mr-2 inline" />
                  Start Session
                </button>
              )}
              {session.status === "completed" && (
                <button className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors">
                  <Play className="h-4 w-4 mr-2 inline" />
                  View Recording
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
