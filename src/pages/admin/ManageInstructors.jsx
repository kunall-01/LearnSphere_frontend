import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit,
  Trash2,
  UserX,
  UserCheck,
  Mail,
  Search,
  Eye,
  EyeOff,
  AlertTriangle,
} from "lucide-react";
import AdminLayout from "@/Components/layout/AdminLayout";
import { api_admininstructor } from "@/utils/constants";
import api from "@/api/axiosConfig";

function ManageInstructors() {
  const [instructors, setInstructors] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingInstructor, setEditingInstructor] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [instructorToDelete, setInstructorToDelete] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    fetchInstructors();
  }, []);

  const fetchInstructors = async () => {
    try {
      const res = await api.get(api_admininstructor);
      setInstructors(res.data);
    } catch (error) {
      console.error("Error fetching instructors:", error);
    }
  };

  const handleAddInstructor = async () => {
    if (formData.name && formData.email && formData.password) {
      try {
        const res = await api.post(api_admininstructor, {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });
        setInstructors([...instructors, res.data]);
        resetForm();
      } catch (error) {
        console.error("Error adding instructor:", error);
        alert("Error adding instructor. Please try again.");
      }
    } else {
      alert("Please fill in all fields.");
    }
  };

  const handleEditInstructor = (instructor) => {
    setEditingInstructor(instructor);
    setFormData({
      name: instructor.name,
      email: instructor.email,
      password: "", // Don't show existing password
    });
    setShowAddForm(true);
  };

  const handleUpdateInstructor = async () => {
    if (formData.name && formData.email) {
      try {
        const updateData = {
          name: formData.name,
          email: formData.email,
        };

        // Only include password if it's provided
        if (formData.password) {
          updateData.password = formData.password;
        }

        const res = await api.put(
          `${api_admininstructor}/${editingInstructor._id}`,
          updateData
        );
        setInstructors(
          instructors.map((ins) => (ins._id === res.data._id ? res.data : ins))
        );
        resetForm();
      } catch (error) {
        console.error("Error updating instructor:", error);
        alert("Error updating instructor. Please try again.");
      }
    } else {
      alert("Please fill in name and email fields.");
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      const res = await api.patch(`${api_admininstructor}/${id}/status`);
      setInstructors(
        instructors.map((ins) => (ins._id === res.data._id ? res.data : ins))
      );
    } catch (error) {
      console.error("Error toggling status:", error);
      alert("Error updating instructor status. Please try again.");
    }
  };

  const handleDeleteInstructor = async (id) => {
    try {
      await api.delete(`${api_admininstructor}/${id}`);
      setInstructors(instructors.filter((ins) => ins._id !== id));
    } catch (error) {
      console.error("Error deleting instructor:", error);
    }
  };

  const handleDeleteClick = (instructor) => {
    setInstructorToDelete(instructor);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      setInstructors(
        instructors.filter((ins) => ins._id !== instructorToDelete._id)
      );
      setShowDeleteModal(false);
      setInstructorToDelete(null);
      handleDeleteInstructor(instructorToDelete._id);
    } catch (error) {
      console.error("Error deleting instructor:", error);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
    setInstructorToDelete(null);
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", password: "" });
    setShowAddForm(false);
    setEditingInstructor(null);
    setShowPassword(false);
  };

  const filteredInstructors = instructors.filter(
    (instructor) =>
      instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      instructor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              Instructor Management
            </h1>
            <p className="text-gray-600 text-lg">
              Manage your teaching staff with ease
            </p>
          </div>

          {/* Search and Add Button */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search instructors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Instructor
            </button>
          </div>

          {/* Form Modal */}
          {showAddForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  {editingInstructor ? "Edit Instructor" : "Add New Instructor"}
                </h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Full Name"
                    required
                  />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Email"
                    required
                  />
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                      className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder={
                        editingInstructor
                          ? "New Password (leave empty to keep current)"
                          : "Password"
                      }
                      required={!editingInstructor}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
                <div className="flex gap-3 mt-8">
                  <button
                    onClick={
                      editingInstructor
                        ? handleUpdateInstructor
                        : handleAddInstructor
                    }
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 rounded-xl font-semibold transition-all duration-300"
                  >
                    {editingInstructor ? "Update" : "Add"} Instructor
                  </button>
                  <button
                    onClick={resetForm}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-xl font-semibold transition-all duration-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Instructor Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredInstructors.map((instructor) => (
              <div
                key={instructor._id}
                className={`bg-white rounded-2xl shadow-lg p-6 border-l-4 hover:shadow-xl transition-all duration-300 ${
                  instructor.status === "active"
                    ? "border-green-500"
                    : "border-red-500"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                        instructor.status === "active"
                          ? "bg-gradient-to-r from-purple-500 to-pink-500"
                          : "bg-gray-400"
                      }`}
                    >
                      {instructor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {instructor.name}
                      </h3>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Mail className="w-4 h-4" />
                        {instructor.email}
                      </div>
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      instructor.status === "active"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {instructor.status}
                  </div>
                </div>

                <div className="text-sm text-gray-500 mb-4">
                  Joined: {new Date(instructor.joinDate).toLocaleDateString()}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditInstructor(instructor)}
                    className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-200"
                  >
                    <Edit className="w-4 h-4" /> Edit
                  </button>
                  <button
                    onClick={() => handleToggleStatus(instructor._id)}
                    className={`flex-1 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-200 ${
                      instructor.status === "active"
                        ? "bg-red-50 hover:bg-red-100 text-red-600"
                        : "bg-green-50 hover:bg-green-100 text-green-600"
                    }`}
                  >
                    {instructor.status === "active" ? (
                      <>
                        <UserX className="w-4 h-4" /> Block
                      </>
                    ) : (
                      <>
                        <UserCheck className="w-4 h-4" /> Unblock
                      </>
                    )}
                  </button>
                  <button
                    // onClick={() => handleDeleteInstructor(instructor._id)}

                    onClick={() => handleDeleteClick(instructor)}
                    className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-lg transition-all duration-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredInstructors.length === 0 && (
            <div className="text-center py-12">
              <div className="bg-white rounded-2xl p-8 max-w-md mx-auto shadow-lg">
                <div className="text-gray-400 mb-4">
                  <UserX className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  No instructors found
                </h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm
                    ? "No instructors match your search criteria."
                    : "Get started by adding your first instructor."}
                </p>
                {!searchTerm && (
                  <button
                    onClick={() => setShowAddForm(true)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                  >
                    Add First Instructor
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Delete Confirmation Modal */}
          {showDeleteModal && (
            <div className="fixed inset-0 bg-opacity-10 backdrop-blur-sm flex items-center justify-center p-4 z-50">
              <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-3xl p-8 max-w-md w-full shadow-2xl border border-white border-opacity-30">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-gradient-to-r from-red-100 to-red-200 p-3 rounded-full shadow-lg">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      Delete Instructor
                    </h3>
                    <p className="text-gray-600 text-sm">
                      This action cannot be undone
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-gray-700 mb-3">
                    Are you sure you want to delete this instructor?
                  </p>
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                        {instructorToDelete?.name
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">
                          {instructorToDelete?.name}
                        </p>
                        <p className="text-sm text-gray-600">
                          {instructorToDelete?.email}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleDeleteConfirm}
                    className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                  <button
                    onClick={handleDeleteCancel}
                    className="flex-1 bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-800 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export default ManageInstructors;
