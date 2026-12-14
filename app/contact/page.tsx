// app/contact/page.tsx
import { Contact } from '@/components/contact';
import { MotionDiv } from '@/components/motion-div';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <MotionDiv
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-12 w-full"
        >
          <p className="font-mono text-xs tracking-widest uppercase text-sky-400 mb-3">
            CONTACT
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-white">
            Get in Touch
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
            Have a project in mind or want to discuss potential opportunities? I&apos;m always open to interesting conversations and collaborations.
          </p>
        </MotionDiv>

        <Contact />
      </div>
    </div>
  );
}