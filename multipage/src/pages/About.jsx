import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  return (
    <main className="container">
      <h1>About SUNRISE KINDERGARTEN</h1>
      <p className="hero-sub">A colorful world where kids learn through fun, creativity, and joy!</p>

      <div className="features-grid">
        <div className="feature-card"><h3>🎨 Creative Learning</h3><p>Hands-on activities that spark imagination.</p></div>
        <div className="feature-card"><h3>📚 Smart Curriculum</h3><p>Play-based learning designed for young minds.</p></div>
        <div className="feature-card"><h3>🤸 Outdoor Fun</h3><p>Safe playgrounds to explore and enjoy.</p></div>
        <div className="feature-card"><h3>❤️ Friendly Teachers</h3><p>Caring staff focusing on happiness and growth.</p></div>
        <div className="feature-card"><h3>🎶 Music & Dance</h3><p>Daily activities to build rhythm and confidence.</p></div>
        <div className="feature-card"><h3>🍎 Healthy Snacks</h3><p>Nutritious snacks provided every day.</p></div>
        <div className="feature-card"><h3>🧩 Problem Solving</h3><p>Brain games to boost memory and logic.</p></div>
        <div className="feature-card"><h3>🌟 Personality Growth</h3><p>Activities to improve communication & leadership.</p></div>
        <div className="feature-card"><h3>🏫 Language Skills</h3><p>Fostering early reading, writing, and speaking skills.</p></div>
        <div className="feature-card"><h3>🖌 Art & Craft</h3><p>Encouraging creativity through drawing, painting & craftwork.</p></div>
        <div className="feature-card"><h3>🧘 Mindfulness & Yoga</h3><p>Building focus, calmness, and body awareness.</p></div>
        <div className="feature-card"><h3>🌍 Cultural Activities</h3><p>Celebrating festivals and global awareness.</p></div>
      </div>

      <div className="back-home-wrap">
        <button className="btn back-home" onClick={() => navigate("/")}>
          ← Go Back to Home
        </button>
      </div>
    </main>
  );
}