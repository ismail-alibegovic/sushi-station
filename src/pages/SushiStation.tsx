import { useEffect } from "react";

export default function SushiStation() {
  useEffect(() => {
    window.location.replace("/index-standalone.html");
  }, []);

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F8F6F2] flex items-center justify-center font-sans">
      <div className="text-center">
        <div className="text-sm tracking-[0.3em] uppercase text-[#C81E2C]">Sushi Station</div>
        <div className="mt-4 text-2xl">Loading site…</div>
      </div>
    </main>
  );
}
