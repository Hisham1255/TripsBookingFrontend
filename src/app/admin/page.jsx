"use client";


import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {getSalaryByEmpn,getMenhaByEmpn,} from "@/services/salaryService";
import { getToken, logout } from "@/services/authService";
import { API } from "@/services/api";




const months = [
  { value: 1, name: "يناير" },
  { value: 2, name: "فبراير" },
  { value: 3, name: "مارس" },
  { value: 4, name: "أبريل" },
  { value: 5, name: "مايو" },
  { value: 6, name: "يونيو" },
  { value: 7, name: "يوليو" },
  { value: 8, name: "أغسطس" },
  { value: 9, name: "سبتمبر" },
  { value: 10, name: "أكتوبر" },
  { value: 11, name: "نوفمبر" },
  { value: 12, name: "ديسمبر" },
];

const years = [];

for (let y = 2024; y <= 2026; y++) {
  years.push(y);
}

export default function Dashboard() {
  const router = useRouter();

  const [selected, setSelected] = useState("salary");
  const [data, setData] = useState(null);
  const [empn, setEmpn] = useState("");
  const empName = data?.name || data?.employeeName;

  const [loading, setLoading] = useState(false);

  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);

  const summary = data?.summary;
  
  const cardClass =
    "relative overflow-hidden bg-white/10 border border-white/10 rounded-xl p-3 text-center transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.04] hover:border-cyan-400/60 hover:shadow-[0_0_35px_rgba(34,211,238,0.35)] hover:bg-white/15 cursor-pointer backdrop-blur-md";

  const fadeIn =
    "opacity-0 translate-y-4 animate-[fadeIn_0.5s_ease-out_forwards]";

    const handleSearch = async (type) => {
      if (!empn) {
        alert("اكتب رقم الموظف");
        return;
      }
    
      const token = getToken();
      setLoading(true);
    
      try {
        let result;
    
        if (type === "salary") {
          result = await getSalaryByEmpn(token, empn, year, month);
        } else {
          result = await getMenhaByEmpn(token, empn, year, month);
        }
    
        setData(result);
      } catch (err) {
        alert("لم يتم العثور على بيانات");
        setData(null);
      }
    
      setLoading(false);
    };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const handleChangePassword = async () => {
    const currentPassword = prompt("Current password");
    const newPassword = prompt("New password");

    if (!currentPassword || !newPassword) return;

    const token = getToken();

    const res = await fetch(
      `${API.base}/api/auth/reset-password`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      }
    );

    alert(res.ok ? "Password updated successfully" : "Failed to update password");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0f2027] text-white">
        <div className="w-14 h-14 border-4 border-white/20 border-t-cyan-400 rounded-full animate-spin mb-4"></div>
        <h2>Loading data...</h2>
      </div>
    );
  }

  const ItemGrid = ({ title, items }) => (
    <div className={fadeIn}>
      <h3 className="text-center text-cyan-400 text-xl my-5">
        {title}
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {items
          ?.filter((item) => Number(item.value ?? 0) !== 0)
          .map((item, i) => (
            <div
              key={i}
              className={cardClass}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="text-gray-300 text-sm">{item.label}</div>
              <div className="font-bold">
                {Number(item.value ?? 0).toFixed(2)}
              </div>
            </div>
          ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] p-5 pb-24 flex flex-col">

      {/* glow background */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-400/20 blur-[90px] -top-24 -right-24 rounded-full"></div>

      <div className="relative w-full max-w-6xl mx-auto backdrop-blur-2xl bg-white/10 border border-white/10 text-white rounded-2xl p-6 shadow-2xl">

        {/* TOP BAR */}
        <div className="flex gap-3 mb-4">
          <button onClick={handleChangePassword} className={cardClass}>
            Change Password
          </button>

          <button onClick={handleLogout} className={cardClass}>
            Logout
          </button>
        </div>

        <h2 className="text-center text-3xl mb-5">
          💼 أجور العاملين شركة أنربك
        </h2>



        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 mb-6">

  {/* رقم الموظف */}
  <input
    type="number"
    placeholder="رقم الموظف"
    value={empn}
    onChange={(e) => {
      setEmpn(e.target.value);
      setData(null);
    }}
    className="flex-1 min-w-[180px] px-4 py-3 rounded-xl bg-white/10 border border-cyan-400/30 backdrop-blur-md text-white"
  />

  {/* مرتب / منحة */}
  <select
    value={selected}
    onChange={(e) => {
      const value = e.target.value;
      setSelected(value);
      setData(null);
    }}
    className="px-4 py-3 rounded-xl bg-white/10 border border-cyan-400/30 backdrop-blur-md text-cyan-300"
  >
    <option value="salary">مرتب</option>
    <option value="menha">منحة</option>
  </select>

  {/* السنة */}
  <select
    value={year}
    onChange={(e) => {
      setYear(Number(e.target.value));
      setData(null);
    }}
    className="px-4 py-3 rounded-xl bg-white/10 border border-cyan-400/30 backdrop-blur-md text-cyan-300"
  >
    {years.map((y) => (
      <option key={y} value={y}>
        {y}
      </option>
    ))}
  </select>

  {/* الشهر */}
  <select
    value={month}
    onChange={(e) => {
      setMonth(Number(e.target.value));
      setData(null);
    }}
    className="px-4 py-3 rounded-xl bg-white/10 border border-cyan-400/30 backdrop-blur-md text-cyan-300"
  >
    {months.map((m) => (
      <option key={m.value} value={m.value}>
        {m.name}
      </option>
    ))}
  </select>

  {/* بحث */}
  <button
    onClick={() => handleSearch(selected)}
    className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 transition"
  >
    🔍 بحث
  </button>

  {/* طباعة */}
  {data && (
    <button
      onClick={() => {
        if (selected === "salary") {
          window.open(
            `/report?empn=${empn}&year=${year}&month=${month}`,
            "_blank"
          );
        } else {
          window.open(
            `/menhaReport?empn=${empn}&year=${year}&month=${month}`,
            "_blank"
          );
        }
      }}
      className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 transition"
    >
      🖨️ طباعة
    </button>
  )}

</div>

{empName && (
  <div className="text-center text-cyan-300 text-lg mb-4">
    👤 {empName}
  </div>
)}


        {/* SALARY */}
        {selected === "salary" && data && (
          <>
            <ItemGrid title="الاستحقاقات" items={data?.earnings} />
            <ItemGrid title="الاستقطاعات" items={data?.deductions} />

            {/* GROUPED */}
            <div className={fadeIn}>
              <h3 className="text-center text-cyan-400 text-xl my-5">
                {/* الاستقطاعات بالأرصدة */}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data?.groupedDeductions
                  ?.map((group, i) => {
                    const qest = group.items?.find(x => x.name === "قسط");
                    const rased = group.items?.find(x => x.name === "رصيد");

                    const q = Number(qest?.value ?? 0);
                    const r = Number(rased?.value ?? 0);

                    // if (q === 0 && r === 0) return null;

                    return (
                      <div
                        key={i}
                        className={cardClass}
                        style={{ animationDelay: `${i * 80}ms` }}
                      >
                        <div className="text-cyan-300 text-sm mb-3">
                          {group.label}
                        </div>

                        <div className="grid grid-cols-2 gap-3">

                          {/* {r !== 0 && ( */}
                            <div>
                              <div className="text-gray-300 text-xs">رصيد</div>
                              <div className="font-bold">{r.toFixed(2)}</div>
                            </div>
                          {/* )} */}
                                 {/* {q !== 0 && ( */}
                            <div>
                              <div className="text-gray-300 text-xs">قسط</div>
                              <div className="font-bold">{q.toFixed(2)}</div>
                            </div>
                          {/* )} */}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* SUMMARY */}
            <div className={`${fadeIn} mt-8`}>
              <h3 className="text-center text-cyan-400 text-xl mb-5">
                 Summary
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <div className={cardClass}>
                  <h4>صافى الراتب</h4>
                  <h1 className="text-2xl font-bold mt-2">
                  {summary?.netSalary?.toFixed(2)} 
                  </h1>
                </div>

          
                <div className={cardClass}>
                  <h4>إجمالى إستقطاعات </h4>
                  <h2 className="text-xl font-bold mt-2">
                  {summary?.totalDeductions?.toFixed(2)} 
                  </h2>
                </div>

                <div className={cardClass}>
                  <h4>إجمالى إستحقاقات</h4>
                  <h2 className="text-xl font-bold mt-2">
                    {summary?.totalEarnings?.toFixed(2)}  
                  </h2>
                </div>

          

              </div>
            </div>

         
     

            {/* <div className="mt-16 flex justify-center gap-4">

{selected === "salary" && (
  <button
    onClick={() => {
      if (!empn) return alert("اكتب رقم الموظف أولاً");
      window.open(
        `/report?empn=${empn}&year=${year}&month=${month}`,
        "_blank"
      );
    }}
    className={cardClass}
  >
    🖨 طباعة القسيمة
  </button>
)}

</div> */}


          </>
        )}
{/* MENHA */}
{selected === "menha" && data && (
  <>
    <ItemGrid title="الاستحقاقات" items={data?.earnings} />
    <ItemGrid title="الاستقطاعات" items={data?.deductions} />

    {/* GROUPED DEDUCTIONS */}
    <div className={fadeIn}>
      <h3 className="text-center text-cyan-400 text-xl my-5">
        الاستقطاعات بالأرصدة
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data?.groupedDeductions?.map((group, i) => {
          const qest = group.items?.find(x => x.name === "قسط");
          const rased = group.items?.find(x => x.name === "رصيد");

          const q = Number(qest?.value ?? 0);
          const r = Number(rased?.value ?? 0);

          // if (q === 0 && r === 0) return null;

          return (
            <div
              key={i}
              className={cardClass}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="text-cyan-300 text-sm mb-3">
                {group.label}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* {r !== 0 && ( */}
                  <div>
                    <div className="text-gray-300 text-xs">رصيد</div>
                    <div className="font-bold">{r.toFixed(2)}</div>
                  </div>
                {/* )} */}

                {/* {q !== 0 && ( */}
                  <div>
                    <div className="text-gray-300 text-xs">قسط</div>
                    <div className="font-bold">{q.toFixed(2)}</div>
                  </div>
                {/* )} */}
              </div>
            </div>
          );
        })}
      </div>
    </div>

    {/* SUMMARY */}
    <div className={`${fadeIn} mt-8`}>
      <h3 className="text-center text-cyan-400 text-xl mb-5">
        Summary
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className={cardClass}>
          <h4>صافى المنحة</h4>
          <h1 className="text-2xl font-bold mt-2">
            {Number(data?.summary?.netSalary ?? 0).toFixed(2)}
          </h1>
        </div>

        <div className={cardClass}>
          <h4>إجمالى الاستقطاعات</h4>
          <h2 className="text-xl font-bold mt-2">
            {Number(data?.summary?.totalDeductions ?? 0).toFixed(2)}
          </h2>
        </div>

        <div className={cardClass}>
          <h4>إجمالى الاستحقاقات</h4>
          <h2 className="text-xl font-bold mt-2">
            {Number(data?.summary?.totalEarnings ?? 0).toFixed(2)}
          </h2>
        </div>

      </div>
    </div>

    {/* <div className="mt-16 flex justify-center gap-4">
    {selected === "menha" && (
  <button
    onClick={() => {
      if (!empn) return alert("اكتب رقم الموظف أولاً");
      window.open(
        `/menhaReport?empn=${empn}&year=${year}&month=${month}`,
        "_blank");
    }}
    className={cardClass}
  >
    🖨 طباعة المنحة
  </button>
)}</div> */}

  </>
)}

      </div>

      {/* FOOTER */}
      {/* <footer className="fixed bottom-3 left-1/2 -translate-x-1/2 w-[98%] max-w-6xl backdrop-blur-xl bg-white/10 border border-white/10 rounded-xl px-4 py-3 flex items-center justify-center gap-3 text-white text-sm">

<div className="flex items-center gap-3">
  <div>📧 Anismohamed16@yahoo.com</div>
  <div>•</div>
  <div>☎️ 5652</div>
  <div>•</div>
  <div>📱 01143872658</div>
  <div>•</div>
  <div className="text-gray-200 font-semibold">
    © Mohamed Hisham 2026
  </div>
</div>

</footer> */}

      {/* animation keyframes */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}