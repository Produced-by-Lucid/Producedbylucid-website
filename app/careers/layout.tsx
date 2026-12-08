import BlogFooter from '@/components/BlogFooter';
import Nav from '@/components/Nav';
import { getSiteSettings } from '@/lib/site-content';

export default async function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <>
      <Nav navItems={settings.navItems} cta={settings.navCta} />
      {children}
      <BlogFooter settings={settings} morePosts={[]} />
    </>
  );
}
