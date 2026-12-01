import { WhatIDoSection } from "@/components/sections/WhatIDoSection";
import { PageFooterNav } from "@/components/ui/PageFooterNav";

export default function ServicesPage() {
  return (
    <>
      <WhatIDoSection />
      <PageFooterNav
        prev={{ href: "/", label: "Who I Am" }}
        next={{ href: "/stack", label: "Tech Stacks" }}
      />
    </>
  );
}
