// src/app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Welcome to Home Page</h1>
      <img 
        src="manu.jpg"
        alt="Sample" 
        style={{ width: "300px", borderRadius: "8px" }} 
      />
      <nav style={{ marginTop: "20px" }}>
        <Link href="/about" style={{ marginRight: "15px" }}>About</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </div>
  );
}
