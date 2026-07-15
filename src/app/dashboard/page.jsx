"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getMySalary, getMyMenha } from "@/services/salaryService";
import { getToken, logout } from "@/services/authService";
import { API } from "@/services/api";
import { formatNumber } from "@/utils/formatNumber";

export default function Dashboard() {
  const router = useRouter();

  const [selected, setSelected] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const currentDate = new Date();
const [year, setYear] = useState(currentDate.getFullYear());
const [month, setMonth] = useState(currentDate.getMonth() + 1);

const years = [];
for (let y = 2024; y <= currentDate.getFullYear(); y++) {
  years.push(y);
}

const months = [
  { value: 1, label: "يناير" },{ value: 2, label: "فبراير" },{ value: 3, label: "مارس" },{ value: 4, label: "أبريل" },
  { value: 5, label: "مايو" } , { value: 6, label: "يونيو" },{ value: 7, label: "يوليو" },{ value: 8, label: "أغسطس" }
  ,{ value: 9, label: "سبتمبر" },{ value: 10, label: "أكتوبر" },{ value: 11, label: "نوفمبر" },{ value: 12, label: "ديسمبر" },];

  const summary = data?.summary;
  
  const cardClass =
    "relative overflow-hidden bg-white/10 border border-white/10 rounded-xl p-3 text-center transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.04] hover:border-cyan-400/60 hover:shadow-[0_0_35px_rgba(34,211,238,0.35)] hover:bg-white/15 cursor-pointer backdrop-blur-md";

  const fadeIn =
    "opacity-0 translate-y-4 animate-[fadeIn_0.5s_ease-out_forwards]";

  useEffect(() => {
    if (!selected) {
      setData(null);
      return;
    }

    const token = getToken();

    if (!token) {
      router.push(`/report?year=${year}&month=${month}`);
      return;
    }

    setLoading(true);
    setData(null);

    const fetchData =
      selected === "salary"
        ? getMySalary
        : selected === "menha"
        ? getMyMenha
        : null;

    if (!fetchData) {
      setLoading(false);
      return;
    }

    fetchData(token, year, month)
    .then((res) => {

      console.log(
        "groups count",
        res.groupedDeductions?.length
      );

      setData(res);
    })
    .catch((err) => {
      console.log(err);
      setData(null);
      alert("لا توجد بيانات لهذا الشهر");
    })
    .finally(() => {setLoading(false);});
  }, [selected , year, month]);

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
              {formatNumber(item.value)}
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
           أجور العاملين شركة أنربك
        </h2>


        {/* SELECT */}
        <select
  value={selected}
  onChange={(e) => setSelected(e.target.value)}
  className="w-full p-3 rounded-lg text-cyan-400 bg-white/10 mb-6 focus:ring-2 focus:ring-cyan-400 outline-none"
  style={{ color: "#22d3ee" }}
>
  <option value="">-- اختر --</option>
  <option value="salary">مرتب</option>
  <option value="menha">منحة</option>
</select>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-xl mb-6">

{/* السنة */}
<div>
  <label className="text-cyan-300 text-sm mb-2 block">
    📅 السنة
  </label>
  <select
    value={year}
    onChange={(e) => setYear(Number(e.target.value))}
    className="w-full bg-transparent border border-cyan-500/30 rounded-xl p-3 text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 outline-none"
  >
    {years.map((y) => (
      <option key={y} value={y} className="text-black">
        {y}
      </option>
    ))}
  </select>
</div>

{/* الشهر */}
<div>
  <label className="text-cyan-300 text-sm mb-2 block">
    🗓️ الشهر
  </label>
  <select
    value={month}
    onChange={(e) => setMonth(Number(e.target.value))}
    className="w-full bg-transparent border border-cyan-500/30 rounded-xl p-3 text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 outline-none"
  >
    {months.map((m) => (
      <option key={m.value} value={m.value} className="text-black">
        {m.label}
      </option>
    ))}
  </select>
</div>

{/* زرار الطباعة */}
<div className="flex items-end">
  <button
    onClick={() =>
      window.open(
        selected === "salary"
          ? `/report?year=${year}&month=${month}`
          : `/menhaReport?year=${year}&month=${month}`,
        "_blank"
      )
    }
    disabled={!selected}
    className={`w-full p-3 rounded-xl font-semibold transition-all duration-300
      ${
        !selected
          ? "bg-gray-500/50 text-gray-300 cursor-not-allowed"
          : "bg-cyan-500 hover:bg-cyan-400 text-white hover:scale-[1.02] shadow-lg"
      }`}
  >
    🖨️ طباعة 
  </button>
</div>

</div>

        {/* SALARY */}
        {selected === "salary" && data && (
          <>
            <ItemGrid title="الاستحقاقات" items={data?.earnings} />
            <ItemGrid title="الاستقطاعات" items={data?.deductions} />

            {/* GROUPED */}
            <div className={fadeIn}>
              <h3 className="text-center text-cyan-400 text-xl my-5">
                الاستقطاعات بالأرصدة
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
                              <div className="font-bold">{formatNumber(r)}</div>
                            </div>
                          {/* )} */}
                                 {/* {q !== 0 && ( */}
                            <div>
                              <div className="text-gray-300 text-xs">قسط</div>
                              <div className="font-bold">{formatNumber(q)}</div>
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
                  {formatNumber(summary?.netSalary)}
                  </h1>
                </div>

          
                <div className={cardClass}>
                  <h4>إجمالى إستقطاعات </h4>
                  <h2 className="text-xl font-bold mt-2">
                  {formatNumber(summary?.totalDeductions)}
                  </h2>
                </div>

                <div className={cardClass}>
                  <h4>إجمالى إستحقاقات</h4>
                  <h2 className="text-xl font-bold mt-2">
                  {formatNumber(summary?.totalEarnings)}  
                  </h2>
                </div>

          

              </div>
            </div>

            {/* <div className="mt-16 flex justify-center">
  <button
    onClick={() => window.open( `/report?year=${year}&month=${month}`,
      "_blank")}
    className={`${cardClass} px-6 py-3`}
  >
    🖨 طباعة القسيمة
  </button>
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
          {formatNumber(data?.summary?.netSalary)}
          </h1>
        </div>

        <div className={cardClass}>
          <h4>إجمالى الاستقطاعات</h4>
          <h2 className="text-xl font-bold mt-2">
          {formatNumber(data?.summary?.totalDeductions)}
          </h2>
        </div>

        <div className={cardClass}>
          <h4>إجمالى الاستحقاقات</h4>
          <h2 className="text-xl font-bold mt-2">
          {formatNumber(data?.summary?.totalEarnings)}
          </h2>
        </div>

      </div>
    </div>


    {/* <div className="mt-16 flex justify-center">
  <button
    onClick={() => window.open(  `/menhaReport?year=${year}&month=${month}`,
      "_blank")}
    className={`${cardClass} px-6 py-3`}
  >
    🖨 طباعة المنحة
  </button>
</div> */}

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