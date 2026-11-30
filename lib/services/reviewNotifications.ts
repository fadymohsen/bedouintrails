import "server-only";
import { prisma } from "@/lib/prisma";
import { sendReviewNotificationEmail } from "@/lib/mail";

// Emails the admin about a newly created review. Runs after the response is
// sent and swallows every error: a mail problem must never affect a review.
export async function notifyAdminOfReview(reviewId: number): Promise<void> {
  try {
    const review = await prisma.review.findUnique({
      where: { id: reviewId },
      include: {
        trap: { select: { nameEn: true } },
        user: { select: { firstName: true, lastName: true } },
      },
    });
    if (!review) return;

    await sendReviewNotificationEmail({
      tripName: review.trap.nameEn,
      stars: review.stars,
      comment: review.comment,
      reviewerName: review.user ? `${review.user.firstName} ${review.user.lastName}`.trim() : (review.guestName ?? ""),
      reviewerKind: review.orderId ? "Verified booking" : review.user ? "Account without a booking" : "Guest",
      published: review.isApproved,
    });
  } catch (err) {
    console.error("[mail] review notification failed:", err instanceof Error ? err.message : "unknown error");
  }
}
