import { experience } from '../../data/experience'
import { CareerTimeline } from '../experience/CareerTimeline'
import { ExperienceLedger } from '../experience/ExperienceLedger'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function WorkExperience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-20 pb-12 sm:pb-16">
      <Container>
        <SectionHeading id="experience-heading" description="My software development experience and earlier career.">
          Work Experience
        </SectionHeading>
        <div className="grid gap-7 sm:gap-8 lg:gap-10">
          <CareerTimeline entries={experience.filter((entry) => entry.techStack)} />
          <ExperienceLedger entries={experience} />
        </div>
      </Container>
    </section>
  )
}
