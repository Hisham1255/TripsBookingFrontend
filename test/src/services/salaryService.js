export const getMySalary = async (token) => {
    const res = await fetch(
      "http://localhost:5277/api/salary/my-salary",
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

  export const getMyMenha = async (token) => {
    const res = await fetch("http://localhost:5277/api/menha/my-menha", {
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