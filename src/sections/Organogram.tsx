// ============================================================================
//  Organisational structure (organogram).
//  EDIT THE `ORG` TREE BELOW to change roles or reporting lines:
//    each role can have `children` (the roles that report to it).
// ============================================================================
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface OrgRole {
  title: string;
  note?: string;
  children?: OrgRole[];
}

const ORG: OrgRole = {
  title: 'Chairman',
  children: [
    {
      title: 'Non-Executive Director',
      children: [
        {
          title: 'Chief Executive Officer',
          children: [
            { title: 'Business Development Officer' },
            {
              title: 'Operations Coordinator',
              children: [
                {
                  title: 'Operations Officer',
                  children: [
                    { title: 'Delivery Drivers & Dispatch Team' },
                    { title: 'Maintenance / Safety' },
                  ],
                },
              ],
            },
            { title: 'Admin / Finance', note: '(part-time)' },
          ],
        },
      ],
    },
  ],
};

const LINE = 'bg-ashco-green/60';

const Box = ({ role }: { role: OrgRole }) => (
  <div className="org-node relative z-10 w-44 xl:w-52 rounded-md border-2 border-ashco-green bg-white px-3 py-2.5 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
    <p className="font-body text-sm font-semibold leading-snug text-ashco-black">
      {role.title}
    </p>
    {role.note && <p className="font-body text-xs text-gray-500">{role.note}</p>}
  </div>
);

// Draws one role, a line down, then its reports side by side with a bar across.
const Branch = ({ role }: { role: OrgRole }) => {
  const kids = role.children ?? [];
  return (
    <div className="flex flex-col items-center">
      <Box role={role} />
      {kids.length > 0 && (
        <>
          <div className={`h-6 w-0.5 ${LINE}`} />
          <div className="flex justify-center">
            {kids.map((child, i) => (
              <div key={child.title} className="relative flex flex-col items-center px-2">
                {kids.length > 1 && (
                  <div
                    className={`absolute top-0 h-0.5 ${LINE} ${
                      i === 0 ? 'left-1/2 right-0' : i === kids.length - 1 ? 'left-0 right-1/2' : 'left-0 right-0'
                    }`}
                  />
                )}
                {kids.length > 1 && <div className={`h-6 w-0.5 ${LINE}`} />}
                <Branch role={child} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// Phones: the same tree as an indented list, so nothing needs sideways scrolling.
const Outline = ({ role, depth = 0 }: { role: OrgRole; depth?: number }) => (
  <li className={depth ? 'relative pl-5' : ''}>
    {depth > 0 && <span className={`absolute left-0 top-5 h-0.5 w-4 ${LINE}`} />}
    <div className="org-node rounded-md border-2 border-ashco-green bg-white px-3 py-2">
      <p className="font-body text-sm font-semibold text-ashco-black">
        {role.title} {role.note && <span className="font-normal text-gray-500">{role.note}</span>}
      </p>
    </div>
    {role.children && (
      <ul className={`ml-3 mt-2 space-y-2 border-l-2 border-ashco-green/60`}>
        {role.children.map((c) => (
          <Outline key={c.title} role={c} depth={depth + 1} />
        ))}
      </ul>
    )}
  </li>
);

const Organogram = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.org-node',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="structure" ref={sectionRef} className="relative bg-ashco-gray py-24 lg:py-32">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2">
            <div className="h-0.5 w-8 bg-ashco-yellow" />
            <span className="font-body text-sm font-semibold uppercase tracking-wider text-ashco-green">
              Who Leads Ashco
            </span>
            <div className="h-0.5 w-8 bg-ashco-yellow" />
          </div>
          <h2 className="mb-5 font-display text-4xl font-bold leading-[1.05] text-ashco-black sm:text-5xl lg:text-6xl">
            ORGANISATIONAL <span className="text-ashco-green">STRUCTURE</span>
          </h2>
          <p className="font-body text-base text-gray-600 leading-relaxed">
            Ashco Energy operates with a clearly defined leadership and operational
            framework designed to ensure accountability, efficiency, and structured
            decision-making across all business units.
          </p>
        </div>

        {/* Chart card */}
        <div className="mx-auto max-w-5xl rounded-2xl bg-white p-5 shadow-xl sm:p-10">
          <div className="mb-6 flex justify-center">
            <img src="/logo.png" alt="Ashco Energy" className="h-20 w-auto rounded-md object-contain sm:h-24" />
          </div>
          <div className="hidden justify-center lg:flex">
            <Branch role={ORG} />
          </div>
          <ul className="lg:hidden">
            <Outline role={ORG} />
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Organogram;
