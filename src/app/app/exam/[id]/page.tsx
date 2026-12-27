import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdult } from "@/lib/auth";
import { examById } from "@/lib/exam/exams";
import { clientPaper } from "@/lib/exam/paper";
import { getAttempt } from "@/lib/exam/server";
import { ExamPaper } from "./ExamPaper";
import { ExamResults } from "./ExamResults";

export const metadata: Metadata = { title: "Practice paper", robots: { index: false } };
/** Submitting marks written answers with the model. */
export const maxDuration = 60;

export default async function ExamAttemptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) notFound();
  const viewer = await requireAdult(`/app/exam/${id}`);
  const attempt = await getAttempt(viewer.user.id, id);
  const exam = attempt && examById(attempt.exam);
  if (!attempt || !exam) notFound();

  if (attempt.submitted_at && attempt.result)
    return <ExamResults exam={exam} paper={attempt.paper} result={attempt.result} />;

  return (
    <ExamPaper
      attemptId={attempt.id}
      examLabel={exam.label}
      // Stripped copy: no answers, mark schemes or methods leave the server before submitting.
      questions={clientPaper(attempt.paper)}
      deadline={new Date(attempt.started_at).getTime() + attempt.time_limit_s * 1000}
    />
  );
}
