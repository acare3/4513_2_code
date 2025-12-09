import type { ViewConfig, ViewKey } from "../types";

interface FooterProps {
  brandName: string;
  brandInitials: string;
  footerLinks: ViewKey[];
  views: ViewConfig[];
  onNavigate: (view: ViewKey) => void;
  onShowCredits: () => void;
}

const Footer = ({
  brandInitials,
  brandName,
  footerLinks,
  views,
  onNavigate,
  onShowCredits,
}: FooterProps) => (
  <footer className="border-t border-base-300 bg-base-100/90">
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 lg:flex-row lg:items-start lg:justify-between">
      <div className="space-y-3 lg:max-w-sm">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <span className="rounded-lg bg-primary/10 px-2 py-1 text-primary">
            {brandInitials}
          </span>
          <span className="text-base-content">{brandName}</span>
        </div>
        <p className="text-sm leading-relaxed text-base-content/70">
          Discover curated apparel for every adventure. Our catalog combines
          quality, comfort, and style so you can look sharp from the boardroom to
          the backcountry.
        </p>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-base-content/70">
            Explore
          </h3>
          <ul className="mt-3 space-y-2 text-sm font-medium text-base-content/80">
            {footerLinks.map((link) => (
              <li key={link}>
                <button
                  type="button"
                  className="link link-hover"
                  onClick={() => onNavigate(link)}
                >
                  {views.find((v) => v.key === link)?.label ?? link}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-base-content/70">
            Support
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-base-content/80">
            <li>
              <button
                type="button"
                className="link link-hover"
                onClick={() => onNavigate("cart")}
              >
                Orders & Cart
              </button>
            </li>
            <li>
              <button
                type="button"
                className="link link-hover"
                onClick={onShowCredits}
              >
                Credits
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-base-content/70">
            Stay Updated
          </h3>
          <div className="mt-3 space-y-3 text-sm text-base-content/80">
            <p>
              Get product drops and style guides delivered to your inbox. We only
              send the good stuff.
            </p>
            <div className="join">
              <input
                type="email"
                placeholder="you@example.com"
                className="input join-item input-bordered"
              />
              <button type="button" className="btn join-item btn-primary">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-base-content/60">
              By subscribing you agree to receive occasional updates. Unsubscribe
              anytime.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div className="border-t border-base-300 bg-base-200/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 text-sm text-base-content/70 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {brandName}.
        </p>
        <div className="flex flex-wrap gap-4 font-medium">
          <button type="button" className="link link-hover" onClick={() => onNavigate("about")}>
            About Us
          </button>
          <button type="button" className="link link-hover" onClick={() => onNavigate("browse")}>
            Shop Now
          </button>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
