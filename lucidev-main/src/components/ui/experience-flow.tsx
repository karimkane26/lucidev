import { useEffect, useRef, type CSSProperties } from "react";

/* Parcours en « flowchart » dans le style Point Bust :
   - une ligne verticale lumineuse (orange → jaune) qui se remplit au scroll, du premier poste au dernier ;
   - une carte par poste, qui apparaît quand elle entre à l'écran ; son point s'allume quand la ligne l'atteint ;
   - les formations sur une branche à côté (cyan), qui reste visible pendant qu'on lit les postes.
   Aucune librairie : React + Tailwind. */

export type FlowJob = { year: string; role: string; org: string };
export type FlowSchool = { year: string; title: string; org: string };

type Props = {
  /** Les postes, du plus récent au plus ancien (comme dans CONTENT) : affichés dans l'ordre chronologique. */
  experience: FlowJob[];
  education: FlowSchool[];
  id?: string;
  className?: string;
};

const YELLOW = "#ffc93c";
const CYAN = "#3ec6f5";

export function ExperienceFlow({ experience, education, id = "parcours", className = "" }: Props) {
  const listRef = useRef<HTMLOListElement>(null);
  const jobs = [...experience].reverse(); // du plus ancien au plus récent : la ligne avance dans le temps

  useEffect(() => {
    const list = listRef.current!;
    const items = [...list.querySelectorAll<HTMLLIElement>("[data-step]")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // apparition des cartes
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.setAttribute("data-in", "")),
      { rootMargin: "0px 0px -12% 0px" },
    );
    items.forEach((el) => (reduced ? el.setAttribute("data-in", "") : io.observe(el)));

    // remplissage de la ligne : jusqu'au milieu de l'écran
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = list.getBoundingClientRect();
      const mid = innerHeight * 0.55;
      const fill = reduced ? r.height : Math.min(r.height, Math.max(0, mid - r.top));
      list.style.setProperty("--fill", `${fill.toFixed(1)}px`);
      items.forEach((el) => {
        const on = el.offsetTop + 22 <= fill;
        if (on) el.setAttribute("data-on", "");
        else el.removeAttribute("data-on");
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [experience.length]);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative px-4 py-16 sm:px-10 sm:py-24 ${className}`}
      style={{ background: "#0a0a0c", color: "#f1f0f4" }}
    >
      <style>{FLOW_CSS}</style>

      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-start gap-4 sm:mb-14">
          <span className="pb-chip"><i />Parcours</span>
          <h2 id={`${id}-title`} className="pb-h2" style={{ fontSize: "clamp(28px, 3.4vw, 44px)" }}>
            Du premier stage à l’enseignement.
            <br />
            <span>Chaque poste a ajouté une brique.</span>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          {/* ---- expériences : la ligne principale ---- */}
          <ol ref={listRef} className="xf-list relative" style={{ "--fill": "0px" } as CSSProperties}>
            <span aria-hidden="true" className="xf-rail" />
            <span aria-hidden="true" className="xf-fill" />
            {jobs.map((j, i) => (
              <li key={j.org + j.year} data-step className="xf-step relative pb-8 pl-12 last:pb-0 sm:pl-16" style={{ "--i": i } as CSSProperties}>
                <span aria-hidden="true" className="xf-node" />
                <article className="xf-card">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="xf-year">{j.year}</span>
                    {i === jobs.length - 1 && <span className="xf-now">Actuel</span>}
                  </div>
                  <h3 className="mt-3 text-lg font-medium leading-snug tracking-[-0.01em] sm:text-xl">{j.role}</h3>
                  <p className="mt-1 text-sm" style={{ color: "#8f8e98" }}>{j.org}</p>
                </article>
              </li>
            ))}
          </ol>

          {/* ---- formations : la branche à côté ---- */}
          <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Formations">
            <div className="xf-branch relative pl-12">
              <span aria-hidden="true" className="xf-elbow" />
              <span aria-hidden="true" className="xf-brail" />
              <p className="mb-5 text-xs uppercase tracking-[0.14em]" style={{ color: "#8f8e98" }}>Formations</p>
              <ul className="flex flex-col gap-4">
                {education.map((s) => (
                  <li key={s.title} className="relative">
                    <span aria-hidden="true" className="xf-bnode" />
                    <div className="xf-card xf-school">
                      <span className="xf-year" style={{ color: CYAN }}>{s.year}</span>
                      <h3 className="mt-2 text-base font-medium leading-snug">{s.title}</h3>
                      <p className="mt-1 text-sm" style={{ color: "#8f8e98" }}>{s.org}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

const FLOW_CSS = `
.xf-rail,.xf-fill{position:absolute;left:15px;top:6px;width:2px;border-radius:2px}
.xf-rail{bottom:6px;background:rgba(255,255,255,.08)}
.xf-fill{height:min(var(--fill),calc(100% - 12px));background:linear-gradient(180deg,rgba(245,166,35,.25),#f5a623 40%,${YELLOW});box-shadow:0 0 14px rgba(255,201,60,.55),0 0 2px ${YELLOW}}
.xf-fill::after{content:"";position:absolute;left:50%;bottom:-5px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:${YELLOW};box-shadow:0 0 18px 4px rgba(255,201,60,.6)}
.xf-node{position:absolute;left:9px;top:22px;width:14px;height:14px;border-radius:50%;background:#0a0a0c;border:2px solid rgba(255,255,255,.18);transition:border-color .4s,background .4s,box-shadow .4s}
.xf-step[data-on] .xf-node{border-color:${YELLOW};background:${YELLOW};box-shadow:0 0 0 5px rgba(255,201,60,.14)}
.xf-card{position:relative;padding:18px 20px;border-radius:16px;background:rgba(40,40,46,.6);border:1px solid rgba(255,255,255,.08);backdrop-filter:blur(10px);transition:border-color .4s,transform .4s}
.xf-step .xf-card::before{content:"";position:absolute;left:-26px;top:28px;width:26px;height:1px;background:rgba(255,255,255,.1);transition:background .4s}
@media (min-width:640px){.xf-step .xf-card::before{left:-42px;width:42px}}
.xf-step[data-on] .xf-card::before{background:rgba(255,201,60,.6)}
.xf-step[data-on] .xf-card{border-color:rgba(255,201,60,.22)}
.xf-step{opacity:0;transform:translateY(26px);transition:opacity .7s cubic-bezier(.2,.8,.2,1),transform .7s cubic-bezier(.2,.8,.2,1)}
.xf-step[data-in]{opacity:1;transform:none}
.xf-year{font-size:12px;font-variant-numeric:tabular-nums;letter-spacing:.04em;color:${YELLOW}}
.xf-now{font-size:11px;padding:3px 8px;border-radius:6px;background:rgba(75,227,138,.14);color:#4be38a}
.xf-elbow{position:absolute;left:-40px;top:8px;width:56px;height:2px;background:linear-gradient(90deg,transparent,${CYAN});opacity:.7}
.xf-brail{position:absolute;left:15px;top:8px;bottom:20px;width:2px;border-radius:2px;background:linear-gradient(180deg,${CYAN},rgba(62,198,245,.1))}
.xf-bnode{position:absolute;left:-39px;top:20px;width:12px;height:12px;border-radius:50%;background:${CYAN};box-shadow:0 0 0 4px rgba(62,198,245,.15)}
.xf-school::before{content:"";position:absolute;left:-26px;top:25px;width:26px;height:1px;background:rgba(62,198,245,.45)}
@media (max-width:1023px){.xf-elbow{display:none}}
@media (hover:hover){.xf-card:hover{transform:translateY(-2px)}}
@media (prefers-reduced-motion:reduce){.xf-step{opacity:1;transform:none;transition:none}}
`;

export default ExperienceFlow;
