/** Outbound link to the Shopify store. Same tab, so the customer stays in one shopping flow. */
export default function ShopLink({ href, className, children, label }: { href: string; className?: string; children: React.ReactNode; label?: string }) {
  return (
    <a href={href} className={className} aria-label={label} rel="noopener">
      {children}
    </a>
  );
}

export const Arrow = () => (
  <svg className="arrow h-3 w-4" viewBox="0 0 16 12" fill="none" aria-hidden="true">
    <path d="M0 6h14M9 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);
