"use client";

export default function Header() {
  return (
    <header className="w-full border-b-[3px] border-brutal-black bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md border-[3px] border-brutal-black bg-accent-yellow shadow-brutal">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#050505"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <h1 className="font-heading text-2xl font-extrabold tracking-tight text-brutal-black">
              Attendify
            </h1>

          </div>
        </div>

        <span className="text-xs font-mono">Attendance planner</span>
      </div>
    </header>
  );
}
