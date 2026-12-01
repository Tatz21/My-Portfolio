import { EducationSection } from "@/components/sections/EducationSection";
import { PageFooterNav } from "@/components/ui/PageFooterNav";

export default function EducationPage() {
  return (
    <>
      <EducationSection />
      <PageFooterNav
        prev={{ href: "/stack", label: "Tech Stacks" }}
        next={{ href: "/portfolio", label: "Portfolio" }}
      />
    </>
  );
}
