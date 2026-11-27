import surajClean from "./assets/suraj-clean.jpg";

function App() {
  return (
    <div className="bg-[#0A0A0A] text-white font-sans overflow-x-hidden selection:bg-[#FFE600] selection:text-black">
      {/* ===== 1. HERO - Video jaisa ===== */}
      <section className="min-h-screen relative px-[4%] pt-6 pb-10 flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between text-[11px] tracking-[2px] text-zinc-400">
          <span>A PORTFOLIO IN PURE CHARACTER - EST. 2025</span>
          <span className="hidden md:block">SURAJ SINGH / MERN DEVELOPER</span>
          <span>HIRE ME ↗</span>
        </div>

        {/* Bada Naam Peeche */}
        <h1 className="absolute top-[18%] left-0 text-[22vw] md:text-[19vw] leading-none font-black text-transparent [-webkit-text-stroke:1px_#2a2a2a] select-none pointer-events-none">
          SURAJ
        </h1>

        {/* Photo + Yellow Box */}
        <div className="relative z-10 mt-10 md:mt-0 flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="order-2 md:order-1">
            <div className="bg-[#FFE600] text-black text-[11px] font-bold px-3 py-1.5 inline-block -rotate-2">
              MERN - PRIMARY STACK
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs">
                ● HIRE THE TECHIE - FOR THE BIGGEST
              </span>
              <span className="border border-red-500 text-red-500 rounded-full px-2 py-0.5 text-xs font-bold">
                7.14 CGPA
              </span>
            </div>
            <h2 className="text-[16vw] md:text-[7.5vw] leading-[0.85] font-black uppercase mt-4">
              SURAJ
              <br />
              SINGH
            </h2>
            <p className="mt-4 max-w-[400px] text-sm text-zinc-300 leading-relaxed">
              MERN Stack Developer. React, Node, Express, MongoDB se
              production-level apps banata hu. Ex - 3FI Tech, Noida. Code first,
              systems always.
            </p>
            <button
              onClick={() =>
                window.open(
                  "https://linkedin.com/in/suraj-kumar-singh-a64775225",
                )
              }
              className="mt-6 bg-[#FFE600] text-black font-black px-8 py-3.5 rounded-full hover:scale-105 transition"
            >
              HIRE ME ↗
            </button>
          </div>

          {/* Teri Photo - Video wali style */}
          <div className="order-1 md:order-2 relative w-[300px] md:w-[380px] shrink-0">
            <div className="absolute inset-0 bg-[#FFE600] translate-x-4 translate-y-4"></div>
            <img
              src={surajClean}
              className="relative w-full h-[420px] md:h-[520px] object-cover object-top grayscale-[20%]"
            />
            <div className="absolute -left-4 bottom-4 bg-black px-3 py-1 text-[11px] tracking-widest">
              SURAJ SINGH - 2026
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. PULL ME INTO YOUR TEAM - Video wala famous section ===== */}
      <section className="bg-[#EDEDE8] text-black px-[4%] py-16 md:py-24 relative overflow-hidden">
        <h2 className="text-[11vw] md:text-[6vw] leading-[0.9] font-black uppercase">
          PULL ME INTO
          <br />
          <span className="font-serif italic font-normal normal-case">
            your team.
          </span>
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-between mt-10 gap-10">
          <div className="text-5xl md:text-7xl">👈👉</div>
          <a
            href="mailto:surajkumarsingh3773299@gmail.com"
            className="bg-black text-white px-10 py-5 rounded-full font-black text-xl tracking-widest border-2 border-[#FF5C5C] hover:scale-105 transition shadow-[0_0_30px_rgba(0,0,0,0.3)]"
          >
            HIRE ME
          </a>
          <div className="flex gap-4 text-sm font-bold">
            <span>TOGETHER</span>
            <span>HELLO</span>
            <span>LET'S</span>
          </div>
        </div>
        <div className="mt-10 flex gap-6 text-[11px] tracking-widest text-zinc-600 flex-wrap">
          <span>LET'S TALK</span>
          <span>SHIP</span>
          <span>BUILD</span>
          <span className="text-red-500">TALK</span>
        </div>
        <p className="mt-6 text-[11px]">
          © 2026 SURAJ SINGH &nbsp; | &nbsp; surajkumarsingh3773299@gmail.com
          &nbsp; | &nbsp; GitHub - Surajsingh018
        </p>
      </section>

      {/* ===== 3. PROJECTS - THREE SYSTEMS ===== */}
      <section className="px-[4%] py-16">
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="bg-[#FFE600] text-black p-6 flex-1">
            <p className="text-[11px] font-bold tracking-widest">2025 - 2026</p>
            <h3 className="text-4xl md:text-5xl font-black leading-[0.9] mt-4">
              THREE
              <br />
              SYSTEMS.
              <br />
              Built in 2025.
            </h3>
            <img
              src={surajClean}
              className="w-full h-[280px] object-cover object-top mt-6 grayscale"
            />
          </div>
          <div className="flex-1 space-y-0">
            {[
              {
                n: "01",
                t: "HOSPITAL MANAGEMENT SYSTEM",
                d: "Patient, Doctor, Appointment, Billing, Pharmacy. JWT + bcrypt + httpOnly Cookies.",
              },
              {
                n: "02",
                t: "PROPY CONS - REAL ESTATE",
                d: "3FI Tech Project. Property Listing, Search, Filter. Redux Toolkit + REST APIs.",
              },
              {
                n: "03",
                t: "RAZORPAY PAYMENT GATEWAY",
                d: "Node/Express me Razorpay integrate kiya, secure payment flow.",
              },
            ].map((p) => (
              <div
                key={p.n}
                className="border-b border-zinc-800 py-6 flex gap-6 hover:bg-zinc-900 p-4 transition cursor-pointer"
              >
                <span className="text-4xl font-black text-zinc-600">{p.n}</span>
                <div>
                  <h4 className="text-xl md:text-2xl font-black">{p.t}</h4>
                  <p className="text-sm text-zinc-400 mt-1">{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. WHAT I BUILD WITH ===== */}
      <section className="bg-[#FFE600] text-black px-[4%] py-14">
        <h3 className="text-4xl md:text-6xl font-black uppercase">
          What I{" "}
          <span className="font-serif italic font-normal normal-case">
            build
          </span>{" "}
          with.
        </h3>
        <div className="grid md:grid-cols-3 gap-6 mt-8 font-bold text-sm md:text-base leading-loose">
          <div>
            REACT.JS
            <br />
            JAVASCRIPT ES6+
            <br />
            TAILWIND CSS
            <br />
            REDUX TOOLKIT
          </div>
          <div>
            NODE.JS
            <br />
            EXPRESS.JS
            <br />
            REST APIs
            <br />
            JWT AUTH
          </div>
          <div>
            MONGODB
            <br />
            MONGOOSE
            <br />
            GIT / GITHUB
            <br />
            VERCEL / RENDER
          </div>
        </div>
      </section>

      {/* ===== 5. THE EVIDENCE ===== */}
      <section className="bg-[#FFE600] text-black px-[4%] py-14 -mt-1">
        <h3 className="text-4xl md:text-6xl font-black uppercase">
          The Evidence
          <br />
          <span className="font-serif italic font-normal normal-case">
            in order.
          </span>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-black text-white p-4">
            <p className="text-3xl font-black">3FI TECH</p>
            <p className="text-xs mt-1">
              React Developer - July 2025 to Dec 2025, Noida
            </p>
          </div>
          <div className="bg-black text-white p-4">
            <p className="text-3xl font-black">7.14 CGPA</p>
            <p className="text-xs mt-1">B.Tech CSE - MMU, Ambala</p>
          </div>
          <div className="bg-black text-white p-4">
            <p className="text-3xl font-black">10+ PROJECTS</p>
            <p className="text-xs mt-1">MERN Production Apps</p>
          </div>
          <div className="bg-black text-white p-4">
            <p className="text-3xl font-black">100% MERN</p>
            <p className="text-xs mt-1">Frontend to Backend</p>
          </div>
        </div>
      </section>

      {/* ===== 6. FOOTER ===== */}
      <footer className="px-[4%] py-12 text-center">
        <h2 className="text-[12vw] md:text-[7vw] font-black leading-none uppercase">
          ONE LAST THING.
        </h2>
        <p className="mt-4 text-zinc-400">
          Your next creative developer might be right here.
        </p>
        <p className="font-black tracking-widest mt-2">SURAJ KUMAR SINGH</p>
        <button
          onClick={() => window.open("https://github.com/Surajsingh018")}
          className="mt-6 bg-white text-black px-8 py-3 rounded-full font-bold"
        >
          SEE MY GITHUB ↗
        </button>
      </footer>
    </div>
  );
}
export default App;
