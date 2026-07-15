"use client";

import { useEffect, useState } from "react";
import {getMyMenha,getMenhaByEmpn} from "@/services/salaryService";
import { useSearchParams } from "next/navigation";
import { getToken } from "@/services/authService";



export default function SalaryReport() {

    const [data, setData] = useState(null);

    const [loading, setLoading] = useState(true);

    const searchParams = useSearchParams();


    const year = searchParams.get("year");
const month = searchParams.get("month");

const empn = searchParams.get("empn");
const type = searchParams.get("type");

const monthNames = {1: "يناير",2: "فبراير",3: "مارس",4: "أبريل",5: "مايو",6: "يونيو",7: "يوليو",8: "أغسطس",9: "سبتمبر",10: "أكتوبر",11: "نوفمبر",12: "ديسمبر",};

const reportMonth = month
  ? monthNames[Number(month)]
  : monthNames[data?.month];

const reportYear = year || data?.year;

useEffect(() => {
  const loadData = async () => {
    try {
      const token = getToken();

      let res;

      if (empn) {
        // لو فيه empn يبقى أدمن
        res = await getMenhaByEmpn(token, empn, year, month);
      } else {
        // المستخدم العادي
        res = await getMyMenha(token, year, month);
      }

      setData(res);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  loadData();
}, [empn, year, month]);

      if (loading) {

        return (
          <div className="min-h-screen flex items-center justify-center">
            Loading...
          </div>
        );
      
      }

      if (!data) {
        return (
          <div className="min-h-screen flex items-center justify-center">
            حدث خطأ أثناء تحميل البيانات
          </div>
        );
      }

    // ===========================
    // بيانات الموظف (تجريبية)
    // ===========================
  
    const employee = {
      empNo: data?.empn,
      name: data?.name,
      yearly: data?.sanawi,
      casual: data?.arda,
      sick: data?.maradi,
      net: data?.summary?.netSalary,
    };
  
    // ===========================


    // ===========================
    // تقسيم كل عنصرين في صف
    // ===========================
  
    const makeRows4 = (arr) => {
        const rows = [];
      
        for (let i = 0; i < arr.length; i += 4) {
          rows.push([
            arr[i],
            arr[i + 1] || null,
            arr[i + 2] || null,
            arr[i + 3] || null,
          ]);
        }
      
        return rows;
      };


      const makeRows2 = (arr) => {
        const rows = [];
      
        for (let i = 0; i < arr.length; i += 2) {
          rows.push([
            arr[i],
            arr[i + 1] || null,
          ]);
        }
      
        return rows;
      };
      
  
      const earnings = data?.earnings || [];
      const deductions = data?.deductions || [];
      const groupedDeductions = data?.groupedDeductions || [];

    const groupedRows = makeRows2(
        groupedDeductions.filter(group =>
          group.items.some(item => Number(item.value) > 0)
        )
      );

    const earningsOrder = [
        "DYWORK",
        "BSAL",
        "INSOVER",
        "VEXPER",
        "VSTAT",
        "PDL_SPECIAL",
        "PDL_MEAL",
        "PWORK",
        "PDL_TKRIR",
        "PTMSIL",
        "OTHER_DEUS",
        "INS2019",
        "Pincentive",
      ];

      const deductionsOrder = [
        "SOS_SAL",
        "SOS_SAL_MOSAHMA",
        "VTKMELE",
        "VTAX",
        "TEL_NET",
        "VSICK_MSHMA",
        "V_HEJ",
        "VAL_KAIR",
        "FARK",
      ];
      const sortedEarnings = [
        ...earningsOrder
          .map(code => earnings.find(item => item.code === code))
          .filter(Boolean),
      
        ...earnings.filter(
          item => !earningsOrder.includes(item.code)
        ),
      ];
  
      const sortedDeductions = [
        ...deductionsOrder
          .map(code => deductions.find(item => item.code === code))
          .filter(Boolean),
      
        ...deductions.filter(
          item => !deductionsOrder.includes(item.code)
        ),
      ];

  
      const earningRows = makeRows4(sortedEarnings);
      const deductionRows = makeRows4(sortedDeductions);

 

  const totalEarnings = data.summary.totalEarnings;

  const totalDeductions = data.summary.totalDeductions;
  
  const netSalary = data.summary.netSalary;
  
    // ===========================
//    الارقام العشريه 
const formatNumber = (value) =>
  new Intl.NumberFormat("ar-EG-u-nu-arab", {
    useGrouping: false,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value ?? 0);


    return (
  
      <div className="min-h-screen bg-gray-200 py-0">
  
        <div className="w-[210mm] bg-white mx-auto p-4">
  
          {/* Header */}
          <div className=" pb-2 mb-2">
            <h1 className="text-center text-3xl font-bold mt-2">
            قسيمة صرف منحة {reportMonth} {reportYear}
            </h1>
  
          </div>
          {/* بيانات الموظف */}
  
          <table className="w-full table-fixed border-collapse border border-black text-center text-sm mb-3">
  <tbody>
    <tr>
      <td className="border p-2 font-bold w-[15%]">رقم القيد</td>
      <td className="border w-[20%]">{Number(employee.empNo).toLocaleString("ar-EG", {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
  useGrouping: false,
})}</td>

      <td className="border p-2 font-bold w-[15%]">الاسم</td>
      <td className="border w-[30%] font-bold">{employee.name}</td>
    </tr>

    <tr>
      <td className="border p-2 font-bold">صافي المنحة</td>
      <td className="border font-bold text-lg" colSpan={3}>
      {formatNumber(netSalary)}
      </td>
    </tr>
  </tbody>
</table>
          {/* ================= الاستحقاقات ================= */}

<div className="bg-gray-200 border border-black py-1 text-center font-bold text-base">
  الاستحقاقات
</div>

<table className="w-full table-fixed border-collapse border border-black text-sm mb-1">

  <thead>

    <tr className="border border-black p-1 text-center align-middle">

      <th className="border border-black p-1 w-1/6">
        البند
      </th>

      <th className="border border-black p-1 w-1/6">
        القيمة
      </th>

      <th className="border border-black p-1 w-1/6">
        البند
      </th>

      <th className="border border-black p-1 w-1/6">
        القيمة
      </th>

      <th className="border border-black p-1 w-1/6">
        البند
      </th>

      <th className="border border-black p-1 w-1/6">
        القيمة
      </th>

      <th className="border border-black p-1 w-1/6">
        البند
      </th>

      <th className="border border-black p-1 w-1/6">
        القيمة
      </th>
    </tr>

  </thead>

  <tbody>

    {earningRows.map((row, index) => (

      <tr key={index}>

        <td className="border border-black p-2 text-center align-middle">
          {row[0]?.label || ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {formatNumber(row[0]?.value) ?? ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {row[1]?.label || ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {formatNumber(row[1]?.value) ?? ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {row[2]?.label || ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {formatNumber(row[2]?.value) ?? ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {row[3]?.label || ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {formatNumber(row[3]?.value) ?? ""}
        </td>

      </tr>

    ))}

  </tbody>

</table>
{/* ================= الاستقطاعات ================= */}

<div className="bg-gray-200 border border-black py-1 text-center font-bold text-base">
  الاستقطاعات
</div>

<table className="w-full table-fixed border-collapse border border-black text-center text-sm mb-1">

  <thead>

    <tr className="bg-gray-100">

      <th className="border border-black p-1 w-1/6">
        البند
      </th>

      <th className="border border-black p-1 w-1/6">
        القيمة
      </th>

      <th className="border border-black p-1 w-1/6">
        البند
      </th>

      <th className="border border-black p-1 w-1/6">
        القيمة
      </th>

      <th className="border border-black p-1 w-1/6">
        البند
      </th>

      <th className="border border-black p-1 w-1/6">
        القيمة
      </th>

      <th className="border border-black p-1 w-1/6">
        البند
      </th>

      <th className="border border-black p-1 w-1/6">
        القيمة
      </th>

    </tr>

  </thead>

  <tbody>

    {deductionRows.map((row, index) => (

      <tr key={index}>

        <td className="border border-black p-2 text-center align-middle">
          {row[0]?.label || ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {formatNumber(row[0]?.value) ?? ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {row[1]?.label || ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {formatNumber(row[1]?.value) ?? ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {row[2]?.label || ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {formatNumber(row[2]?.value) ?? ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {row[3]?.label || ""}
        </td>

        <td className="border border-black p-2 text-center align-middle">
          {formatNumber(row[3]?.value) ?? ""}
        </td>

      </tr>

    ))}

  </tbody>

</table>


{/* <div className="bg-gray-200 border border-black py-1 text-center font-bold text-base">
  الأقساط والأرصدة
</div> */}

<table className="w-full table-fixed border-collapse border border-black text-sm mb-3">

  <thead>
    <tr>
      <th className="border p-1 text-center align-middle">البند</th>
      <th className="border p-1 text-center align-middle">القسط</th>
      <th className="border p-1 text-center align-middle">الرصيد</th>

      <th className="border p-1 text-center align-middle">البند</th>
      <th className="border p-1 text-center align-middle">القسط</th>
      <th className="border p-1 text-center align-middle">الرصيد</th>
    </tr>
  </thead>

  <tbody>
    {groupedRows.map((row, index) => (
      <tr key={index}>

        {/* أول عنصر */}
        <td className="border p-1 text-center align-middle">
          {row[0]?.label || ""}
        </td>

        <td className="border p-1 text-center align-middle">
          {row[0]
            ? formatNumber(
              row[0].items.find(i => i.name === "قسط")?.value
            )
            : ""}
        </td>

        <td className="border p-1 text-center align-middle">
          {row[0]
            ? formatNumber(
              row[0].items.find(i => i.name === "رصيد")?.value
            )
            : ""}
        </td>

        {/* ثاني عنصر */}
        <td className="border p-1 text-center align-middle">
          {row[1]?.label || ""}
        </td>

        <td className="border p-1 text-center align-middle">
          {row[1]
            ? formatNumber(
              row[1].items.find(i => i.name === "قسط")?.value
            )
            
            : ""}
        </td>

        <td className="border p-1 text-center align-middle">
          {row[1]
            ? formatNumber(
              row[1].items.find(i => i.name === "رصيد")?.value
            )
            : ""}
        </td>

      </tr>
    ))}
  </tbody>

</table>




<div className="mt-3">

  <table className="w-full table-fixed border-collapse border border-black text-center">

    <tbody>

      <tr>

        <td className="border border-black py-1 px-2 font-bold text-sm">
          إجمالي الاستحقاقات
        </td>

        <td className="border border-black py-1 px-2 font-bold text-sm">
        {formatNumber(totalEarnings)}
        </td>

        <td className="border border-black py-1 px-2 font-bold text-sm">
          إجمالي الاستقطاعات
        </td>

        <td className="border border-black py-1 px-2 font-bold text-sm">
        {formatNumber(totalDeductions)}
        </td>

        <td className="border border-black py-1 px-2 font-bold text-sm">
          صافي المرتب
        </td>

        <td className="border border-black py-1 px-2 font-bold text-sm">
        {formatNumber(netSalary)}
        </td>

      </tr>

    </tbody>

  </table>

</div>

</div>

</div>

);

}