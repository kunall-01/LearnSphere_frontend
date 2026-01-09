import React, { useState } from "react";
import {
  Plus,
  BookOpen,
  Users,
  Award,
  Clock,
  DollarSign,
  Tag,
  User,
} from "lucide-react";

const AddCoursesPage = () => {
  const [isAdding, setIsAdding] = useState(false);
  const [showFullForm, setShowFullForm] = useState(false);
  const [newCourse, setNewCourse] = useState({
    name: "",
    description: "",
    technologies: [],
    duration: "",
    level: "",
    originalPrice: "",
    currentPrice: "",
    category: "",
    instructorName: "",
    instructorAvatar: "",
  });

  const categories = [
    "Web Development",
    "Mobile Development",
    "Data Science",
    "Machine Learning",
    "UI/UX Design",
    "DevOps",
    "Cybersecurity",
    "Blockchain",
    "Game Development",
    "Digital Marketing",
  ];

  const levels = ["Beginner", "Intermediate", "Advanced", "Expert"];

  const instructors = [
    { _id: "1", name: "John Smith" },
    { _id: "2", name: "Sarah Johnson" },
    { _id: "3", name: "Michael Chen" },
    { _id: "4", name: "Emily Davis" },
    { _id: "5", name: "David Wilson" },
    { _id: "6", name: "Lisa Anderson" },
  ];

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !showFullForm) {
      setShowFullForm(true);
    }
  };

  const handleAddCourse = () => {
    if (!newCourse.name.trim()) return;

    // Here you would typically send the data to your backend
    console.log("Adding course:", newCourse);

    // Reset form
    setIsAdding(false);
    setShowFullForm(false);
    setNewCourse({
      name: "",
      description: "",
      technologies: [],
      duration: "",
      level: "",
      originalPrice: "",
      currentPrice: "",
      category: "",
      instructorName: "",
      instructorAvatar: "",
    });

    // Show success message (you can implement toast notifications)
    alert("Course added successfully!");
  };

  const resetForm = () => {
    setIsAdding(false);
    setShowFullForm(false);
    setNewCourse({
      name: "",
      description: "",
      technologies: [],
      duration: "",
      level: "",
      originalPrice: "",
      currentPrice: "",
      category: "",
      instructorName: "",
      instructorAvatar: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-3 mb-4">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">
              Course Management
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Create and manage your educational courses
          </p>
        </div>

        {/* Add Course Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Plus className="w-6 h-6" />
              Add New Course
            </h2>
            <p className="text-blue-100 mt-2">
              Fill in the details to create a new course
            </p>
          </div>

          <div className="p-8">
            {/* Add Course Button */}
            {!isAdding && !newCourse.name && (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                  <Plus className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Ready to add a new course?
                </h3>
                <p className="text-gray-600 mb-6">
                  Click the button below to get started
                </p>
                <button
                  onClick={() => setIsAdding(true)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 mx-auto"
                >
                  <Plus className="w-5 h-5" />
                  Start Adding Course
                </button>
              </div>
            )}

            {/* Course Form */}
            {(isAdding || newCourse.name) && (
              <div className="space-y-6 animate-in slide-in-from-top-4 duration-300">
                {/* Course Name */}
                <div className="flex items-center space-x-4">
                  <div className="flex-1 relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <BookOpen className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={newCourse.name}
                      onChange={(e) =>
                        setNewCourse({ ...newCourse, name: e.target.value })
                      }
                      onKeyPress={handleKeyPress}
                      placeholder="Enter course name..."
                      className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-6 py-4 text-lg focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-white"
                      autoFocus
                    />
                  </div>
                  {!showFullForm && (
                    <button
                      onClick={() => setShowFullForm(true)}
                      className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    >
                      Add Details
                    </button>
                  )}
                </div>

                {/* Full Form */}
                {showFullForm && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-top-4 duration-300">
                    <div className="space-y-4">
                      {/* Description */}
                      <div className="relative">
                        <div className="absolute left-4 top-4">
                          <BookOpen className="w-5 h-5 text-gray-400" />
                        </div>
                        <textarea
                          value={newCourse.description}
                          onChange={(e) =>
                            setNewCourse({
                              ...newCourse,
                              description: e.target.value,
                            })
                          }
                          placeholder="Course description..."
                          rows="3"
                          className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-white"
                        />
                      </div>

                      {/* Technologies */}
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                          <Tag className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          value={newCourse.technologies.join(", ")}
                          onChange={(e) =>
                            setNewCourse({
                              ...newCourse,
                              technologies: e.target.value
                                .split(", ")
                                .filter((t) => t),
                            })
                          }
                          placeholder="Technologies (comma separated)..."
                          className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-white"
                        />
                      </div>

                      {/* Category */}
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                          <Award className="w-5 h-5 text-gray-400" />
                        </div>
                        <select
                          value={newCourse.category}
                          onChange={(e) =>
                            setNewCourse({
                              ...newCourse,
                              category: e.target.value,
                            })
                          }
                          className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-white"
                        >
                          <option value="">Select Category</option>
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Level */}
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                          <Users className="w-5 h-5 text-gray-400" />
                        </div>
                        <select
                          value={newCourse.level}
                          onChange={(e) =>
                            setNewCourse({
                              ...newCourse,
                              level: e.target.value,
                            })
                          }
                          className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-white"
                        >
                          <option value="">Select Level</option>
                          {levels.map((level) => (
                            <option key={level} value={level}>
                              {level}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Duration */}
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                          <Clock className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          value={newCourse.duration}
                          onChange={(e) =>
                            setNewCourse({
                              ...newCourse,
                              duration: e.target.value,
                            })
                          }
                          placeholder="Duration (e.g., 6 Months)"
                          className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-white"
                        />
                      </div>

                      {/* Original Price */}
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                          <DollarSign className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                          type="number"
                          value={newCourse.originalPrice}
                          onChange={(e) =>
                            setNewCourse({
                              ...newCourse,
                              originalPrice: e.target.value,
                            })
                          }
                          placeholder="Original Price (₹)"
                          className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-white"
                        />
                      </div>

                      {/* Current Price */}
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                          <DollarSign className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                          type="number"
                          value={newCourse.currentPrice}
                          onChange={(e) =>
                            setNewCourse({
                              ...newCourse,
                              currentPrice: e.target.value,
                            })
                          }
                          placeholder="Current Price (₹)"
                          className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-white"
                        />
                      </div>

                      {/* Instructor Selection */}
                      <div className="flex gap-3">
                        <div className="relative flex-1">
                          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                            <User className="w-5 h-5 text-gray-400" />
                          </div>
                          <select
                            value={newCourse.instructorName}
                            onChange={(e) => {
                              const selected = instructors.find(
                                (inst) => inst._id === e.target.value
                              );
                              if (selected) {
                                setNewCourse({
                                  ...newCourse,
                                  instructorName: selected.name,
                                  instructorAvatar: selected.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .slice(0, 2)
                                    .toUpperCase(),
                                });
                              }
                            }}
                            className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-white"
                          >
                            <option value="">Select Instructor</option>
                            {instructors.map((inst) => (
                              <option key={inst._id} value={inst._id}>
                                {inst.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <input
                          type="text"
                          value={newCourse.instructorAvatar}
                          onChange={(e) =>
                            setNewCourse({
                              ...newCourse,
                              instructorAvatar: e.target.value,
                            })
                          }
                          placeholder="Initials"
                          className="w-24 border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 bg-white text-center"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex justify-end space-x-4 pt-6 border-t border-gray-100">
                  <button
                    onClick={resetForm}
                    className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddCourse}
                    disabled={!newCourse.name.trim()}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    <Plus className="w-5 h-5" />
                    Add Course
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Course Preview */}
        {newCourse.name && (
          <div className="max-w-4xl mx-auto mt-8 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6">
              <h3 className="text-2xl font-bold text-white">Course Preview</h3>
              <p className="text-green-100 mt-2">
                Here's how your course will look
              </p>
            </div>
            <div className="p-6">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
                <h4 className="text-xl font-bold text-gray-800 mb-3">
                  {newCourse.name}
                </h4>
                {newCourse.description && (
                  <p className="text-gray-600 mb-4">{newCourse.description}</p>
                )}
                <div className="flex flex-wrap gap-2 mb-4">
                  {newCourse.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  {newCourse.category && (
                    <div className="text-center">
                      <div className="text-gray-500">Category</div>
                      <div className="font-semibold">{newCourse.category}</div>
                    </div>
                  )}
                  {newCourse.level && (
                    <div className="text-center">
                      <div className="text-gray-500">Level</div>
                      <div className="font-semibold">{newCourse.level}</div>
                    </div>
                  )}
                  {newCourse.duration && (
                    <div className="text-center">
                      <div className="text-gray-500">Duration</div>
                      <div className="font-semibold">{newCourse.duration}</div>
                    </div>
                  )}
                  {newCourse.instructorName && (
                    <div className="text-center">
                      <div className="text-gray-500">Instructor</div>
                      <div className="font-semibold">
                        {newCourse.instructorName}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddCoursesPage;
