/**
 * Server Component wrapper for Header.
 *
 * Passes the shared published rating into the client Header. The compact
 * badge reads the same constant, so the header cannot show a different count.
 */
import { Header } from "@/components/Header"
import GoogleRatingBadge from "@/components/GoogleRatingBadge"
import { publishedReviews } from "@/lib/site-config"

export default function HeaderShell() {
  return (
    <Header
      ratingLabel={publishedReviews.ratingLabel}
      ratingBadge={<GoogleRatingBadge variant="compact" />}
    />
  )
}
