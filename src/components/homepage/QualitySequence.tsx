import Image from 'next/image'

import { getContent } from '@/lib/site-content'
import { DEFAULT_QUALITY, type QualityStep } from '@/lib/home-content'
import { Cpu, ShieldCheck, Sparkles, Wrench, Waves, CheckCircle2 } from 'lucide-react'

const ICONS = [Cpu, ShieldCheck, Sparkles, Wrench, Waves]

const TINTS = ['bg-clinical-light', 'bg-teal-light', 'bg-amber-50', 'bg-rose-50', 'bg-sky-50']

export async function QualitySequence() {
  const q = await getContent('quality', DEFAULT_QUALITY)
  const QUALITY_STEPS = q.steps
  return (
    <section className='bg-mist py-16 sm:py-20'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-4'>

        {/* Headline tile */}
        <div className='md:col-span-12 lg:col-span-4 rounded-[28px] bg-navy text-white p-7 sm:p-9 flex flex-col justify-between min-h-[260px]'>
          <div>
            <p className='text-xs font-bold uppercase tracking-widest text-accent-light mb-3'>{q.eyebrow}</p>
            <h2 className='font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-bold leading-[1.08] tracking-tight'>
              {q.title}
            </h2>
          </div>
          <p className='text-sm text-slate-300 leading-relaxed mt-6'>
            {q.body}
          </p>
          <div className='relative mt-6 flex-1 min-h-[200px] overflow-hidden rounded-[20px]'>
            <Image fill sizes='(min-width:1024px) 33vw, 100vw' src={q.image} alt={q.title}
              className='object-cover object-center' />
          </div>
        </div>

        {/* Step tiles */}
        <div className='md:col-span-12 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4'>
          {QUALITY_STEPS.slice(0, 4).map((item, k) => <StepTile key={item.step} item={item} icon={ICONS[k]} tint={TINTS[k]} />)}
        </div>
        <div className='md:col-span-12 grid grid-cols-1 lg:grid-cols-2 gap-4'>
          {QUALITY_STEPS[4] && <StepTile item={QUALITY_STEPS[4]} icon={ICONS[4]} tint={TINTS[4]} wide />}
        </div>
      </div>
    </section>
  )
}

function StepTile({ item, icon: Icon, tint, wide }: { item: QualityStep; icon: typeof Cpu; tint: string; wide?: boolean }) {
  return (
    <div className={`group rounded-[28px] ${tint} p-5 flex flex-col gap-4 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ${wide ? 'sm:flex-row lg:col-span-2' : ''}`}>
      <div className={`relative overflow-hidden rounded-[20px] bg-slate-200 shrink-0 ${wide ? 'h-44 sm:h-auto sm:w-64' : 'h-40'}`}>
        <Image fill sizes='(min-width:1024px) 20vw, 100vw' src={item.image} alt={item.title}
          className='object-cover object-center group-hover:scale-105 transition-transform duration-500' />
        <span className='absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-xs font-extrabold text-navy tracking-wider'>STEP {item.step}</span>
      </div>
      <div className='flex-1 flex flex-col'>
        <div className='flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent'>
          <Icon size={14} /> {item.subtitle}
        </div>
        <h3 className='font-bold text-navy text-base mt-1.5 leading-snug'>{item.title}</h3>
        <p className='text-sm text-slate-600 leading-relaxed mt-2'>{item.description}</p>
        <ul className='flex flex-wrap gap-1.5 mt-auto pt-4'>
          {item.details.map(d => (
            <li key={d} className='flex items-center gap-1 text-xs text-slate-700 bg-white/80 rounded-full px-2.5 py-1'>
              <CheckCircle2 size={12} className='text-accent shrink-0' />{d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
