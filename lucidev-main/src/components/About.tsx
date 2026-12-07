import React from "react";

const aboutItems = [
  {
    label: 'Project done',
    number: 7
  },
  {
    label: 'Years of experience',
    number: 2
  }
];

export const About = () => {
  return (
    <section
      id="about"
      className="section"
    >
      <div className="container">
        <div className="bg-zinc-100 dark:bg-zinc-800/50 p-7 rounded-2xl md:p-12 reveal-up">
          <p className="text-zinc-600 dark:text-zinc-300 mb-4 md:mb-8 md:text-xl md:max-w-[60ch]">
            Welcome! I&apos;m KARIM, a professional web developer with a knack for crafting visually stunning and highly functional websites. Combining creativity and technical expertise, I transform your vision into a digital masterpiece that excels in both appearance and performance.
          </p>

          <div className="flex flex-wrap items-center gap-4 md:gap-7">
            {aboutItems.map(({ label, number }, key) => (
              <div key={key}>
                <div className="flex items-center mb:mb-2">
                  <span className="text-2xl font-semibold md:text-4xl">{number}</span>
                  <span className="text-sky-400 font-semibold">+</span>
                </div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
              </div>
            ))}
            <img
              src="/images/logo-icon.png"
              alt="Logo"
              width={30}
              height={30}
              className="ml-auto md:w-[40px] md:h-[40px] opacity-70 dark:opacity-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
