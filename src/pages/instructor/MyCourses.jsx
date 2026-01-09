import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import CourseCard from "@/Components/instructor/CourseCard";
const MyCourses = () => {
  const sampleCourses = [
    {
      id: 1,
      title: "Introduction to React",
      students: 45,
      progress: 75,
      thumbnail:
        "https://via.placeholder.com/300x200/3B82F6/ffffff?text=React+Course",
      category: "Frontend",
      rating: 4.8,
      duration: "6 weeks",
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      students: 32,
      progress: 60,
      thumbnail:
        "https://via.placeholder.com/300x200/F59E0B/ffffff?text=JavaScript+Course",
      category: "Programming",
      rating: 4.9,
      duration: "8 weeks",
    },
    {
      id: 3,
      title: "UI/UX Design Fundamentals",

      students: 28,
      progress: 45,
      thumbnail:
        "https://via.placeholder.com/300x200/10B981/ffffff?text=UI%2FUX+Design",
      category: "Design",
      rating: 4.7,
      duration: "4 weeks",
    },
  ];
  const [courses, setCourses] = useState(sampleCourses);
  const [filter, setFilter] = useState("all");

  const handleEdit = (course) => {
    console.log("Edit course:", course);
  };

  const handleDelete = (courseId) => {
    setCourses(courses.filter((course) => course.id !== courseId));
  };

  const filteredCourses = courses.filter((course) => {
    if (filter === "all") return true;
    return course.category.toLowerCase() === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">My Courses</h1>
        <div className="flex items-center space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="frontend">Frontend</option>
            <option value="programming">Programming</option>
            <option value="design">Design</option>
          </select>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="h-4 w-4 mr-2 inline" />
            Add Course
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default MyCourses;
