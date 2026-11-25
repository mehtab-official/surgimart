import Image from 'next/image'

import Link from 'next/link'
import { getContent } from '@/lib/site-content'
import { DEFAULT_EVENTS } from '@/lib/home-content'
import { Calendar, MapPin, ArrowRight } from 'lucide-react'

export async function EventsSection() {
  const EVENTS = await getContent('events', DEFAULT_EVENTS)
  return (
    <section className='py-16 sm:py-20 bg-mist'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6'>
        
        {/* Section Header */}
        <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4'>
          <div>
            <p className='text-xs font-bold uppercase tracking-widest text-accent mb-2'>International medical expos</p>
            <h2 className='font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight'>
              Exhibitions & Global Events
            </h2>
            <p className='text-slate-600 text-sm mt-1 max-w-xl'>
              Meet our leadership and technical engineering team at leading medical trade fairs worldwide.
            </p>
          </div>

          <Link
            href='/events'
            className='inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-navy hover:bg-navy-700 text-white text-sm font-bold transition-colors self-start md:self-auto'
          >
            <span>View All Trade Fairs</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Events Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {EVENTS.map(event => (
            <div 
              key={event.id}
              className='bg-white rounded-[28px] p-3 border border-slate-200 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group'
            >
              <div>
                {/* Event Image Banner */}
                {event.image && (
                  <div className='relative h-44 w-full overflow-hidden rounded-[20px] bg-slate-900'>
                    <Image fill sizes='100vw' 
                      src={event.image} 
                      alt={`${event.name} Surgical Showcase`}
                      className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent' />
                    <div className='absolute top-3 right-3'>
                      <span className='text-slate-900 font-bold bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/40 text-xs shadow-sm'>
                        {event.booth}
                      </span>
                    </div>
                  </div>
                )}

                <div className='px-3 pt-5 pb-2'>
                  {/* Event Category */}
                  <div className='flex items-center justify-between text-xs font-semibold mb-3'>
                    <span className='text-blue-600 uppercase tracking-wider text-xs font-extrabold'>{event.category}</span>
                  </div>

                  <h3 className='text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2'>
                    {event.name}
                  </h3>

                  <p className='text-sm text-slate-600 leading-relaxed mb-2'>
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Date & Location */}
              <div className='mx-3 mb-3 mt-2 p-4 rounded-2xl bg-clinical-light space-y-2 text-xs text-slate-700'>
                <div className='flex items-center gap-2 font-semibold text-slate-900'>
                  <Calendar size={14} className='text-blue-600' />
                  <span>{event.date}</span>
                </div>
                <div className='flex items-center gap-2 text-slate-600'>
                  <MapPin size={14} className='text-rose-500 shrink-0' />
                  <span className='truncate'>{event.location}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
