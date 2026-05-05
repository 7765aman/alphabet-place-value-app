import { ExamWorkspace } from "@/components/exam-workspace";

export default async function ExamDashboardPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ExamWorkspace slug={slug} view="dashboard" />;
}
