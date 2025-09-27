// src/app/about/page.tsx
import Link from "next/link";

export default function About() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>About Page</h1>
      <p> Hi! I’m Mehwish Amjad, an enthusiastic
         Artificial Intelligence student passionate
          about learning new technologies, building
           smart solutions, and exploring the future of AI. .</p>
      <img 
        src="manu.jpg" 
        alt="About Image" 
        style={{ width: "250px", borderRadius: "8px" }} 
      />
      <nav style={{ marginTop: "20px" }}>
        <Link href="/">Home</Link> | <Link href="/contact">Contact</Link>
      </nav>
    </div>
  );
}
