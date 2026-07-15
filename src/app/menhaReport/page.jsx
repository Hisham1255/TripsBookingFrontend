import { Suspense } from "react";
import MenhaReportClient from "./MenhaReportClient";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MenhaReportClient />
    </Suspense>
  );
}