// src/app/contact/page.tsx
import Link from "next/link";

export default function Contact() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Contact Page</h1>
      <p>You can reach us at contact@example.com</p>
      <img 
        src="manu.jpg" 
        alt="Contact Image" 
        style={{ width: "200px", borderRadius: "8px" }} 
      />
      <nav style={{ marginTop: "20px" }}>
        <Link href="/">Home</Link> | <Link href="/about">About</Link>
      </nav>
    </div>
  );
}
