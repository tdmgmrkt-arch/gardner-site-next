import App from "@/components/App";
import { publishedReviews } from "@/lib/site-config";

export const metadata = {
  title: "Gardner Plumbing Co. | Reliable Plumbing Services in Riverside County",
  description: "Family-owned plumbing in Riverside County for 30+ years. Written estimates, no trip fee on scheduled visits, clean visits, and a 30-day guarantee — or we come back free. After-hours emergency dispatch fees may apply.",
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: "Gardner Plumbing Co. | Reliable Plumbing Services in Riverside County",
    description: "Family-owned plumbing in Riverside County for 30+ years. Written estimates, no trip fee on scheduled visits, clean visits, and a 30-day guarantee — or we come back free. After-hours emergency dispatch fees may apply.",
    url: '/',
    images: ['/gardner_logo.webp']
  }
};

export default function HomePage() {
  return (
    <div className="bg-background text-foreground antialiased min-h-screen">
      <main>
        <App
          reviewCount={publishedReviews.countLabel}
          ratingLabel={publishedReviews.ratingLabel}
        />
      </main>
    </div>
  );
}