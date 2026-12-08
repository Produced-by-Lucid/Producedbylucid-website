import Link from 'next/link';
import { getCareerPositions, getCareersPageContent, getSiteSettings } from '@/lib/site-content';


export const dynamic = 'force-dynamic';

export default async function CareersPage() {
  const [page, positions, settings] = await Promise.all([
    getCareersPageContent(),
    getCareerPositions(),
    getSiteSettings(),
  ]);

  return (
    <main className="min-h-screen bg-[#fbf8ef] px-6 py-14 text-[#201e17] sm:px-10 sm:py-16">
      <div className="mx-auto max-w-[820px]">
        <h1 className="max-w-[660px] whitespace-pre-line text-[2.4rem] font-black uppercase leading-[0.88] tracking-[-0.055em] sm:text-6xl">
          {page.title}
        </h1>

        <div
          className="career-position-content careers-intro mt-7 max-w-[690px]"
          dangerouslySetInnerHTML={{ __html: page.body ?? '' }}
        />

        <section className="mt-10">
          <h2 className="text-sm font-extrabold uppercase">{page.positionsHeading}</h2>
          {positions.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {positions.map((position) => (
                <Link
                  key={position.slug}
                  href={`/careers/${position.slug}`}
                  className="group flex w-[84px] flex-col gap-2 rounded-xl bg-white p-2 transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#db612d]"
                >
                  <span className="flex h-[46px] items-center justify-center rounded-lg bg-[#fbf8ef]">
                    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-9 w-9 fill-[#ffdfce]">
                      <circle cx="24" cy="14" r="8" />
                      <path d="M7 39c0-8.3 7.6-14 17-14s17 5.7 17 14v2H7z" />
                    </svg>
                  </span>
                  <span className="text-[0.72rem] font-bold leading-[1.1] group-hover:text-[#a74d20]">
                    {position.title}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-[#55544f]">There are no open positions right now.</p>
          )}
        </section>

        <div className="mt-5 flex flex-wrap items-baseline gap-x-1 text-[0.82rem] font-semibold">
          <span>{page.socialPrompt}</span>
          {settings.socialLinks.map((link, index) => (
            <span key={link.label}>
              {index > 0 ? ', ' : ' '}
              <a
                href={link.url}
                target={link.url.startsWith('http') ? '_blank' : undefined}
                rel={link.url.startsWith('http') ? 'noreferrer' : undefined}
                className="underline underline-offset-2 hover:text-[#a74d20]"
              >
                {link.label}
              </a>
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
