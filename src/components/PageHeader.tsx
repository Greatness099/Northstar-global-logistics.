import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  image?: string;
  breadcrumbs?: { label: string; to?: string }[];
}

export default function PageHeader({ title, subtitle, image, breadcrumbs }: PageHeaderProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [title]);

  return (
    <section className="relative overflow-hidden bg-navy-800">
      {image && (
        <>
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-800/75 to-navy-800/40" />
        </>
      )}
      <div className="container-app relative py-16 sm:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-white/60" aria-label="Breadcrumb">
            {breadcrumbs.map((b, i) => (
              <span key={`${b.label}-${i}`} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                {b.to ? (
                  <Link to={b.to} className="transition-colors hover:text-gold-400">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-gold-400">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="max-w-3xl text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-base text-white/75 sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
