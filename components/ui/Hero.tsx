import Image from 'next/image'
import { Button } from './Button'
import { CalendlyButton } from './CalendlyButton'
import { cn } from '@/lib/cn'

interface HeroProps {
  /** The h1. Carries the search keyword ("CBT therapist in Bordeaux"), because
   * the tagline below it deliberately doesn't. */
  heading: string
  /** Sarah's tagline. Kept prominent as a lede, just no longer the h1. */
  tagline: string
  subhead: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
  imageSrc?: string
  imageAlt?: string
  className?: string
}

export function Hero({
  heading,
  tagline,
  subhead,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  imageSrc,
  imageAlt,
  className,
}: HeroProps) {
  return (
    <section
      className={cn(
        'max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center',
        className
      )}
    >
      <div className="flex flex-col gap-5">
        <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
          {heading}
        </h1>
        <p className="font-heading text-xl md:text-2xl font-medium text-sage-dark leading-snug max-w-lg">
          {tagline}
        </p>
        <p className="text-base md:text-lg text-muted leading-relaxed max-w-lg">
          {subhead}
        </p>
        <div className="flex flex-wrap gap-4 mt-1">
          <CalendlyButton href={primaryHref} variant="primary" size="lg">
            {primaryLabel}
          </CalendlyButton>
          <Button href={secondaryHref} variant="outline" size="lg">
            {secondaryLabel}
          </Button>
        </div>
      </div>

      {imageSrc && (
        <div className="relative h-80 md:h-[480px] rounded-2xl overflow-hidden">
          <Image
            src={imageSrc}
            alt={imageAlt ?? ''}
            fill
            className="object-cover object-top"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      )}
    </section>
  )
}
