import { Reveal } from './reveal'
import { SectionEyebrow } from './section-eyebrow'

export function LeaderSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-26">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative mx-auto aspect-[819/991] w-full max-w-[420px] overflow-hidden rounded-2xl shadow-[0_16px_50px_rgba(1,97,59,0.1)]">
            <img
              src="/images/Revanth reddy.jpg"
              alt="Sri A. Revanth Reddy, Hon'ble Chief Minister of Telangana"
              width={819}
              height={991}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionEyebrow>A message from leadership</SectionEyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-pretty text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-[33px]">
              Government services, brought closer to every citizen.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-[16.5px] leading-relaxed text-muted-foreground">
              MeeSeva means “at your service.” It reflects our commitment to simple, dignified access to government.
              We have organised every service around the moments of a citizen&apos;s life. That makes the state
              easier to reach — for a new parent, a student, a farmer and a senior alike.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-6 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-soft font-heading font-bold text-brand">
                RR
              </span>
              <div>
                <div className="text-base font-semibold text-navy">Sri A. Revanth Reddy</div>
                <div className="text-[13.5px] font-medium text-orange">Hon&apos;ble Chief Minister, Telangana</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
