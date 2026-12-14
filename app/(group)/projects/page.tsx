// app/projects/page.tsx
import { ProjectCard } from "@/components/project-card";
import { MotionDiv } from "@/components/motion-div";

const allProjects = [
  {
    title: "Staff Credit",
    description:
      "A B2B credit platform for employees of partnered companies, built with React and TypeScript.",
    tags: ["React", "Redux", "TypeScript"],
    link: "https://console.bankbox.africa/register/tapcredit",
    images: [
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1767869052/tapcredit-signup_avwfpo.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1767869052/tapcredit-onboarding_mwbglp.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1767869052/tapcredit-add-users_oedoew.png",
    ],
    featured: true,
  },
  {
    title: "ShopDesk",
    description:
      "A simplified inventory management system for small businesses built with Next.js, Redux, TypeScript.",
    tags: ["Next.js", "Redux", "TypeScript"],
    link: "https://www.shopdesk.im/",
    images: [
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758043/shopdesk-home_fxxyma.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758046/shopdesk-dashboard_utywf7.png",
    ],
    featured: false,
  },
  {
    title: "School Wallet",
    description:
      "Secure school fees management system built with React and Recharts for data visualization.",
    tags: ["React", "Recharts"],
    link: "https://school-wallet-ex-iasr.vercel.app/",
    images: [
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758065/schoolwallet-home_yhxfxe.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758051/schoolwallet-dashboard_h9esfr.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758047/schoolwallet-report_iyvm6l.png",
    ],
    featured: true,
  },
  {
    title: "Movies-Mate",
    description:
      "A modern movie discovery platform built with Next.js, Supabase, and the TMDB API.",
    tags: ["Next.js", "Supabase"],
    link: "https://moviesmate-three.vercel.app/",
    images: [
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1746107773/moviesmate-home_uqapex.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1746107776/moviesmate-home2_smadlz.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1746107775/moviesmate-movie_t620rz.png",
    ],
    featured: true,
  },
  {
    title: "Gradific",
    description:
      "AI-powered grading tool for teachers and lecturers developed with Next.js and TypeScript.",
    tags: ["Next.js", "TypeScript"],
    link: "https://gradific.com/",
    images: [
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758037/gradific-home_vc4qau.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758063/gradific-signup_pxn16q.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758035/gradific-dashboard_x2ug9n.png",
    ],
  },
  {
    title: "AI-Translator",
    description:
      "Smart translation and summarization tool built using React and Chrome AI APIs.",
    tags: ["React", "Chrome APIs"],
    link: "https://ubokabasi-udoh.github.io/ai-translator/",
    images: [
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1746106667/ai-translate-home_mtves5.png",
    ],
  },
];

export default function ProjectsPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <MotionDiv
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs tracking-widest uppercase text-sky-400 mb-3">
            ARCHIVE / SELECTED WORK
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-white">
            Projects
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 mb-14 max-w-2xl leading-relaxed">
            A curated collection of FinTech consoles, SaaS tools, and experiments
            I&apos;ve built and shipped.
          </p>
        </MotionDiv>

        <div className="mb-20">
          <h2 className="font-display text-xl sm:text-2xl font-bold mb-6 text-white">
            Featured Work
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {allProjects
              .filter((project) => project.featured)
              .map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                  large
                />
              ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold mb-6 text-white">
            All Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {allProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
