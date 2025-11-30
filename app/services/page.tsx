import { Metadata } from 'next';
import Link from 'next/link';
import { getAllServices } from '@/lib/content';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Services — Sri Krishna Binding Works',
  description: 'Explore our range of notebook and binding services including student notebooks, practical records, and custom branded solutions for bulk orders.',
};

export default function ServicesPage() {
  const services = getAllServices();

  const categories = Array.from(new Set(services.map(s => s.category)));

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            From student notebooks to custom branded solutions, we deliver quality products
            for education and business across Andhra Pradesh and Telangana.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {categories.map((category) => {
            const categoryServices = services.filter(s => s.category === category);
            return (
              <div key={category} className="mb-16 last:mb-0">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">{category}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {categoryServices.map((service) => (
                    <Card key={service.slug} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="aspect-video bg-gray-200 rounded-md mb-4 overflow-hidden">
                          <img
                            src={service.featuredImage}
                            alt={service.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <CardTitle className="text-xl">{service.title}</CardTitle>
                        {service.price && (
                          <CardDescription className="text-sm font-medium">
                            {service.price}
                          </CardDescription>
                        )}
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-4">{service.shortDescription}</p>
                        <Link href={`/services/${service.slug}`}>
                          <Button variant="link" className="p-0 text-[#ffb703] hover:text-[#fb8500]">
                            Learn More <ArrowRight className="ml-1 h-4 w-4" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            We specialize in custom bulk orders for educational institutions and corporate clients.
            Contact us to discuss your specific requirements.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-[#ffb703] hover:bg-[#fb8500] text-white">
              Get in Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: services.map((service, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Service',
                name: service.title,
                description: service.shortDescription,
                provider: {
                  '@type': 'Organization',
                  name: 'Sri Krishna Binding Works',
                },
              },
            })),
          }),
        }}
      />
    </div>
  );
}
