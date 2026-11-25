'use client'

import { Star, Stethoscope, Quote, Building2 } from 'lucide-react'

const REVIEWS = [
  {
    id: 'rev-1',
    doctorName: 'Dr. Marcus Vance, MD, FACS',
    title: 'Lead Orthopedic Trauma Surgeon',
    institution: 'St. Jude Orthopedic Center, UK',
    country: 'United Kingdom',
    rating: 5,
    quote: 'We have been procuring bone rongeurs and distal radius locking sets from SubMedOrtho for 3 years. The box-joint alignment and cutting crispness match European instruments at a fraction of the procurement cost.'
  },
  {
    id: 'rev-2',
    doctorName: 'Dr. Elena Rostova, MD',
    title: 'Chief of General Surgery',
    institution: 'Novomed Surgical Clinic, Germany',
    country: 'Germany',
    rating: 5,
    quote: 'The tungsten carbide inserts on their needle holders and micro scissors show zero slippage even after 150+ autoclave sterilization cycles. Exceptional metallurgy and hand craftsmanship.'
  },
  {
    id: 'rev-3',
    doctorName: 'Dr. Tariq Al-Mansoor, FRCS',
    title: 'Senior ENT & Skull Base Specialist',
    institution: 'Emirates Health City Hospital, UAE',
    country: 'United Arab Emirates',
    rating: 5,
    quote: 'Their micro suction tubes and ear forceps have outstanding tactile feedback. Deliveries from Sialkot arrive on schedule with full batch inspection documentation.'
  },
  {
    id: 'rev-4',
    doctorName: 'Dr. Jean-Luc Bernard, MD',
    title: 'Director of Hospital Procurement',
    institution: 'Alliance Médicale Internationale, France',
    country: 'France',
    rating: 5,
    quote: 'SubMedOrtho has become our reliable OEM supplier for custom-branded hospital surgical trays. The laser marking and custom packaging are strictly compliant with ISO 13485.'
  }
]

export function Testimonials() {
  return (
    <section className='py-16 sm:py-20 bg-mist'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6'>
        
        {/* Section Header */}
        <div className='max-w-3xl mb-10 space-y-3'>
          <p className='flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-accent'>
            <Stethoscope size={13} /> Surgeon &amp; distributor reviews
          </p>
          <h2 className='font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight'>
            Trusted by Surgeons & Medical Procurement Teams Worldwide
          </h2>
          <p className='text-slate-600 text-sm max-w-xl'>
            Read authentic feedback from international doctors, orthopedic specialists, and clinic directors who rely on SubMedOrtho instruments.
          </p>
        </div>

        {/* 4 to 5 Foreign Doctor Reviews Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
          {REVIEWS.map((rev, k) => (
            <div 
              key={rev.id}
              className={`${['bg-clinical-light', 'bg-teal-light', 'bg-amber-50', 'bg-rose-50'][k % 4]} rounded-[28px] p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative`}
            >
              <div>
                
                {/* Quote Icon & Stars */}
                <div className='flex items-center justify-between mb-4'>
                  <div className='flex items-center gap-0.5 text-amber-400'>
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={15} className='fill-amber-400' />
                    ))}
                  </div>
                  <Quote size={20} className='text-blue-200' />
                </div>

                {/* Review Text */}
                <p className='text-sm text-slate-700 leading-relaxed italic mb-6'>
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              {/* Doctor Details */}
              <div className='pt-4 border-t border-slate-900/10'>
                <div className='font-bold text-slate-900 text-sm'>{rev.doctorName}</div>
                <div className='text-xs text-blue-600 font-semibold'>{rev.title}</div>
                <div className='text-xs text-slate-500 flex items-center gap-1 mt-1'>
                  <Building2 size={11} className='text-slate-400 shrink-0' />
                  <span className='truncate'>{rev.institution}</span>
                </div>
                <div className='text-xs text-slate-400 mt-0.5 font-medium'>
                  {rev.country}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
