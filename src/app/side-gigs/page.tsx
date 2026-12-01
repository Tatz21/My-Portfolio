import { SideGigsHobbiesSection } from "@/components/sections/SideGigsHobbiesSection";
import { PageFooterNav } from "@/components/ui/PageFooterNav";

export default function SideGigsPage() {
  return (
    <>
      <SideGigsHobbiesSection />
      <PageFooterNav
        prev={{ href: "/portfolio", label: "Portfolio" }}
        next={{ href: "/contact", label: "Contact & Socials" }}
      />
    </>
  );
}
