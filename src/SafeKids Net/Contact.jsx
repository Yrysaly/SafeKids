import React, { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <section className="container page">
      <h2>Байланыс</h2>
      <p>Сұрақтарыңыз болса, хат жазсаңыз болады.</p>
      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <textarea placeholder="Хабарлама" value={msg} onChange={(e)=>setMsg(e.target.value)} />
        <button className="btn primary">Жіберу</button>
      </form>
    </section>
  );
}