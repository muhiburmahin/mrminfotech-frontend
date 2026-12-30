import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HomeFaqAccordion, type FaqEntry } from '@/components/public/home/HomeFaqAccordion';
import { ProcessOverlapStrip } from '@/components/public/home/ProcessOverlapStrip';
import { MobileStickyCta } from '@/components/public/home/MobileStickyCta';
import { optimizeCloudinaryUrl } from '@/lib/media/cloudinary';
import type { CompanyProfile } from '@/lib/api/public';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'MRM InfoTech — Custom Websites, Booking Systems & Software Studio',
  description:
    'Engineering studio in Sylhet, Bangladesh building hand-coded websites, e-commerce, booking systems, and custom software for businesses in the US, UK, Canada, and Australia.',
  alternates: {
    canonical: 'https://mrminfotech.com',
  },
};

const API_BASE_URL =
  process.env.INTERNAL_API_URL?.replace(/\/$/, '') ||
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ||
  'http://localhost:5000/api/v1';

interface ApiProduct {
  slug: string;
  title?: string;
  name?: string;
  tagline?: string;
  summary?: string;
  description?: string;
  stage?: string;
  images?: string[];
  mediaItems?: Array<{ url?: string; altText?: string }>;
}

interface ApiService {
  slug: string;
  title?: string;
  name?: string;
  summary?: string;
  description?: string;
}

interface ApiProject {
  slug: string;
  title?: string;
  summary?: string;
  challenge?: string;
  solution?: string;
  categoryName?: string;
  liveUrl?: string;
  thumbnailUrl?: string;
  images?: string[];
  mediaItems?: Array<{ url?: string; alt?: string; title?: string }>;
}

interface ApiFounder {
  name?: string;
  role?: string;
  bio?: string;
  photo?: string | null;
}

interface HomepageBundle {
  products: ApiProduct[];
  services: ApiService[];
  projects: ApiProject[];
  faqs: FaqEntry[];
  company: CompanyProfile | null;
  founder: ApiFounder | null;
  homepageConfig: Record<string, unknown> | null;
}

async function fetchHomepage(): Promise<HomepageBundle> {
  const empty: HomepageBundle = {
    products: [],
    services: [],
    projects: [],
    faqs: [],
    company: null,
    founder: null,
    homepageConfig: null,
  };
  try {
    const res = await fetch(`${API_BASE_URL}/homepage?locale=en`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 3600, tags: ['homepage'] },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return empty;
    const json = await res.json();
    const data =
      json && typeof json === 'object' && 'success' in json && 'data' in json
        ? (json.data as Partial<HomepageBundle>)
        : (json as Partial<HomepageBundle>);
    return {
      products: Array.isArray(data.products) ? data.products : [],
      services: Array.isArray(data.services) ? data.services : [],
      projects: Array.isArray(data.projects) ? data.projects : [],
      faqs: Array.isArray(data.faqs) ? data.faqs : [],
      company: data.company ?? null,
      founder: data.founder ?? null,
      homepageConfig:
        data.homepageConfig && typeof data.homepageConfig === 'object'
          ? (data.homepageConfig as Record<string, unknown>)
          : null,
    };
  } catch {
    return empty;
  }
}

const INTERIM_SERVICES: ApiService[] = [
  {
    slug: 'websites',
    title: 'Websites',
    summary: 'Fast, custom-coded company sites without page builders or templates.',
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce',
    summary: 'Online stores with clean product catalogues, guest checkout, and payment integration.',
  },
  {
    slug: 'booking-systems',
    title: 'Booking systems',
    summary: 'Appointment and service scheduling built around your real calendar.',
  },
  {
    slug: 'custom-software',
    title: 'Custom software',
    summary: 'Internal operations portals and workflow tools built for your exact process.',
  },
  {
    slug: 'saas-platforms',
    title: 'SaaS',
    summary: 'Multi-tenant web products with billing, roles, and clean admin dashboards.',
  },
  {
    slug: 'website-redesign',
    title: 'Redesign',
    summary: 'Rebuilding slow or dated sites into clear, mobile-first storefronts.',
  },
];

const INTERIM_WORK = [
  {
    slug: 'cooking-with-reina',
    name: 'Cooking With Reina',
    category: 'Recipe & Booking Site',
    label: 'Live demo',
    outcome: 'Slow template blog → fast editorial recipe site with class booking flow.',
    caption: 'Recipe index and class booking flow — guest checkout, no account needed.',
    liveUrl: 'https://cookingwithreina.com',
    image: '',
  },
  {
    slug: 'crown-media-house',
    name: 'Crown Media House',
    category: 'Agency Portfolio',
    label: 'Concept demo',
    outcome: 'Generic agency deck → case-led portfolio built for client inquiries.',
    caption: 'Case study layout with clear scope and direct inquiry path.',
    liveUrl: '',
    image: '',
  },
  {
    slug: 'edumanage-bd',
    name: 'EduManage BD',
    category: 'Education SaaS',
    label: 'Our product',
    outcome: 'Paper registers and manual fee ledgers → unified school operations portal.',
    caption: 'Fee reconciliation and student attendance dashboard.',
    liveUrl: '/products/edumanage-bd',
    image: '',
  },
  {
    slug: 'medisheba-bd',
    name: 'MediSheba BD',
    category: 'Healthcare SaaS',
    label: 'Our product',
    outcome: 'Fragmented clinic queues → integrated patient, lab, and billing workflow.',
    caption: 'Diagnostic report queue and appointment desk.',
    liveUrl: '/products/medisheba-bd',
    image: '',
  },
];

const INTERIM_PRODUCTS: ApiProduct[] = [
  {
    slug: 'edumanage-bd',
    title: 'EduManage BD',
    stage: 'LIVE',
    summary: 'School, college, and madrasa management platform for admissions, attendance, exams, and fee collection.',
  },
  {
    slug: 'medisheba-bd',
    title: 'MediSheba BD',
    stage: 'LIVE',
    summary: 'Clinic and diagnostic center platform for patient queues, test reports, and billing.',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    mrm: 'Map your workflow, scope, and fixed quote.',
    client: 'Share goals, existing tools, and priorities.',
  },
  {
    num: '02',
    title: 'Design',
    mrm: 'Design page structure around real copy and screens.',
    client: 'Review structure and confirm brand assets.',
  },
  {
    num: '03',
    title: 'Build',
    mrm: 'Ship TypeScript code with a weekly staging link.',
    client: 'Test the weekly link and share direct feedback.',
  },
  {
    num: '04',
    title: 'Launch & support',
    mrm: 'Deploy to production, verify speed, and maintain.',
    client: 'Sign off on launch checks and domain access.',
  },
];

const INTERIM_FAQS: FaqEntry[] = [
  {
    id: 'faq-1',
    question: 'Do you use templates, WordPress, or Shopify?',
    answer:
      'No. Everything is hand-built in TypeScript, Next.js, and PostgreSQL so you own clean, maintainable code without bloated plugins.',
  },
  {
    id: 'faq-2',
    question: 'How does pricing work?',
    answer:
      'We provide a fixed project quote after a short discovery call. You know the exact deliverables and total cost before build starts.',
  },
  {
    id: 'faq-3',
    question: 'How do we communicate across time zones?',
    answer:
      'We work from Sylhet, Bangladesh with daily overlap hours for London and New York, plus a live weekly staging link every week.',
  },
];

const ALLOWED_IMAGE_HOSTS = new Set([
  'res.cloudinary.com',
  'mrminfotech.com',
  'www.mrminfotech.com',
  'api.mrminfotech.com',
  'localhost',
  '127.0.0.1',
]);

function safeImageUrl(url?: string | null): string {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    return ALLOWED_IMAGE_HOSTS.has(parsed.hostname) ? trimmed : '';
  } catch {
    return '';
  }
}

function getHonestWorkLabel(slug: string, title: string): string {
  const s = `${slug} ${title}`.toLowerCase();
  if (s.includes('reina')) return 'Live demo';
  if (s.includes('crown')) return 'Concept demo';
  if (s.includes('edumanage') || s.includes('medisheba') || s.includes('multi-institution')) {
    return 'Our product';
  }
  return 'Selected work';
}

export default async function HomePage() {
  const bundle = await fetchHomepage();

  const servicesList = (bundle.services.length > 0 ? bundle.services : INTERIM_SERVICES).slice(0, 6);
  const productsList = (
    bundle.products.length > 0
      ? bundle.products.filter((p) => p.slug === 'edumanage-bd' || p.slug === 'medisheba-bd')
      : INTERIM_PRODUCTS
  ).slice(0, 2);
  const finalProducts = productsList.length > 0 ? productsList : INTERIM_PRODUCTS;

  const workItems =
    bundle.projects.length > 0
      ? bundle.projects.slice(0, 4).map((p) => {
          const img = safeImageUrl(p.thumbnailUrl || p.images?.[0] || p.mediaItems?.[0]?.url);
          const title = p.title || p.slug;
          return {
            slug: p.slug,
            name: title,
            category: p.categoryName || 'Software & Web',
            label: getHonestWorkLabel(p.slug, title),
            outcome: p.summary || p.solution || p.challenge || 'Custom web and software delivery.',
            caption: p.mediaItems?.[0]?.alt || p.mediaItems?.[0]?.title || '',
            liveUrl: p.liveUrl || `/projects/${p.slug}`,
            image: img,
          };
        })
      : INTERIM_WORK;

  const heroWork = workItems.find((w) => Boolean(w.image)) || workItems[0];
  const faqsList = (bundle.faqs.length > 0 ? bundle.faqs : INTERIM_FAQS).slice(0, 3);

  const companyEmail =
    bundle.company?.email && bundle.company.email !== 'contact@mrminfotech.com'
      ? bundle.company.email
      : null;

  const founderName = bundle.founder?.name || 'Muhibur Mahin';
  const founderRole = bundle.founder?.role || 'Founder & Lead Engineer';
  const founderBio =
    bundle.founder?.bio ||
    'I lead architecture and day-to-day engineering at MRM InfoTech from Sylhet, Bangladesh. Every client project goes directly through me from initial scope to weekly staging builds and launch.';
  const founderPhoto = safeImageUrl(bundle.founder?.photo) || null;

  const replyPromise =
    typeof bundle.homepageConfig?.replyPromise === 'string' &&
    bundle.homepageConfig.replyPromise.trim().length > 0
      ? bundle.homepageConfig.replyPromise.trim()
      : null;

  return (
    <div className="bg-[#F7F5F0] text-[#0A1628]">
      {/* 1. HERO */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="editorial-label hero-reveal">
              Sylhet, Bangladesh · building for US / UK / Canada / Australia
            </p>
            <h1 className="editorial-h1 hero-reveal">
              Websites and software that help businesses take bookings, sell online, and run operations.
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <p className="text-base sm:text-lg text-[#5B6779] leading-relaxed">
              Hand-built custom code—no templates, no Shopify, no WordPress.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/start-project"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-base font-semibold px-7 min-h-[48px] transition-colors"
              >
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
              </Link>
              <Link href="#work" className="editorial-link text-base min-h-[44px]">
                <span>See our work</span>
                <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Real work screenshot strip entering viewport */}
        {heroWork && (
          <div className="mt-10 sm:mt-14 border border-[#D8DEE8] rounded-[16px] bg-white overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#D8DEE8] flex items-center justify-between text-xs font-mono text-[#5B6779]">
              <span className="truncate">
                {heroWork.liveUrl?.startsWith('http')
                  ? heroWork.liveUrl
                  : `https://mrminfotech.com/projects/${heroWork.slug}`}
              </span>
              <span className="shrink-0 ml-3">{heroWork.label}</span>
            </div>
            {heroWork.image ? (
              <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#F7F5F0] overflow-hidden">
                <Image
                  src={optimizeCloudinaryUrl(heroWork.image, 1400)}
                  alt={`${heroWork.name} — ${heroWork.category}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 1320px"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div className="px-6 py-8 sm:px-10 sm:py-10 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#5B6779]">
                    {heroWork.category}
                  </p>
                  <p className="text-xl sm:text-2xl font-semibold text-[#0A1628] mt-1">
                    {heroWork.name}
                  </p>
                </div>
                <p className="text-sm sm:text-base text-[#5B6779] max-w-md">
                  {heroWork.caption || heroWork.outcome}
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 2. TWO DOORS */}
      <section className="border-t border-[#D8DEE8] bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 md:divide-x md:divide-[#D8DEE8]">
            <div className="md:pr-10 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A1628]">
                Website, e-commerce &amp; booking
              </h2>
              <p className="text-base text-[#5B6779] leading-relaxed">
                Fast storefronts, service websites, and direct booking flows built to convert without monthly app bloat.
              </p>
              <div className="pt-1">
                <Link href="/services" className="editorial-link text-sm min-h-[44px]">
                  <span>Explore web &amp; booking</span>
                  <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="md:pl-10 space-y-3 pt-8 md:pt-0 border-t md:border-t-0 border-[#D8DEE8]">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A1628]">
                Custom software &amp; SaaS
              </h2>
              <p className="text-base text-[#5B6779] leading-relaxed">
                Operations portals, multi-tenant platforms, and workflow software engineered around your business rules.
              </p>
              <div className="pt-1">
                <Link href="/services" className="editorial-link text-sm min-h-[44px]">
                  <span>Explore software &amp; SaaS</span>
                  <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SELECTED WORK */}
      <section id="work" className="border-t border-[#D8DEE8] bg-[#F7F5F0]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 py-16 sm:py-24 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="editorial-h2">Selected work</h2>
            <Link href="/projects" className="editorial-link text-base min-h-[44px]">
              <span>View all work</span>
              <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-12">
            {workItems.map((item, idx) => {
              const isReversed = idx % 2 === 1;
              const isExternal = item.liveUrl.startsWith('http');
              return (
                <article
                  key={item.slug}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center border-t border-[#D8DEE8] pt-8"
                >
                  <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="border border-[#D8DEE8] rounded-[16px] bg-white overflow-hidden">
                      <div className="px-4 py-2 border-b border-[#D8DEE8] flex items-center justify-between text-xs font-mono text-[#5B6779]">
                        <span className="truncate">
                          {isExternal ? item.liveUrl : `mrminfotech.com/projects/${item.slug}`}
                        </span>
                        <span className="shrink-0 ml-2">{item.label}</span>
                      </div>
                      {item.image ? (
                        <div className="relative aspect-[16/10] w-full bg-[#F7F5F0] overflow-hidden">
                          <Image
                            src={optimizeCloudinaryUrl(item.image, 1200)}
                            alt={`${item.name} screenshot`}
                            fill
                            loading="lazy"
                            sizes="(max-width: 1024px) 100vw, 760px"
                            className="object-cover object-top work-image-zoom"
                          />
                        </div>
                      ) : (
                        <div className="px-6 py-12 bg-white">
                          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#5B6779]">
                            {item.category}
                          </p>
                          <p className="text-xl font-semibold text-[#0A1628] mt-1">{item.name}</p>
                        </div>
                      )}
                    </div>
                    {item.caption && (
                      <p className="mt-2.5 text-sm text-[#5B6779]">{item.caption}</p>
                    )}
                  </div>

                  <div className={`lg:col-span-5 space-y-3 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.08em] text-[#5B6779]">
                      <span>{item.category}</span>
                      <span>·</span>
                      <span className="text-[#0A1628]">{item.label}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A1628]">
                      {item.name}
                    </h3>
                    <p className="text-base text-[#5B6779] leading-relaxed">{item.outcome}</p>
                    <div className="pt-1">
                      {isExternal ? (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-sm min-h-[44px]"
                        >
                          <span>Open live site</span>
                          <ArrowUpRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link href={item.liveUrl || `/projects/${item.slug}`} className="editorial-link text-sm min-h-[44px]">
                          <span>View details</span>
                          <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SERVICES INDEX (Top 6 of real 8) */}
      <section className="border-t border-[#D8DEE8] bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 py-16 sm:py-24 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="editorial-h2">Services</h2>
            <Link href="/services" className="editorial-link text-base min-h-[44px]">
              <span>View all services</span>
              <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[#D8DEE8] border-t border-b border-[#D8DEE8]">
            {servicesList.map((service, idx) => {
              const title = service.title || service.name || service.slug;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-[#F7F5F0]/60 transition-colors px-2 -mx-2"
                >
                  <span className="md:col-span-1 font-mono text-xs text-[#2563EB]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="md:col-span-4 text-lg sm:text-xl font-semibold text-[#0A1628]">
                    {title}
                  </h3>
                  <p className="md:col-span-6 text-base text-[#5B6779]">
                    {service.summary || service.description}
                  </p>
                  <span className="md:col-span-1 md:text-right inline-flex items-center justify-end text-[#2563EB]">
                    <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. OWN PRODUCTS */}
      <section className="border-t border-[#D8DEE8] bg-[#F7F5F0]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 py-16 sm:py-24 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="editorial-label">Our products</p>
              <h2 className="editorial-h2">Software we run ourselves</h2>
            </div>
            <Link href="/products" className="editorial-link text-base min-h-[44px]">
              <span>Explore products</span>
              <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {finalProducts.map((product) => {
              const title = product.title || product.name || product.slug;
              const img = safeImageUrl(product.mediaItems?.[0]?.url || product.images?.[0]);
              return (
                <div
                  key={product.slug}
                  className="bg-white border border-[#D8DEE8] rounded-[16px] overflow-hidden flex flex-col justify-between"
                >
                  {img && (
                    <div className="relative aspect-[16/9] w-full bg-[#F7F5F0] border-b border-[#D8DEE8] overflow-hidden">
                      <Image
                        src={optimizeCloudinaryUrl(img, 1000)}
                        alt={product.mediaItems?.[0]?.altText || `${title} dashboard`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 640px"
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="p-7 space-y-4">
                    <div className="flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.08em] text-[#5B6779]">
                      <span>Our product · Bangladesh</span>
                      <span className="text-[#0A1628]">{product.stage || 'LIVE'}</span>
                    </div>
                    <h3 className="text-2xl font-semibold tracking-tight text-[#0A1628]">
                      {title}
                    </h3>
                    <p className="text-base text-[#5B6779] leading-relaxed">
                      {product.summary || product.description || product.tagline}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-6">
                      <Link
                        href={`/products/${product.slug}`}
                        className="editorial-link text-sm min-h-[44px]"
                      >
                        <span>View product</span>
                        <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/start-project?subject=${encodeURIComponent(`Demo request: ${title}`)}`}
                        className="text-sm font-medium text-[#5B6779] hover:text-[#0A1628] min-h-[44px] inline-flex items-center"
                      >
                        Request demo
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. PROCESS */}
      <section className="border-t border-[#D8DEE8] bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 py-16 sm:py-24 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="editorial-h2">How we work</h2>
            <Link href="/process" className="editorial-link text-base min-h-[44px]">
              <span>Full process</span>
              <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="border-t border-[#D8DEE8] pt-5 space-y-2.5">
                <span className="font-mono text-xs text-[#2563EB]">{step.num}</span>
                <h3 className="text-xl font-semibold text-[#0A1628]">{step.title}</h3>
                <p className="text-sm text-[#0A1628] leading-relaxed">{step.mrm}</p>
                <p className="text-sm text-[#5B6779] leading-relaxed">
                  You provide: {step.client}
                </p>
              </div>
            ))}
          </div>

          <ProcessOverlapStrip />
        </div>
      </section>

      {/* 7. FOUNDER STRIP */}
      <section className="border-t border-[#D8DEE8] bg-[#F7F5F0]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {founderPhoto && (
              <div className="md:col-span-3">
                <div className="relative aspect-[4/5] w-44 sm:w-56 rounded-[16px] overflow-hidden border border-[#D8DEE8] bg-white">
                  <Image
                    src={optimizeCloudinaryUrl(founderPhoto, 600)}
                    alt={`${founderName}, ${founderRole}`}
                    fill
                    loading="lazy"
                    sizes="224px"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
            <div className={`${founderPhoto ? 'md:col-span-9' : 'md:col-span-10'} space-y-3`}>
              <p className="editorial-label">
                {founderName} · {founderRole} · Sylhet
              </p>
              <p className="text-xl sm:text-2xl font-medium text-[#0A1628] leading-snug max-w-3xl">
                {founderBio}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ (3 Q+A) + FINAL CTA (Night Panel) */}
      <section className="border-t border-[#D8DEE8] bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-16 py-16 sm:py-24 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4 space-y-2">
              <p className="editorial-label">Questions</p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A1628]">
                Before we start
              </h2>
            </div>
            <div className="lg:col-span-8">
              <HomeFaqAccordion items={faqsList} />
            </div>
          </div>

          <div className="bg-[#071426] text-[#F7F5F0] rounded-[16px] p-8 sm:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#94A3B8]">
                Direct with {founderName} · Get a quote
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-[#F7F5F0]">
                Have a website or software project to scope?
              </h2>
              {companyEmail && (
                <p className="text-base text-[#94A3B8]">
                  Email directly:{' '}
                  <a
                    href={`mailto:${companyEmail}`}
                    className="text-[#F7F5F0] underline underline-offset-4"
                  >
                    {companyEmail}
                  </a>
                </p>
              )}
              {replyPromise && (
                <p className="text-sm text-[#94A3B8]">{replyPromise}</p>
              )}
            </div>

            <div className="shrink-0">
              <Link
                href="/start-project"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-base font-semibold px-8 min-h-[48px] transition-colors"
              >
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MobileStickyCta />
    </div>
  );
}
