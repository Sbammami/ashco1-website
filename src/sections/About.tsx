import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Award, Users, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Text animation
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image 1 parallax
      gsap.fromTo(
        image1Ref.current,
        { opacity: 0, rotateX: 20 },
        {
          opacity: 1,
          rotateX: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: image1Ref.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.to(image1Ref.current, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Image 2 parallax
      gsap.fromTo(
        image2Ref.current,
        { opacity: 0, rotateX: -20 },
        {
          opacity: 1,
          rotateX: 0,
          duration: 1,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: image2Ref.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.to(image2Ref.current, {
        y: 50,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Stats animation
      gsap.fromTo(
        statsRef.current?.children || [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: Shield,
      title: 'HSE Compliant',
      description: 'Fully certified in Health, Safety & Environment standards',
    },
    {
      icon: Award,
      title: 'Licensed Provider',
      description: 'Department of Energy wholesale fuel license holder',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Well-trained professionals dedicated to excellence',
    },
    {
      icon: TrendingUp,
      title: 'Growing Network',
      description: 'Expanding footprint across all 36 states',
    },
  ];

  const highlights = [
    {
      title: 'Core Operations',
      text: 'Ashco focuses on the reliable supply of petroleum products to commercial and industrial clients including transporters and fleet operators in the manufacturing, mining, agricultural, and road construction sectors. A nationwide logistics framework supports consistent and timely delivery.',
    },
    {
      title: 'Operational Track Record',
      text: 'Ashco has recorded cumulative sales exceeding 346,000 litres of petroleum products, demonstrating strong market presence, growing customer confidence and an expanding distribution network across key national routes. This achievement reflects the company’s operational capabilities, effective supply chain management and commitment to reliable, efficient product delivery.',
    },
    {
      title: 'Strategic Sourcing & Partnerships',
      text: 'Ashco’s competitive advantage lies in its strong industry relationships, strategic sourcing capabilities and dependable supply network, enabling the company to deliver efficient, reliable and flexible energy supply solutions while maintaining a strong focus on service excellence and long-term business partnerships.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images Column */}
          <div className="relative w-full aspect-[12/11] order-2 lg:order-1">
            {/* Image 1 */}
            <div
              ref={image1Ref}
              className="absolute top-0 right-0 w-[78%] aspect-[3/2] rounded-2xl overflow-hidden shadow-2xl z-10"
              style={{ willChange: 'transform, opacity' }}
            >
              <img
                src="/about-truck.jpg"
                alt="White ASHCO fuel tanker with the slogan We keep you going"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Image 2 */}
            <div
              ref={image2Ref}
              className="absolute bottom-0 left-0 w-[72%] aspect-[27/20] rounded-2xl overflow-hidden shadow-2xl z-20"
              style={{ willChange: 'transform, opacity' }}
            >
              <img
                src="/about-2.jpg"
                alt="Ashco technician in green gloves connecting a fuel hose coupling to a tanker outlet"
                className="w-full h-full object-cover"
              />
            </div>

          </div>

          {/* Content Column */}
          <div className="order-1 lg:order-2">
            {/* Section Label */}
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-ashco-yellow" />
              <span className="font-body text-sm font-semibold text-ashco-green uppercase tracking-wider">
                Who We Are
              </span>
            </div>

            {/* Heading */}
            <h2
              ref={headingRef}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ashco-black mb-6 leading-[1.05]"
            >
              POWERING NIGERIA'S
              <span className="text-ashco-green"> INDUSTRIES</span>
            </h2>

            {/* Description */}
            <div ref={textRef} className="space-y-4 mb-8">
              <p className="font-body text-base text-gray-600 leading-relaxed">
                Ashco Energy Ltd is an indigenous downstream energy company
                engaged in the supply of petroleum products across Nigeria and
                select neighbouring markets. The company operates as a reputable
                fuel supply and distribution business, maintaining the highest
                standards of operational excellence, safety, quality and
                regulatory compliance.
              </p>
              <p className="font-body text-base text-gray-600 leading-relaxed">
                Ashco Energy is strategically positioned for scalable growth
                through expanded logistics capacity, strategic supply
                partnerships, and technology-driven operations across Nigeria's
                downstream energy value chain.
              </p>
            </div>

            {/* Features Grid */}
            <div ref={statsRef} className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group p-4 rounded-xl bg-ashco-gray hover:bg-ashco-green transition-all duration-300 cursor-default"
                >
                  <feature.icon className="w-8 h-8 text-ashco-green group-hover:text-ashco-yellow mb-3 transition-colors duration-300" />
                  <h3 className="font-display text-xl font-semibold text-ashco-black group-hover:text-white mb-1 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="font-body text-sm text-gray-600 group-hover:text-white/80 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Company Highlights */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 lg:mt-28">
          {highlights.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-2xl font-semibold text-ashco-green mb-3">
                {item.title}
              </h3>
              <p className="font-body text-base text-gray-600 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
