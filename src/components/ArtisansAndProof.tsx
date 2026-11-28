/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Quote, Users } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { ARTISANS, GUEST_REFLECTIONS } from '../data/landingData';

export default function ArtisansAndProof() {
  return (
    <section id="artisans" className="bg-[#F5F2EC] text-[#111113] py-20 lg:py-32">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-10 lg:pb-14">
          <div className="lg:col-span-7 space-y-3.5">
            <p className="text-sm font-medium text-[#9A6515] inline-flex items-center gap-2">
              <Users size={15} aria-hidden="true" />
              <span>Our Artisans</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#111113]">
              Led by Ethiopian roasters, chefs, and ceremony hosts.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md">
              Hospitality carries real names and craft. Meet the Debre Birhan makers behind every
              Sidamo roast curve, clay-pot pour, and evening hearth feast.
            </p>
          </div>
        </div>

        {/* Sculpted Rounded Artisan Grid (Horizontal Snap Carousel on Mobile, 3-Column Grid on Desktop) */}
        <div className="-mx-5 px-5 md:mx-0 md:px-0 flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-5 lg:gap-7 pb-4 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {ARTISANS.map((person) => (
            <article
              key={person.id}
              className="snap-center shrink-0 w-[82vw] max-w-[340px] md:w-auto md:max-w-none bg-white border border-neutral-200/90 rounded-[28px] p-3 flex flex-col gap-5 shadow-[0_12px_32px_rgba(17,17,19,0.04)]"
            >
              <div className="aspect-[4/5] rounded-[20px] overflow-hidden bg-neutral-200">
                <EditorialImage
                  src={person.image}
                  alt={`${person.name}, ${person.role}`}
                  fallbackTitle={person.name}
                  containerClassName="w-full h-full"
                  className={`${person.objectPosition || 'object-top'} transition-transform duration-500 hover:scale-[1.03]`}
                />
              </div>

              <div className="px-2.5 pb-3 flex flex-col flex-1 justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-xs text-neutral-500 flex flex-wrap items-center gap-2">
                    <span className="text-[#9A6515] font-medium">{person.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{person.tenure}</span>
                  </div>

                  <h3 className="font-display text-2xl font-medium tracking-tight text-[#111113]">
                    {person.name}
                  </h3>

                  <p className="text-sm text-neutral-600 leading-relaxed">{person.bio}</p>
                </div>

                <p className="text-xs font-mono text-neutral-500 pt-3 border-t border-neutral-100">
                  Focus: {person.craftFocus}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Adjacent Guest Proof */}
        <div className="mt-16 lg:mt-24 pt-14 border-t border-neutral-300/70">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-10">
            <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#111113]">
              Notes from our highland tables
            </h3>
            <p className="text-xs font-mono text-neutral-500 tabular-nums">
              4.9 / 5.0 average across 640+ verified Debre Birhan visits
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {GUEST_REFLECTIONS.map((item) => (
              <figure
                key={item.id}
                className="bg-white border border-neutral-200/90 p-7 sm:p-9 rounded-[28px] flex flex-col justify-between gap-7 shadow-[0_10px_28px_rgba(17,17,19,0.03)]"
              >
                <div className="space-y-4">
                  <span className="w-10 h-10 rounded-2xl bg-[#F5F2EC] text-[#9A6515] flex items-center justify-center">
                    <Quote size={18} aria-hidden="true" />
                  </span>
                  <blockquote className="font-display text-lg sm:text-[1.35rem] font-normal leading-relaxed text-[#111113]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="pt-5 border-t border-neutral-100 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-[#111113]">{item.author}</div>
                    <div className="text-xs text-neutral-500 mt-0.5">
                      {item.role} · {item.context}
                    </div>
                  </div>
                  <div className="text-xs font-mono text-[#9A6515]">{item.dishOrdered}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
