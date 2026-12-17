import { AssessmentStatus, InterviewStatus, UserRole } from "@prisma/client";
import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";
import { requireAdminApi } from "@/lib/admin/require-admin";
import { riyadhAddMonths, riyadhStartOfMonth } from "@/lib/admin/revenue";
import { loadRevenueLedger, sumLedger } from "@/lib/admin/revenue-ledger";

export async function GET(): Promise<NextResponse> {
  const authResult = await requireAdminApi();
  if (authResult instanceof NextResponse) return authResult;

  const prisma = getPrisma();
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const [
    jobSeekers,
    employers,
    newUsersMonth,
    jobs,
    applications,
    assessmentsDone,
    interviewsDone,
    hires,
    ledger,
  ] = await Promise.all([
    prisma.user.count({ where: { role: UserRole.JOBSEEKER } }),
    prisma.user.count({ where: { role: UserRole.EMPLOYER } }),
    prisma.user.count({ where: { createdAt: { gte: monthStart } } }),
    prisma.job.count(),
    prisma.application.count(),
    prisma.assessment.count({ where: { status: AssessmentStatus.COMPLETED } }),
    prisma.videoInterview.count({
      where: { status: { in: [InterviewStatus.COMPLETED, InterviewStatus.FLAGGED] } },
    }),
    prisma.application.count({ where: { status: "HIRED" } }),
    loadRevenueLedger(prisma),
  ]);

  const monthStartRiyadh = riyadhStartOfMonth(new Date());
  const revenueAllTime = sumLedger(ledger.entries);
  const recruitmentRevenue = revenueAllTime.recruitment;
  const revenueThisMonth = sumLedger(ledger.entries, {
    start: monthStartRiyadh,
    end: riyadhAddMonths(monthStartRiyadh, 1),
  }).total;

  const passAssessments = await prisma.assessment.count({
    where: { status: AssessmentStatus.COMPLETED, totalScore: { gte: 50 } },
  });
  const assessmentPassRate =
    assessmentsDone > 0 ? Math.round((passAssessments / assessmentsDone) * 100) : 0;

  return NextResponse.json({
    success: true,
    data: {
      users: { jobSeekers, employers, newThisMonth: newUsersMonth },
      jobs,
      applications,
      assessmentsDone,
      interviewsDone,
      hires,
      revenue: {
        recruitmentFees: recruitmentRevenue,
        thisMonth: revenueThisMonth,
        total: revenueAllTime.total,
      },
      assessmentPassRate,
    },
  });
}
