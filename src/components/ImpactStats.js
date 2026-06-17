"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useCountUp } from "@/hooks/useCountUp";
import styles from "./ImpactStats.module.css";

const localImpactStats = [
  { value: 9, suffix: "+", label: "Active Programs" },
  { value: 5, suffix: "", label: "Core Values" },
  { value: 3, suffix: "", label: "Stakeholder Groups" },
  { value: 100, suffix: "%", label: "Volunteer-Driven" }
];

function StatCounter({ value, suffix, label }) {
  const { ref, display } = useCountUp(value, { suffix, duration: 1200 });
  return (
    <div className={styles.statItem} ref={ref}>
      <span className={styles.statValue}>{display}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

export default function ImpactStats() {
  const sectionRef = useScrollReveal();

  return (
    <section className={styles.statsSection} id="impact-stats" aria-label="Impact statistics" ref={sectionRef}>
      <div className={`${styles.statsGrid} stagger-children`}>
        {localImpactStats.map((stat, i) => (
          <div key={i} className={`${styles.statWrapper} reveal`}>
            <StatCounter
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
