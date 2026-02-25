import Link from "next/link";
import { navLinks, siteContent } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[#f0e6d8]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <h3 className="font-serif text-xl">{siteContent.cabinName}</h3>
          <p className="mt-2 text-sm text-muted-foreground">Cozy family cabin near Silver Bay and Palisade Head.</p>
        </div>
        <div>
          <h4 className="font-medium">Explore</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            {navLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </div>
        </div>
        <div className="text-sm">
          <h4 className="font-medium">Contact</h4>
          <p className="mt-3">{siteContent.contact.email}</p>
          <p>{siteContent.contact.phone}</p>
          <p className="mt-3 text-muted-foreground">Policies: Quiet hours 10pm–8am · No smoking.</p>
        </div>
      </div>
    </footer>
  );
}
