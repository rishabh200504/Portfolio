// Vector architecture & UI preview diagrams grounded strictly in each project's real features and stack.

export default function ProjectVisual({ type, number }) {
  if (type === "bodylanguage") {
    return (
      <div className="flex h-full flex-col justify-between rounded-lg border-2 border-[#0B192E] bg-[#0B192E] p-5 text-white">
        <div className="flex items-center justify-between">
          <span className="font-mono-label inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest text-blue-300 uppercase">
            <span className="h-2 w-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
            SYSTEM ARCHITECTURE
          </span>
          <span className="font-display text-2xl font-extrabold text-white/30">{number}</span>
        </div>

        <div className="my-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-blue-400/50 bg-[#11223D] p-3">
            <p className="font-mono-label text-[10px] font-bold text-blue-300">
              01 &middot; MULTIMODAL INPUT
            </p>
            <p className="mt-1 text-xs font-semibold text-white">
              Posture, Gestures &amp; Expressions
            </p>
          </div>
          <div className="rounded-md border border-white/20 bg-[#11223D] p-3">
            <p className="font-mono-label text-[10px] font-bold text-slate-300">
              02 &middot; API LAYER
            </p>
            <p className="mt-1 text-xs font-semibold text-white">
              Express.js + Netlify Functions
            </p>
          </div>
          <div className="rounded-md border border-[#3B82F6] bg-[#1D4ED8]/25 p-3 sm:col-span-2">
            <p className="font-mono-label text-[10px] font-bold text-blue-200">
              03 &middot; AI ENGINE &amp; PERSISTENCE
            </p>
            <p className="mt-1 text-xs font-semibold text-white">
              Google Gemini API (@google/genai) &rarr; MongoDB Feedback
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono-label text-[11px] text-blue-200">
          <span>Interview Preparation Feedback</span>
          <span className="font-semibold text-white">Multimodal AI</span>
        </div>
      </div>
    );
  }

  if (type === "coaching") {
    return (
      <div className="flex h-full flex-col justify-between rounded-lg border-2 border-[#0B192E] bg-[#0B192E] p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono-label text-xs font-bold text-white">Coaching Center ERP</p>
            <p className="font-mono-label text-[10px] text-blue-300">
              Admin &amp; Student Dual Modules
            </p>
          </div>
          <span className="font-mono-label rounded-sm border border-white/25 bg-[#11223D] px-2 py-0.5 text-[10px] font-bold text-white">
            {number}
          </span>
        </div>

        <div className="my-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-md border border-blue-400/40 bg-[#11223D] p-3">
            <p className="font-mono-label text-[10px] font-bold text-blue-300 uppercase">
              Admin Module
            </p>
            <p className="mt-1 text-xs text-slate-200">
              Create Quizzes, Mock Tests &amp; Marks
            </p>
          </div>
          <div className="rounded-md border border-white/20 bg-[#11223D] p-3">
            <p className="font-mono-label text-[10px] font-bold text-blue-200 uppercase">
              Student Module
            </p>
            <p className="mt-1 text-xs text-slate-200">
              Attempt Tests &amp; Track Attendance
            </p>
          </div>
          <div className="col-span-2 rounded-md border border-white/15 bg-[#162C4E] px-3 py-2 font-mono-label text-[10px] text-slate-200">
            Web (MongoDB + Express) &bull; Mobile (Flutter + Supabase) &bull; Nodemailer
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-2.5 font-mono-label text-[10px] text-blue-200">
          <span>Web + Cross-Platform Mobile</span>
          <span className="text-white">Live Portal</span>
        </div>
      </div>
    );
  }

  if (type === "affiliate") {
    return (
      <div className="flex h-full flex-col justify-between rounded-lg border-2 border-[#0B192E] bg-[#F7F8FA] p-5 text-[#0B192E]">
        <div className="flex items-center justify-between border-b border-[#0B192E]/15 pb-3">
          <div>
            <p className="font-mono-label text-xs font-bold text-[#0B192E]">Affiliate Webstore</p>
            <p className="font-mono-label text-[10px] text-[#526075]">
              Express.js + MongoDB + Cloudinary
            </p>
          </div>
          <span className="font-mono-label rounded-sm bg-[#0B192E] px-2 py-0.5 text-[10px] font-bold text-white">
            {number}
          </span>
        </div>

        <div className="my-4 space-y-2.5">
          <div className="flex items-center justify-between rounded-md border border-[#0B192E]/25 bg-white px-3 py-2">
            <span className="font-mono-label text-[11px] font-semibold">models/Product.js</span>
            <span className="font-mono-label rounded-sm bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
              MongoDB Schema
            </span>
          </div>
          <div className="flex items-center justify-between rounded-md border border-[#0B192E]/25 bg-white px-3 py-2">
            <span className="font-mono-label text-[11px] font-semibold">config/cloudinary.js</span>
            <span className="font-mono-label rounded-sm bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
              Media Uploads
            </span>
          </div>
          <div className="flex items-center justify-between rounded-md border border-[#0B192E]/25 bg-white px-3 py-2">
            <span className="font-mono-label text-[11px] font-semibold">middleware/auth.js</span>
            <span className="font-mono-label rounded-sm bg-[#0B192E] px-2 py-0.5 text-[10px] font-bold text-white">
              Route Auth
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#0B192E]/15 pt-2.5 font-mono-label text-[10px] text-[#526075]">
          <span>Multipart Form-Data (busboy / multer)</span>
          <span className="font-bold text-[#1D4ED8]">Deployed</span>
        </div>
      </div>
    );
  }

  // Smart City App (Concept)
  return (
    <div className="flex h-full flex-col justify-between rounded-lg border-2 border-[#0B192E] bg-[#EFF6FF] p-5 text-[#0B192E]">
      <div className="flex items-center justify-between border-b border-[#0B192E]/15 pb-3">
        <div>
          <p className="font-mono-label text-xs font-bold text-[#0B192E]">Smart City App</p>
          <p className="font-mono-label text-[10px] text-[#1D4ED8]">
            Flutter Concept Architecture
          </p>
        </div>
        <span className="font-mono-label rounded-sm bg-[#1D4ED8] px-2 py-0.5 text-[10px] font-bold text-white">
          CONCEPT &middot; {number}
        </span>
      </div>

      <div className="my-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-md border border-[#0B192E]/25 bg-white p-2.5">
          <p className="font-mono-label text-[10px] font-bold text-[#1D4ED8] uppercase">
            SOS &amp; Alerts
          </p>
          <p className="mt-1 text-xs font-medium text-[#0B192E]">
            Firebase Auth, Firestore &amp; FCM
          </p>
        </div>
        <div className="rounded-md border border-[#0B192E]/25 bg-white p-2.5">
          <p className="font-mono-label text-[10px] font-bold text-[#1D4ED8] uppercase">
            Emergency Routing
          </p>
          <p className="mt-1 text-xs font-medium text-[#0B192E]">
            Geolocator &amp; OpenStreetMap (OSRM)
          </p>
        </div>
        <div className="col-span-2 rounded-md border border-[#0B192E]/25 bg-white px-3 py-2 font-mono-label text-[10px] text-[#334155]">
          Civic Issue Photos (Cloudinary) &bull; Live Weather (Open-Meteo)
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#0B192E]/15 pt-2.5 font-mono-label text-[10px] text-[#526075]">
        <span>Cross-Platform Mobile Concept</span>
        <span className="font-bold text-[#0B192E]">Flutter (Dart)</span>
      </div>
    </div>
  );
}
