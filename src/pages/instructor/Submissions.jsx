const Submissions = () => {
  const [submissions, setSubmissions] = useState(sampleSubmissions);
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredSubmissions = submissions.filter((submission) => {
    if (filterStatus === "all") return true;
    return submission.status === filterStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Submissions</h1>
        <div className="flex items-center space-x-4">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="graded">Graded</option>
          </select>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="h-4 w-4 mr-2 inline" />
            Export
          </button>
        </div>
      </div>

      <SubmissionTable submissions={filteredSubmissions} />
    </div>
  );
};

export default Submissions;
