import Link from "next/link";
import { bookingHref, isExternalBooking } from "@/lib/site";

// Every "book / hire" CTA goes through here, so changing the booking link
// in lib/site.js updates the whole site.
export default function BookButton({ children, className = "btn", arrow = true, href }) {
  const target = href || bookingHref;
  const external = !href && isExternalBooking;
  const inner = (
    <>
      {children}
      {arrow && <span className="arr" aria-hidden>→</span>}
    </>
  );
  return external ? (
    <a href={target} className={className} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <Link href={target} className={className}>{inner}</Link>
  );
}
