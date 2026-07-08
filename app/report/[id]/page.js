import ReportClient from "./ReportClient";

export async function generateStaticParams() {
  return [{ id: "preview" }];
}

export default async function Page({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams?.id;
  return <ReportClient id={id} />;
}
