import { SewerSeptic } from "@/components/SewerSeptic";

export const metadata = {
  title: "Sewer & Septic Services",
  description: "Sewer line repair and replacement in Riverside County, including plumbing lines on properties with septic systems. Gardner Plumbing does not pump or clean septic tanks.",
  alternates: {
    canonical: '/services/plumbing/sewer-and-septic'
  },
  openGraph: {
    title: "Sewer & Septic Services | Gardner Plumbing Co.",
    description: "Sewer line repair and replacement, including plumbing lines on properties with septic systems. No septic tank pumping or cleaning.",
    url: '/services/plumbing/sewer-and-septic',
    images: ['/gardner_logo.webp']
  }
};

export default function SewerAndSepticPage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <main>
        <SewerSeptic />
      </main>
    </div>
  );
}
