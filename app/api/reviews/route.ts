import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { createReviewSchema } from "@/lib/validators/review";
import { createReview } from "@/lib/services/reviews";
import { notifyAdminOfReview } from "@/lib/services/reviewNotifications";
import { getUserSession } from "@/lib/auth/session";
import { allowRequest } from "@/lib/rate-limit";
import { ok, fail, handleApiError } from "@/lib/api/respond";

export async function POST(request: Request) {
  try {
    const session = await getUserSession();

    // Anonymous reviews are open to everyone, so limit bursts (each one emails the admin).
    if (!session && !allowRequest(request, "review", 5, 10 * 60 * 1000)) {
      return fail("Too many requests. Please try again later.", 429);
    }

    const body = createReviewSchema.parse(await request.json());

    // Honeypot filled in => a bot. Pretend it worked, store nothing.
    if (body.website) return ok({ review: { isApproved: false } });

    const review = await createReview(session?.uid ?? null, body);

    if (review.isApproved) {
      // Verified reviews are public immediately: refresh the home and trip pages.
      revalidatePath("/[locale]", "page");
      revalidatePath("/[locale]/journeys/[slug]", "page");
    }

    // Email the admin after the response is sent; failures are logged, never surfaced.
    after(() => notifyAdminOfReview(review.id));

    return ok({ review: { isApproved: review.isApproved } });
  } catch (err) {
    return handleApiError(err);
  }
}
