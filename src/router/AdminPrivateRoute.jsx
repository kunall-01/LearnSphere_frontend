import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutAdmin } from "@/Features/admin/adminSlice";
import { api_adminverifytoken } from "@/utils/constants";
import api from "@/api/axiosConfig";

const AdminPrivateRoute = ({ children }) => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.admin.isAuthenticated);

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        await api.get(api_adminverifytoken);
      } catch (error) {
        dispatch(logoutAdmin());
      }
    };
    if (isAuthenticated) {
      verifyAuth();
    }
  }, [isAuthenticated, dispatch]);

  return isAuthenticated ? children : <Navigate to="/" />;
};

export default AdminPrivateRoute;
