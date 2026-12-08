import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCareerPositionBySlug } from '@/lib/site-content';

export const dynamic = 'force-dynamic';

type CareerPositionPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: CareerPositionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const position = await getCareerPositionBySlug(slug);
  return position ? { title: `${position.title} Careers` } : {};
}

export default async function CareerPositionPage({ params }: CareerPositionPageProps) {
  const { slug } = await params;
  const position = await getCareerPositionBySlug(slug);

  if (!position) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#fbf8ef] px-6 py-14 text-[#201e17] sm:px-10 sm:py-16">
      <div className="mx-auto max-w-[900px]">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#55544f]">
          <Link href="/careers" className="underline underline-offset-2 hover:text-[#a74d20]">
            Careers
          </Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span>{position.title}</span>
        </nav>

        <h1 className="max-w-[750px] text-[2.4rem] font-black uppercase leading-[0.9] tracking-[-0.055em] sm:text-6xl">
          {position.title}
        </h1>

        <article
          className="career-position-content mt-8 w-full max-w-[750px]"
          dangerouslySetInnerHTML={{ __html: position.html }}
        />
      </div>
    </main>
  );
}
