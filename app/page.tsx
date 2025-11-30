import Link from 'next/link';
import { ArrowRight, Book, Award, Users, Clock } from 'lucide-react';
import { getAllServices, getAllBlogPosts } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const services = getAllServices().slice(0, 3);
  const posts = getAllBlogPosts().slice(0, 2);

  return (
    <>
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Quality Notebooks & Binding
              <span className="block text-[#ffb703]">Since 1996</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Sri Krishna Binding Works — Traditional craftsmanship combined with modern production
              for student notebooks, exercise books, and branded stationery across Andhra Pradesh & Telangana.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/services">
                <Button size="lg" className="bg-[#ffb703] hover:bg-[#fb8500] text-white">
                  View Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffb703] bg-opacity-10 rounded-full mb-4">
                <Clock className="h-8 w-8 text-[#ffb703]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">29+ Years</h3>
              <p className="text-gray-600">Industry Experience</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffb703] bg-opacity-10 rounded-full mb-4">
                <Award className="h-8 w-8 text-[#ffb703]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Premium</h3>
              <p className="text-gray-600">Quality Materials</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffb703] bg-opacity-10 rounded-full mb-4">
                <Users className="h-8 w-8 text-[#ffb703]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Trusted</h3>
              <p className="text-gray-600">By Institutions</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffb703] bg-opacity-10 rounded-full mb-4">
                <Book className="h-8 w-8 text-[#ffb703]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Custom</h3>
              <p className="text-gray-600">Bulk Solutions</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From student notebooks to custom branded solutions, we deliver quality products for education and business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {services.map((service) => (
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
                  <CardDescription className="text-sm text-[#ffb703] font-medium">
                    {service.category}
                  </CardDescription>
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

          <div className="text-center">
            <Link href="/services">
              <Button size="lg" variant="outline">
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Latest from Our Blog</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Insights from our journey in notebook manufacturing and binding excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {posts.map((post) => (
              <Card key={post.slug} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="aspect-video bg-gray-200 rounded-md mb-4 overflow-hidden">
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl">{post.title}</CardTitle>
                  <CardDescription>{new Date(post.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="link" className="p-0 text-[#ffb703] hover:text-[#fb8500]">
                      Read Article <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/blog">
              <Button size="lg" variant="outline">
                View All Posts
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#ffb703]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white mb-8">
            Contact us today for bulk orders, custom branding, or institutional partnerships.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="bg-white text-[#ffb703] hover:bg-gray-100">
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
            '@type': 'Organization',
            name: 'Sri Krishna Binding Works',
            alternateName: 'SKBW',
            url: 'https://skbw.com',
            foundingDate: '1996',
            founder: {
              '@type': 'Person',
              name: 'Yeggina Lakshmi Kantha Rao',
            },
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Vijayawada',
              addressRegion: 'Andhra Pradesh',
              addressCountry: 'IN',
            },
            description: 'Sri Krishna Binding Works (SKBW) — founded in 1996 by Yeggina Lakshmi Kantha Rao — is a notebook & binding manufacturer based in Vijayawada serving Andhra Pradesh & Telangana.',
            areaServed: ['Andhra Pradesh', 'Telangana'],
          }),
        }}
      />
    </>
  );
}
