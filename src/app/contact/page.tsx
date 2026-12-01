import { ContactSection } from "@/components/sections/ContactSection";
import { PageFooterNav } from "@/components/ui/PageFooterNav";

export default function ContactPage() {
  return (
    <>
      <ContactSection />
      <PageFooterNav
        prev={{ href: "/side-gigs", label: "Side Gigs & Hobbies" }}
        next={{ href: "/", label: "Back to Who I Am" }}
      />
    </>
  );
}
