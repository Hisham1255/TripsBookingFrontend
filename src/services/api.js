const BASE_URL = "https://tripsbooking.onrender.com";

// http://172.18.4.4:5277
// http://localhost:5277
export const API = {
  base: BASE_URL,

  login: `${BASE_URL}/api/auth/login`,
  register: `${BASE_URL}/api/auth/register`,

  // للمستخدم العادي
  salary: `${BASE_URL}/api/salary/my-salary`,
  menha: `${BASE_URL}/api/menha/my-menha`,

  // للأدمن
  salaryByEmpn: `${BASE_URL}/api/salary`,
  menhaByEmpn: `${BASE_URL}/api/menha`,
};
