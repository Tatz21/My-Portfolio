import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { PageFooterNav } from "@/components/ui/PageFooterNav";

export default function PortfolioPage() {
  return (
    <>
      <PortfolioSection />
      <PageFooterNav
        prev={{ href: "/education", label: "Education" }}
        next={{ href: "/side-gigs", label: "Side Gigs & Hobbies" }}
      />
    </>
  );
}
