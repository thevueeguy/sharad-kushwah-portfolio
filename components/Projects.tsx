import { motion } from "framer-motion";
import { CURRENT_PORTFOLIO, hereHaiku, portfolios, sideProjects } from "../data/projects";

const rise = (index: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay: index * 0.12 },
});

const Arrow = () => (
  <span aria-hidden="true" className="inline-block ml-2 text-red-700 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">
    ↗
  </span>
);

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 pt-4">
      {items.map((item) => (
        <li key={item} className="uppercase tracking-[2px] text-[10px] text-gray-400 border border-white/10 rounded-full px-3 py-1">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Side projects, then every version of this portfolio. This one leaves a haiku where its own link would be. */
export default function Projects() {
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} className="relative min-h-screen flex overflow-hidden flex-col items-center text-left max-w-full px-6 md:px-10 py-24">
      <div className="flex flex-col uppercase gap-3 z-10">
        <h3 className="tracking-[10px] md:tracking-[20px] text-center text-gray-500 text-base sm:text-xl md:text-2xl mx-auto font-medium">&nbsp;Projects</h3>
        <h3 className="text-center tracking-[3px] text-gray-500 text-xs sm:text-sm md:text-md">Built for the joy of it</h3>
      </div>

      <ul className="z-10 grid w-full max-w-6xl gap-5 pt-12 md:grid-cols-3">
        {sideProjects.map((project, index) => (
          <motion.li key={project.name} {...rise(index)} className="group relative flex flex-col rounded-lg border border-white/10 bg-black/60 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-red-700/60">
            <p className="uppercase tracking-[3px] text-[11px] text-red-600">{project.made}</p>
            <h4 className="pt-3 text-lg md:text-xl font-semibold">
              <a href={project.href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">
                {project.name}
              </a>
              <Arrow />
            </h4>
            <p className="flex-1 pt-3 text-sm leading-relaxed text-[#c7c2c2]">{project.note}</p>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="relative z-10 self-start pt-4 uppercase tracking-[3px] text-xs text-[#f1b05a] hover:underline underline-offset-4">
                Live demo ↗
              </a>
            )}
          </motion.li>
        ))}
      </ul>

      <div className="z-10 flex flex-col uppercase gap-3 pt-20">
        <h3 className="text-center tracking-[3px] text-gray-500 text-xs sm:text-sm md:text-md">This site, three times over</h3>
        <p className="normal-case text-center text-sm text-gray-400 max-w-xl">Every portfolio I&apos;ve built is still online. Each one links to the other two, and leaves a haiku where its own link would be.</p>
      </div>

      <ul className="z-10 grid w-full max-w-6xl gap-5 pt-10 md:grid-cols-3">
        {portfolios.map((version, index) =>
          version.id === CURRENT_PORTFOLIO ? (
            <motion.li key={version.id} {...rise(index)} className="relative flex flex-col overflow-hidden rounded-lg border border-red-800/80 bg-red-900/10 p-6 shadow-[0_0_40px_-10px_rgba(138,14,14,0.7)]">
              <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full border-2 border-[#5a4343] opacity-60" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full border-2 border-[#2c2c2c]" />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="uppercase tracking-[3px] text-[11px] text-gray-400">{version.started}</p>
                  <h4 className="pt-3 text-lg md:text-xl font-semibold">{version.name}</h4>
                </div>
                <span className="relative z-10 flex items-center gap-2 whitespace-nowrap rounded-full bg-black/70 px-3 py-1 uppercase tracking-[2px] text-[10px] text-[#f1b05a]">
                  <span aria-hidden="true" className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-600 opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
                  </span>
                  You are here
                </span>
              </div>
              <blockquote className="flex-1 space-y-1 pt-5">
                {hereHaiku.map((line, i) => (
                  <motion.p
                    key={line}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.4 + i * 0.35 }}
                    className={"text-base md:text-lg font-light italic " + (i === 2 ? "text-[#f1b05a]" : "text-white")}
                  >
                    {line}
                  </motion.p>
                ))}
              </blockquote>
              <Stack items={version.stack} />
            </motion.li>
          ) : (
            <motion.li key={version.id} {...rise(index)} className="group relative flex flex-col rounded-lg border border-white/10 bg-black/60 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-red-700/60">
              <p className="uppercase tracking-[3px] text-[11px] text-gray-400">{version.started}</p>
              <h4 className="pt-3 text-lg md:text-xl font-semibold">
                <a href={version.href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">
                  {version.name}
                </a>
                <Arrow />
              </h4>
              <p className="flex-1 pt-3 text-sm leading-relaxed text-[#c7c2c2]">{version.note}</p>
              <Stack items={version.stack} />
            </motion.li>
          )
        )}
      </ul>

      <motion.div
        initial={{
          width: 0,
          transform: "skew(0deg, 0deg)",
          borderRadius: "0 60px 60px 0",
        }}
        whileInView={{
          width: "100%",
          transform: "skew(0deg, 30deg)",
          borderRadius: "0 1px 1px 0",
        }}
        transition={{ duration: 1 }}
        viewport={{ once: false }}
        className="w-full absolute top-[30%] bg-white/10 left-0 h-[500px] skew-y-12"
      />
    </motion.div>
  );
}
