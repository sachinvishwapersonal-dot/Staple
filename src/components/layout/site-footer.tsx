import Image from 'next/image';
import { FOOTER } from '@/config/site';

/** White footer as on ritual.com: tracked caps headings, navy links, the disclaimer in a bordered box. */
export function SiteFooter() {
  return (
    <footer className="bg-white pt-[clamp(56px,6vw,88px)] text-ink">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Image
              src="/assets/brand/staple-logo-header.png"
              alt="Staple Wellness"
              width={1678}
              height={459}
              className="mb-5 h-[28px] w-auto"
            />
            <p className="prose-serif max-w-[34ch] text-[16px] text-ink-soft">{FOOTER.tagline}</p>
          </div>

          {FOOTER.columns.map((column) => (
            <div key={column.heading}>
              <h4 className="caps mb-5 text-ink-soft">{column.heading}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label} className="mb-3">
                    <a href={link.href} className="link-rule text-[15px] text-ink">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="caps mb-5 text-ink-soft">Waitlist</h4>
            <p className="m-0 text-[15px] text-ink-soft">{FOOTER.waitlist}</p>
            <p className="mt-4">
              <a href="/#waitlist" className="arrow-link text-[15px]">
                Join
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-[var(--color-border-hairline)] py-8">
          <p className="rounded-[8px] border border-[var(--color-border-mid)] p-5 text-[13px] leading-[1.7] text-ink-soft">
            {FOOTER.legal}
          </p>
          <p className="mt-6 text-[13px] text-ink-muted">© Staple Wellness</p>
        </div>
      </div>
    </footer>
  );
}
