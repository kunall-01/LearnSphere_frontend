export const USER_ROLES = {
  ADMIN: "admin",
  INSTRUCTOR: "instructor",
  STUDENT: "student",
};

export const COURSE_STATUS = {
  DRAFT: "Draft",
  PUBLISHED: "Published",
  ARCHIVED: "Archived",
};

export const NOTIFICATION_TYPES = {
  SUBMISSION: "submission",
  GRADE: "grade",
  ANNOUNCEMENT: "announcement",
};

const LiveUrl = "";
const localUrl = "http://localhost:5000/";
const baseurl = localUrl;

export const api_adminlogin = `${baseurl}api/admin/login`;
export const api_adminverifytoken = `${baseurl}api/admin/verify`;
export const api_adminLogout = `${baseurl}api/admin/logout`;
export const api_admininstructor = `${baseurl}api/admin/instructors`;

export const api_instructorlogin = `${baseurl}api/instructors/login`;
export const api_instructors = `${baseurl}api/instructors`;
export const api_instructorsverifytoken = `${baseurl}api/instructors/verify`;
export const api_courses = `${baseurl}api/courses`;
export const api_students = `${baseurl}api/students`;
