"use client";

import { useEffect, useState } from "react";
import {getMySalary,getSalaryByEmpn,} from "@/services/salaryService";
import { useSearchParams } from "next/navigation";
import { getToken } from "@/services/authService";
import { formatNumber } from "@/utils/formatNumber";



export default function SalaryReport() {

    const [data, setData] = useState(null);

    const [loading, setLoading] = useState(true);

    const searchParams = useSearchParams();

const empn = searchParams.get("empn");
const type = searchParams.get("type");

const year = searchParams.get("year");
const month = searchParams.get("month");

const months = ["","يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر",];
const monthName = months[Number(month)] || "";

useEffect(() => {
  const loadData = async () => {
    try {
      const token = getToken();

      let res;

      if (empn) {
        // لو فيه empn يبقى أدمن
        res = await getSalaryByEmpn(token, empn, year, month);
      } else {
        // المستخدم العادي
        res = await getMySalary(token, year, month);
      }

      setData(res);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  loadData();
}, [empn]);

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
        empNo: data.empn,
        name: data.name,
        yearly: data.sanawi,
        casual: data.arda,
        sick: data.maradi,
        net: data.summary.netSalary,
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
      
  
    const earnings = data.earnings;
    const deductions = data.deductions;
    const groupedDeductions = data.groupedDeductions;

    const groupedRows = makeRows2(
        groupedDeductions.filter(group =>
          group.items.some(item => Number(item.value) > 0)
        )
      );

    // const groupedRows = makeRows2(groupedDeductions);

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
          .filter(item => item && Number(item.value) !== 0),
      
        ...earnings.filter(
          item =>
            !earningsOrder.includes(item.code) &&
            Number(item.value) !== 0
        ),
      ];
  
      const sortedDeductions = [
        ...deductionsOrder
          .map(code => deductions.find(item => item.code === code))
          .filter(item => item && Number(item.value) !== 0),
      
        ...deductions.filter(
          item =>
            !deductionsOrder.includes(item.code) &&
            Number(item.value) !== 0
        ),
      ];

  
      const earningRows = makeRows4(sortedEarnings);
      const deductionRows = makeRows4(sortedDeductions);

 

  const totalEarnings = data.summary.totalEarnings;

  const totalDeductions = data.summary.totalDeductions;
  
  const netSalary = data.summary.netSalary;
  
    // ===========================

    return (
  
      <div className="min-h-screen bg-gray-200 py-0">
  
        <div className="w-[210mm] bg-white mx-auto p-4">
  
          {/* Header */}
          <div className=" pb-2 mb-2">
            <h1 className="text-center text-3xl font-bold mt-2">
              قسيمة صرف مرتب {monthName} {year}
            </h1>
  
          </div>
          {/* بيانات الموظف */}
  
          <table className="w-full table-fixed border-collapse border border-black text-center text-sm mb-2">
  <tbody>
    <tr>
      <td className="border p-1 font-bold w-[8%]">رقم القيد</td>
      <td className="border w-[10%]">{Number(employee.empNo).toLocaleString("ar-EG", {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
  useGrouping: false,
})}</td>

      <td className="border p-1 font-bold w-[8%]">الاسم</td>
      <td className="border font-bold" colSpan={3}>
        {employee.name}
      </td>

      <td className="border p-1 font-bold" rowSpan={2}>
  صافي
</td>

<td className="border font-bold text-lg" rowSpan={2}>
{formatNumber(netSalary)}
</td>
    </tr>

    <tr>
      <td className="border p-1 font-bold">سنوي</td>
      <td className="border">{formatNumber(employee.yearly)}</td>

      <td className="border p-1 font-bold">عارضة</td>
      <td className="border">{formatNumber(employee.casual)}</td>

      <td className="border p-1 font-bold">مرضي</td>
      <td className="border">{formatNumber(employee.sick)}</td>

    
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
              row[0].items.find(i => i.name === "قسط")?.value || 0
            )
            : ""}
        </td>

        <td className="border p-1 text-center align-middle">
          {row[0]
            ? formatNumber(
              row[0].items.find(i => i.name === "رصيد")?.value || 0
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
              row[1].items.find(i => i.name === "قسط")?.value || 0
            )
            : ""}
        </td>

        <td className="border p-1 text-center align-middle">
          {row[1]
            ? formatNumber(
              row[1].items.find(i => i.name === "رصيد")?.value || 0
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