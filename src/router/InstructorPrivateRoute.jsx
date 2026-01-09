import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { loginInstructor } from "@/Features/instructor/instructorSlice";
import { api_instructorsverifytoken } from "@/utils/constants";
import api from "@/api/axiosConfig";

const InstructorPrivateRoute = ({ children }) => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(
    (state) => state.instructor.isAuthenticated
  );

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        await api.get(api_instructorsverifytoken);
      } catch (error) {
        dispatch(loginInstructor());
      }
    };
    if (isAuthenticated) {
      verifyAuth();
    }
  }, [isAuthenticated, dispatch]);

  return isAuthenticated ? children : <Navigate to="/" />;
};

export default InstructorPrivateRoute;
