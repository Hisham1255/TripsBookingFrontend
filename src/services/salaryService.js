import { API } from "@/services/api";

export const getMySalary = async (token, year, month) => {
  const res = await fetch(
    `${API.salary}?year=${year}&month=${month}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (res.status === 401) {
    window.location.href = "/login";
    return null;
  }

  if (!res.ok) {
    throw new Error("API Error");
  }

  return res.json();
};



export const getMyMenha = async (token, year, month) => {
  const url = `${API.menha}?year=${year}&month=${month}`;

  console.log(url);

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  console.log("Status:", res.status);

  if (!res.ok) {
    const text = await res.text();
    console.log(text);
    throw new Error(text);
  }

  return res.json();
};

  export async function getSalaryByEmpn(token,empn,year,month) {
    const res = await fetch(
      `${API.base}/api/salary/${empn}?year=${year}&month=${month}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  
    return res.json();
  }
  
  export const getMenhaByEmpn = async (token, empn,year,month) => {
    const res = await fetch(`${API.base}/api/menha/${empn}?year=${year}&month=${month}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  
    if (res.status === 401) {
      window.location.href = "/login";
      return null;
    }
  
    if (!res.ok) {
      throw new Error("API Error");
    }
  
    return res.json();
  };