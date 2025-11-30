import { Metadata } from 'next';
import { Award, Users, Target, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us — Sri Krishna Binding Works',
  description: 'Learn about Sri Krishna Binding Works, founded in 1996 by Yeggina Lakshmi Kantha Rao. Nearly three decades of excellence in notebook and binding manufacturing.',
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Sri Krishna Binding Works
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Nearly three decades of excellence in notebook and binding manufacturing, serving students,
            institutions, and businesses across Andhra Pradesh and Telangana.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  Sri Krishna Binding Works (SKBW) was founded in 1996 by Yeggina Lakshmi Kantha Rao
                  with a vision to provide quality notebooks and binding solutions to the educational
                  sector in Andhra Pradesh.
                </p>
                <p>
                  What started as a small binding workshop in Vijayawada has grown into a trusted
                  manufacturer serving thousands of students, educational institutions, and corporate
                  clients across the region. Our commitment to quality and reliability has remained
                  constant throughout our journey.
                </p>
                <p>
                  Today, we combine traditional craftsmanship with modern production techniques to
                  deliver products that meet the evolving needs of our customers while maintaining
                  the quality standards we&apos;ve built our reputation on.
                </p>
              </div>
            </div>
            <div className="aspect-square bg-gray-200 rounded-lg">
              <img
                src="/uploads/placeholder-about.jpg"
                alt="SKBW Manufacturing"
                loading="lazy"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at SKBW.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffb703] bg-opacity-10 rounded-full mb-4">
                <Award className="h-8 w-8 text-[#ffb703]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quality</h3>
              <p className="text-gray-600">
                Premium materials and meticulous attention to detail in every product we manufacture.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffb703] bg-opacity-10 rounded-full mb-4">
                <Users className="h-8 w-8 text-[#ffb703]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Reliability</h3>
              <p className="text-gray-600">
                Consistent production and on-time delivery that our clients can depend on.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffb703] bg-opacity-10 rounded-full mb-4">
                <Target className="h-8 w-8 text-[#ffb703]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-600">
                Adapting to changing needs while maintaining our commitment to excellence.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffb703] bg-opacity-10 rounded-full mb-4">
                <Heart className="h-8 w-8 text-[#ffb703]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Service</h3>
              <p className="text-gray-600">
                Building lasting relationships through exceptional customer service and support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#ffb703] to-[#fb8500] rounded-2xl p-8 md:p-12 text-white">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Commitment</h2>
              <p className="text-xl mb-6 leading-relaxed">
                At Sri Krishna Binding Works, we&apos;re committed to supporting education and business
                through quality products. Every notebook that leaves our facility represents our
                dedication to excellence and our belief in the power of education.
              </p>
              <p className="text-lg">
                <strong>Founded:</strong> 1996<br />
                <strong>Founder:</strong> Yeggina Lakshmi Kantha Rao<br />
                <strong>Location:</strong> Vijayawada, Andhra Pradesh<br />
                <strong>Serving:</strong> Andhra Pradesh & Telangana
              </p>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            mainEntity: {
              '@type': 'Organization',
              name: 'Sri Krishna Binding Works',
              alternateName: 'SKBW',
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
            },
          }),
        }}
      />
    </div>
  );
}
