import { TechStackSection } from "@/components/sections/TechStackSection";
import { PageFooterNav } from "@/components/ui/PageFooterNav";

export default function StackPage() {
  return (
    <>
      <TechStackSection />
      <PageFooterNav
        prev={{ href: "/services", label: "What I Do" }}
        next={{ href: "/education", label: "Education" }}
      />
    </>
  );
}
