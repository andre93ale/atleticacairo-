import "outstatic/outstatic.css";
import { Suspense } from "react";
import { connection } from "next/server";
import { Outstatic } from "outstatic";
import { OstClient } from "outstatic/client";

async function OutstaticDashboard({
  paramsPromise,
}: {
  paramsPromise: Promise<{ ost: string[] }>;
}) {
  await connection();
  const params = await paramsPromise;
  const ostData = await Outstatic();
  return <OstClient ostData={ostData} params={params} />;
}

export default function Page(props: { params: Promise<{ ost: string[] }> }) {
  return (
    <Suspense
      fallback={<div className="p-8 text-center">Caricamento CMS...</div>}
    >
      <OutstaticDashboard paramsPromise={props.params} />
    </Suspense>
  );
}
