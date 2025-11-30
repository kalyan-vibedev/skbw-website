import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllServices, getServiceBySlug } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import MarkdownContent from '@/components/MarkdownContent';

export async function generateStaticParams() {
  const services = getAllServices();
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.title} — Sri Krishna Binding Works`,
    description: service.shortDescription,
    openGraph: {
      title: service.title,
      description: service.shortDescription,
      type: 'website',
    },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="bg-white">
      <section className="py-8 border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/services">
            <Button variant="link" className="p-0 text-[#ffb703] hover:text-[#fb8500]">
              <ArrowLeft className="mr-1 h-4 w-4" />
              Back to Services
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="text-sm font-medium text-[#ffb703] mb-2">{service.category}</div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{service.title}</h1>
            {service.price && (
              <p className="text-lg text-gray-600 font-medium">{service.price}</p>
            )}
          </div>

          <div className="aspect-video bg-gray-200 rounded-lg mb-8 overflow-hidden">
            <img
              src={service.featuredImage}
              alt={service.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <MarkdownContent content={service.content} />

          <div className="mt-12 pt-8 border-t">
            <div className="bg-gray-50 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Interested in this service?</h2>
              <p className="text-gray-600 mb-6">
                Contact us to discuss your requirements, get a quotation, or place an order.
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-[#ffb703] hover:bg-[#fb8500] text-white">
                  Contact Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            description: service.shortDescription,
            provider: {
              '@type': 'Organization',
              name: 'Sri Krishna Binding Works',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Vijayawada',
                addressRegion: 'Andhra Pradesh',
                addressCountry: 'IN',
              },
            },
            areaServed: ['Andhra Pradesh', 'Telangana'],
          }),
        }}
      />
    </div>
  );
}
