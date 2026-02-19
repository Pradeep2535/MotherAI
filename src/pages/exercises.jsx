import React from "react";
import UserNavbar from "./Usernavbar";
import UserSidebar from "./usersidebar";
import "../cssonly/exercises.css";

const focusAreas = [
  {
    title: "Breathing and mobility",
    level: "All trimesters",
    duration: "8 to 12 min",
    benefit: "Improves posture, reduces back strain, and supports calm focus.",
    tips: ["Box breathing", "Cat-cow flow", "Side-lying open book"],
    videoUrl: "https://www.youtube.com/watch?v=0H2tQY9P5n8",
  },
  {
    title: "Gentle strength",
    level: "Trimester 2 and 3",
    duration: "12 to 18 min",
    benefit: "Builds stamina for daily tasks and labor preparation.",
    tips: ["Wall push-ups", "Chair squats", "Standing rows with band"],
    videoUrl: "https://www.youtube.com/watch?v=7mMZ1fQzQ1M",
  },
  {
    title: "Pelvic floor care",
    level: "All trimesters",
    duration: "6 to 10 min",
    benefit: "Supports bladder control and recovery after delivery.",
    tips: ["Slow Kegels", "Quick pulses", "Relaxation breaths"],
    videoUrl: "https://www.youtube.com/watch?v=1o2C2xN0fng",
  },
  {
    title: "Lower body release",
    level: "Trimester 2 and 3",
    duration: "10 to 15 min",
    benefit: "Eases hip pressure and supports circulation.",
    tips: ["Figure 4 stretch", "Butterfly pose", "Calf stretch"],
    videoUrl: "https://www.youtube.com/watch?v=4W0bI8x8XfU",
  },
  {
    title: "Core support",
    level: "Trimester 1 and 2",
    duration: "8 to 12 min",
    benefit: "Strengthens deep core without strain.",
    tips: ["Seated pelvic tilts", "Bird-dog", "Side planks on knees"],
    videoUrl: "https://www.youtube.com/watch?v=R8Vh8FZc_JE",
  },
  {
    title: "Restorative reset",
    level: "All trimesters",
    duration: "6 to 10 min",
    benefit: "Reduces stress and improves sleep quality.",
    tips: ["Legs on chair", "Neck release", "Guided relaxation"],
    videoUrl: "https://www.youtube.com/watch?v=Vx0bP4X0m0g",
  },
];

const weeklyPlan = [
  {
    day: "Monday",
    focus: "Breathing and mobility",
    intensity: "Low",
    time: "10 min",
  },
  {
    day: "Tuesday",
    focus: "Gentle strength",
    intensity: "Moderate",
    time: "15 min",
  },
  {
    day: "Wednesday",
    focus: "Pelvic floor care",
    intensity: "Low",
    time: "8 min",
  },
  {
    day: "Thursday",
    focus: "Lower body release",
    intensity: "Low",
    time: "12 min",
  },
  {
    day: "Friday",
    focus: "Core support",
    intensity: "Low",
    time: "10 min",
  },
  {
    day: "Weekend",
    focus: "Restorative reset",
    intensity: "Low",
    time: "10 min",
  },
];

const safetyNotes = [
  "Get approval from your care provider if you have any risk factors.",
  "Stop if you feel dizziness, pain, bleeding, or shortness of breath.",
  "Avoid exercises lying flat on your back after week 20.",
  "Keep a steady pace so you can still hold a conversation.",
];

function Exercises() {
  return (
    <div className="exercise-page">
      <UserNavbar />
      <div className="exercise-layout">
        <UserSidebar />
        <main className="exercise-content">
          <section className="exercise-hero">
            <div>
              <p className="exercise-pill">Safe movement for every trimester</p>
              <h1>Maternal exercise guide</h1>
              <p className="exercise-lead">
                Build a calm, consistent routine with gentle movement that
                supports strength, mobility, and recovery. Choose short sessions
                that feel good today.
              </p>
              <div className="exercise-hero-actions">
                <button className="exercise-primary">Start this week plan</button>
                <button className="exercise-secondary">View safety checklist</button>
              </div>
            </div>
            <div className="exercise-hero-card">
              <h2>Today in 12 minutes</h2>
              <ul>
                <li>2 min box breathing</li>
                <li>4 min gentle mobility flow</li>
                <li>4 min strength basics</li>
                <li>2 min lower body release</li>
              </ul>
              <div className="exercise-hero-meter">
                <div>
                  <span>Intensity</span>
                  <strong>Low to moderate</strong>
                </div>
                <div>
                  <span>Equipment</span>
                  <strong>Chair, band, cushion</strong>
                </div>
              </div>
            </div>
          </section>

          <section className="exercise-section">
            <div className="exercise-section-header">
              <h2>Focus areas</h2>
              <p>Mix and match based on energy, trimester, and comfort.</p>
            </div>
            <div className="exercise-grid">
              {focusAreas.map((area) => (
                <article key={area.title} className="exercise-card">
                  <div className="exercise-card-header">
                    <h3>{area.title}</h3>
                    <span className="exercise-badge">{area.level}</span>
                  </div>
                  <p className="exercise-meta">{area.duration}</p>
                  <p>{area.benefit}</p>
                  <div className="exercise-tags">
                    {area.tips.map((tip) => (
                      <span key={tip}>{tip}</span>
                    ))}
                  </div>
                  <a
                    className="exercise-video-link"
                    href={area.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Watch tutorial
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="exercise-section exercise-plan">
            <div className="exercise-section-header">
              <h2>This week plan</h2>
              <p>A gentle schedule to keep you consistent without overdoing it.</p>
            </div>
            <div className="exercise-plan-grid">
              {weeklyPlan.map((day) => (
                <div key={day.day} className="exercise-plan-card">
                  <div className="exercise-plan-top">
                    <h3>{day.day}</h3>
                    <span>{day.time}</span>
                  </div>
                  <p>{day.focus}</p>
                  <span className="exercise-plan-intensity">
                    Intensity: {day.intensity}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="exercise-section exercise-safety">
            <div className="exercise-section-header">
              <h2>Safety checklist</h2>
              <p>Keep movement supportive and stop when your body says so.</p>
            </div>
            <ul>
              {safetyNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <div className="exercise-callout">
              <div>
                <h3>Need extra guidance?</h3>
                <p>
                  A prenatal physiotherapist or certified trainer can personalize
                  a plan for your trimester and comfort level.
                </p>
              </div>
              <button className="exercise-secondary">Book a consult</button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Exercises;
