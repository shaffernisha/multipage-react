export default function Home() {
  return (
    <main className="container hero">
      <h1>Welcome to SUNRISE</h1>
      <p className="hero-sub">A perfect learning center for your little stars!</p>

      <div className="home-content">
        <p>
          At Sunrise Kindergarten, we believe that every child is a blooming flower.
          Our goal is to nurture creativity, imagination, curiosity, and kindness in
          a safe and joyful environment.
        </p>

        <ul className="home-points">
          <li>✔ Play-based learning</li>
          <li>✔ Activity-filled classrooms</li>
          <li>✔ Experienced, caring teachers</li>
          <li>✔ Safe & colorful environment</li>
          <li>✔ Personality development</li>
        </ul>
      </div>

      <img src="/assets/kid.jpg" alt="Kids" className="hero-img" />
    </main>
  );
}