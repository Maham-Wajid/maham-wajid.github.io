import { ContactPanel } from "@/components/home/ContactPanel";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Maham Wajid for engineering, AI evaluation and product-focused collaboration.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="pt-4">
      <ContactPanel />
    </div>
  );
}
