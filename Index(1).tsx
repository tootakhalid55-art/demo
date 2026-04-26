import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Printer, Share2 } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { DocumentValidationForm } from '@/components/DocumentValidationForm';
import { buildLinks } from '@/lib/riyadLinks';
import '@/i18n';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

const Index = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const links = buildLinks(isAr ? 'ar' : 'en');

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.title = isAr
      ? 'التحقق من الوثائق | بنك الرياض'
      : 'View or Verify Documents | Riyad Bank';
  }, [i18n.language, isAr]);

  const toggleLang = () => i18n.changeLanguage(isAr ? 'en' : 'ar');

  const Chevron = () => (
    <ChevronRight className={`h-3.5 w-3.5 opacity-50 ${isAr ? 'rotate-180' : ''}`} />
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader onToggleLang={toggleLang} />

      <main className="flex-1">
        {/* Hero / breadcrumb */}
        <section className="bg-hero-gradient border-b border-border">
          <div className="container py-10 sm:py-14">
            <nav className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-6">
              <a href={links.home} {...ext} className="hover:text-accent transition-base">{t('breadcrumb.home')}</a>
              <Chevron />
              <a href={links.more} {...ext} className="hover:text-accent transition-base">{t('breadcrumb.more')}</a>
              <Chevron />
              <a href={links.documentValidation} {...ext} className="text-accent font-semibold hover:underline">{t('breadcrumb.current')}</a>
            </nav>

            <div className="flex flex-wrap items-start justify-between gap-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl max-w-3xl leading-tight">
                {t('page.title')}
              </h1>
              <div className="flex items-center gap-2">
                <button
                  className="rounded-full border border-border bg-background p-2 text-primary/70 hover:text-accent hover:border-accent transition-base"
                  aria-label="Print"
                >
                  <Printer className="h-4 w-4" />
                </button>
                <button
                  className="rounded-full border border-border bg-background p-2 text-primary/70 hover:text-accent hover:border-accent transition-base"
                  aria-label="Share"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="mt-5 max-w-3xl text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t('page.intro')}
            </p>
          </div>
        </section>

        {/* Form section */}
        <section className="container py-10 sm:py-14">
          <DocumentValidationForm />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default Index;
