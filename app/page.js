import Link from "next/link";
import { auth } from "./_lib/auth";
import Image from "next/image";
import {
  Send,
  Paperclip,
  Search,
  Settings,
  UserPlus,
  MessageSquare,
  Users,
  Bot,
} from "lucide-react";

export default async function Home() {
  const session = await auth();
  const user = session?.user;

  return (
    <div className="min-h-screen w-full bg-background text-text-primary">
      {/* Ruled paper lines overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent, transparent 35px, var(--border) 36px)",
        }}
      />

      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Chatoodle Logo"
              width={40}
              height={40}
            />
            <span
              className="text-xl font-bold"
              style={{
                color: "var(--text-primary)",
              }}
            >
              Chatoodle
            </span>
          </div>

          <div className="flex items-center gap-3">
            {!user && (
              <Link
                href="/login"
                className="sm:inline-block hidden px-5 py-2 rounded-full text-sm font-semibold border border-border text-text-primary hover:bg-surface transition-colors text-nowrap"
              >
                Log in
              </Link>
            )}
            <Link
              href="/chat"
              className="px-5 py-2 rounded-full text-sm font-bold text-text-primary transition-all hover:-translate-y-px text-nowrap"
              style={{
                background: "#FF6B4A",
                border: "1.5px solid #23262B",
                boxShadow: "3px 3px 0 #23262B",
              }}
            >
              Open Chat
            </Link>
          </div>
        </div>
      </header>

      <section className="relative z-10 pt-32 pb-20 px-6">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center">
          {/* Left copy */}
          <div>
            <div
              className="inline-block text-white text-xs font-bold px-3 py-1.5 rounded-full mb-6"
              style={{
                background: "#2FB6A6",
                border: "1.5px solid #23262B",
                boxShadow: "2px 2px 0 #23262B",
              }}
            >
              ✨ classic chat, zero nonsense
            </div>

            <h1
              className="text-5xl md:text-6xl font-bold leading-tight mb-5"
              style={{
                transform: "rotate(-1deg)",
              }}
            >
              The chat app that{" "}
              <span className="relative inline-block">
                <span className="relative z-10">just works.</span>
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                  height="10"
                >
                  <path
                    d="M2 8 C 50 1, 100 9, 150 4 S 185 9, 198 6"
                    fill="none"
                    stroke="#FF6B4A"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-text-secondary text-lg leading-relaxed mb-8 max-w-md">
              Message your people instantly — groups, private chats, image
              sharing, and a whole lot more. No bloat, no nonsense, just fast
              friendly chat.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="/chat"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-base text-white transition-all hover:-translate-y-0.5"
                style={{
                  background: "#FF6B4A",
                  border: "1.5px solid #23262B",
                  boxShadow: "4px 4px 0 #23262B",
                }}
              >
                Start chatting →
              </Link>
              {!user && (
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-base text-text-primary border border-border hover:bg-surface transition-colors"
                >
                  Log in
                </Link>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex">
                {["#FF6B4A", "#2FB6A6", "#FFD65A"].map((bg, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-surface"
                    style={{
                      background: bg,
                      marginLeft: i > 0 ? -10 : 0,
                      boxShadow: "0 0 0 1.5px #23262B",
                    }}
                  />
                ))}
              </div>
              <p className="text-sm text-text-secondary">
                <strong className="text-text-primary">3 happy chatters</strong>{" "}
                already doodling away
              </p>
            </div>
          </div>

          {/* Right: doodle chat mockup */}
          <div className="relative flex justify-center md:justify-end">
            <DoodleChatMockup />
          </div>
        </div>
      </section>

      <section className="relative z-10 py-20 px-6 bg-surface border-y border-border">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-3">
              packed with the good stuff
            </h2>
            <WavyUnderline />
            <p className="text-text-secondary mt-3 text-base max-w-lg mx-auto">
              Everything you&apos;d expect from a chat app — plus a few things
              you didn&apos;t.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <FeatureCard
              icon={<GroupIcon />}
              iconBg="#FFD65A"
              iconBorder="#23262B"
              title="Group chats"
              body="Create group chats for your friends, family, or team. Everyone in one place, no one left on read."
              rotate="-0.8deg"
            />
            <FeatureCard
              icon={<LockIcon />}
              iconBg="#2FB6A6"
              iconBorder="#23262B"
              title="Private & secure"
              body="Private chats and a dedicated account security page keep your conversations yours and yours alone."
              rotate="0.5deg"
            />
            <FeatureCard
              icon={<ImageIcon />}
              iconBg="#FF6B4A"
              iconBorder="#23262B"
              title="Image sharing"
              body="Drop photos straight into the chat. No third-party apps, no fuss — just tap and share."
              rotate="-0.4deg"
            />
            <FeatureCard
              icon={<PaletteIcon />}
              iconBg="#FFD65A"
              iconBorder="#23262B"
              title="Make it yours"
              body="Custom chat backgrounds, dark & light mode, and advanced appearance settings so the app looks exactly how you want it."
              rotate="0.7deg"
            />
            <FeatureCard
              icon={<PhoneIcon />}
              iconBg="#2FB6A6"
              iconBorder="#23262B"
              title="Phone number login"
              body="Sign in with your phone number — quick, familiar, and no extra accounts to remember."
              rotate="-0.6deg"
            />
            <FeatureCard
              icon={<SparkleIcon />}
              iconBg="#23262B"
              iconBorder="#23262B"
              title="Chatoodle AI"
              body="An AI assistant built right into your chats. Ask it anything, brainstorm together, or just see what it says."
              rotate="0.4deg"
              badge="Coming soon"
            />
          </div>
        </div>
      </section>
      <section className="relative z-10 py-20 px-6 bg-surface border-y border-border">
        <div className="">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-3">take a quick look</h2>
            <WavyUnderline />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <Image
              src="/appscreenchat.png"
              alt="Webapp image"
              width={800}
              height={300}
            />
            <Image
              src="/appearancepage.png"
              alt="Webapp image"
              width={800}
              height={400}
            />
            <Image
              src="/accountpage.png"
              alt="Webapp image"
              width={800}
              height={400}
            />
          </div>
        </div>
      </section>

      <section className="relative z-10 py-20 px-6">
        <div className="mx-auto max-w-xl text-center relative">
          <span
            className="absolute -top-6 left-8 text-3xl pointer-events-none select-none"
            style={{ transform: "rotate(-10deg)" }}
          >
            👋
          </span>
          <span
            className="absolute top-2 right-4 text-2xl pointer-events-none select-none"
            style={{ transform: "rotate(7deg)" }}
          >
            💬
          </span>
          <span
            className="absolute bottom-4 left-2 text-2xl pointer-events-none select-none"
            style={{ transform: "rotate(12deg)" }}
          >
            ✨
          </span>

          <div
            className="relative rounded-2xl px-10 py-14 overflow-hidden"
            style={{
              background: "#23262B",
              border: "1.5px solid #23262B",
              boxShadow: "6px 6px 0 #FF6B4A",
            }}
          >
            {/* Tape strip */}
            <div
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-20 h-6"
              style={{
                background: "rgba(255,214,90,0.65)",
                border: "1px solid rgba(255,214,90,0.3)",
                transform: "translateX(-50%) rotate(-1.5deg)",
              }}
            />

            <h2
              className="text-3xl md:text-4xl font-bold mb-3"
              style={{ color: "#FFD65A" }}
            >
              Ready to doodle?
            </h2>
            <p className="text-base mb-8" style={{ color: "#B0AFA8" }}>
              Your people are one click away.
            </p>
            <Link
              href={user ? "/chat" : "/login"}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-base transition-all hover:-translate-y-0.5"
              style={{
                background: "#FFD65A",
                border: "1.5px solid #FFD65A",
                color: "#23262B",
                boxShadow: "4px 4px 0 #FF6B4A",
              }}
            >
              {user ? "Go to chat →" : "Sign in with Google →"}
            </Link>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-border py-6 px-6 text-center">
        <span className="text-base font-bold">Chatoodle</span>
        <span className="text-text-secondary text-sm ml-2">
          — made with ✏️ & ❤️
        </span>
      </footer>

      <style>{`
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30%            { transform: translateY(-4px); opacity: 1; }
        }
        @keyframes popIn {
          0%   { opacity: 0; transform: scale(0.8) translateY(6px); }
          70%  { opacity: 1; transform: scale(1.03) translateY(0); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes floatUp {
          0%, 100% { transform: rotate(1.5deg) translateY(0px); }
          50%       { transform: rotate(1.5deg) translateY(-8px); }
        }
        @keyframes drawWave {
          from { stroke-dashoffset: 300; }
          to   { stroke-dashoffset: 0; }
        }
        .mockup-float { animation: floatUp 4s ease-in-out infinite; }
        .chat-msg     { animation: popIn 0.4s ease-out both; }
        .wave-path    { animation: drawWave 0.9s ease-out 0.2s both; }
        @media (prefers-reduced-motion: reduce) {
          .mockup-float, .chat-msg, .wave-path { animation: none !important; }
        }
      `}</style>
    </div>
  );
}

// ── Chat mockup ────────────────────────────────────────────────────────────────
export function DoodleChatMockup() {
  const msgs = [
    {
      from: "them",
      text: "Hey bro did you see the new avengers movie",
      time: "6:50 PM",
      delay: "0.1s",
    },
    { from: "me", text: "Hi bro 👋", time: "7:36 PM", delay: "0.3s" },
    {
      from: "me",
      text: "Yeahh letso go watch it now!!",
      time: "7:37 PM",
      delay: "0.5s",
    },
  ];

  return (
    <div
      className="mockup-float w-full max-w-[420px] rounded-xl overflow-hidden"
      style={{
        border: "1.5px solid #23262B",
        boxShadow: "6px 6px 0 #23262B",
        transform: "rotate(1.5deg)",
        display: "grid",
        gridTemplateColumns: "56px 148px 1fr",
        height: 340,
        background: "#2b2d31",
      }}
    >
      {/* ── Icon rail (leftmost thin column) ── */}
      <div
        className="flex flex-col items-center py-3 gap-3"
        style={{ background: "#1e1f22", borderRight: "1px solid #111" }}
      >
        {/* App logo */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center mb-1"
          style={{ background: "#FFD65A", border: "1.5px solid #23262B" }}
        >
          <MessageSquare size={16} color="#23262B" strokeWidth={2.5} />
        </div>
        <div className="w-8 h-px" style={{ background: "#333" }} />
        <NavIcon icon={<MessageSquare size={16} color="#949ba4" />} active />
        <NavIcon icon={<Users size={16} color="#949ba4" />} />
        <NavIcon icon={<Bot size={16} color="#949ba4" />} />
        <NavIcon icon={<UserPlus size={16} color="#949ba4" />} />
      </div>

      {/* ── Sidebar ── */}
      <div
        className="flex flex-col"
        style={{ background: "#2b2d31", borderRight: "1px solid #111" }}
      >
        {/* Search */}
        <div className="px-2 pt-3 pb-2">
          <div
            className="flex items-center gap-1.5 px-2 py-1.5 rounded"
            style={{ background: "#1e1f22" }}
          >
            <Search size={11} color="#949ba4" />
            <span className="text-[10px]" style={{ color: "#949ba4" }}>
              Search your friends...
            </span>
          </div>
        </div>

        {/* Chatoodle AI entry */}
        <div className="px-2 pb-1">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded">
            <Bot size={12} color="#949ba4" />
            <span
              className="text-[10px] font-medium"
              style={{ color: "#949ba4" }}
            >
              Chatoodle AI
            </span>
          </div>
        </div>

        {/* Section label */}
        <p
          className="text-[9px] font-bold px-3 py-1 uppercase tracking-wide"
          style={{ color: "#949ba4" }}
        >
          1 Friend
        </p>

        {/* Active chat item */}
        <div
          className="mx-1.5 px-2 py-2 rounded flex items-center gap-2"
          style={{ background: "#1e3a8a" }}
        >
          <Avatar name="T" color="#7c3aed" size={24} />
          <div className="min-w-0">
            <p
              className="text-[10px] font-semibold leading-tight truncate"
              style={{ color: "#e4e4e4" }}
            >
              Terminator2412
            </p>
            <p className="text-[9px] truncate" style={{ color: "#93c5fd" }}>
              No new messages
            </p>
          </div>
        </div>

        {/* Bottom: own user */}
        <div
          className="mt-auto px-2 py-2 flex items-center gap-1.5"
          style={{ borderTop: "1px solid #111" }}
        >
          <Avatar name="u" color="#FF6B4A" size={22} />
          <div className="flex-1 min-w-0">
            <p
              className="text-[9px] font-semibold leading-tight truncate"
              style={{ color: "#e4e4e4" }}
            >
              Ultron9
            </p>
            <p className="text-[9px]" style={{ color: "#949ba4" }}>
              #0016
            </p>
          </div>
          <Settings size={11} color="#949ba4" />
        </div>
      </div>

      {/* ── Main chat area ── */}
      <div className="flex flex-col" style={{ background: "#313338" }}>
        {/* Chat header */}
        <div
          className="px-3 py-2 flex items-center gap-2 shrink-0"
          style={{ borderBottom: "1px solid #111", background: "#313338" }}
        >
          <Avatar name="t" color="#7c3aed" size={22} />
          <div>
            <p
              className="text-[11px] font-bold leading-none"
              style={{ color: "#e4e4e4" }}
            >
              Terminator2412
            </p>
            <p className="text-[9px]" style={{ color: "#949ba4" }}>
              away
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-hidden px-3 py-2 flex flex-col gap-2">
          {/* Date separator */}
          <DateSeparator label="Monday, 3 Feb 2025" />

          {msgs.map((m, i) =>
            m.text === null ? (
              <TypingBubble key={i} delay={m.delay} />
            ) : (
              <ChatMsg
                key={i}
                from={m.from}
                text={m.text}
                time={m.time}
                delay={m.delay}
              />
            ),
          )}
        </div>

        {/* Composer */}
        <div className="px-2 pb-2 shrink-0">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
            style={{ background: "#383a40" }}
          >
            <span className="text-[10px] flex-1" style={{ color: "#6d6f78" }}>
              Type a message...
            </span>
            <Paperclip size={13} color="#6d6f78" />
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center"
              style={{ background: "#0ea5e9" }}
            >
              <Send size={11} color="#fff" strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function NavIcon({ icon, active }) {
  return (
    <div
      className="w-9 h-9 rounded-xl flex items-center justify-center"
      style={{ background: active ? "#313338" : "transparent" }}
    >
      {icon}
    </div>
  );
}

function Avatar({ name, color, size }) {
  return (
    <div
      className="rounded-full flex items-center justify-center shrink-0 font-bold uppercase"
      style={{
        width: size,
        height: size,
        background: color,
        fontSize: size * 0.42,
        color: "#fff",
      }}
    >
      {name[0]}
    </div>
  );
}

function DateSeparator({ label }) {
  return (
    <div className="flex items-center gap-2 my-0.5">
      <div className="flex-1 h-px" style={{ background: "#3f4147" }} />
      <span className="text-[9px] font-medium" style={{ color: "#949ba4" }}>
        {label}
      </span>
      <div className="flex-1 h-px" style={{ background: "#3f4147" }} />
    </div>
  );
}

function ChatMsg({ from, text, time, delay }) {
  const isMe = from === "me";
  return (
    <div
      className={`chat-msg flex ${isMe ? "justify-end" : "justify-start"}`}
      style={{ animationDelay: delay }}
    >
      <div
        className={`flex flex-col ${isMe ? "items-end" : "items-start"} max-w-[78%]`}
      >
        <div
          className="px-2.5 py-1.5 rounded-xl text-[11px] leading-snug"
          style={{
            background: isMe ? "#0ea5e9" : "#383a40",
            color: "#fff",
            borderRadius: isMe ? "14px 4px 14px 14px" : "4px 14px 14px 14px",
          }}
        >
          {text}
        </div>
        {time && (
          <span
            className="text-[8px] mt-0.5 px-0.5"
            style={{ color: "#6d6f78" }}
          >
            {time}
          </span>
        )}
      </div>
    </div>
  );
}

function TypingBubble({ delay }) {
  return (
    <div
      className="chat-msg flex justify-start"
      style={{ animationDelay: delay }}
    >
      <div
        className="px-3 py-2 flex items-center gap-1 rounded-xl"
        style={{
          background: "#383a40",
          borderRadius: "4px 14px 14px 14px",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block w-1 h-1 rounded-full"
            style={{
              background: "#949ba4",
              animation: "typingDot 1.1s ease-in-out infinite",
              animationDelay: `${i * 0.18}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Feature card ───────────────────────────────────────────────────────────────
function FeatureCard({ icon, iconBg, iconBorder, title, body, rotate, badge }) {
  return (
    <div
      className="relative p-6 rounded-xl bg-background border border-border"
      style={{
        transform: `rotate(${rotate})`,
        boxShadow: "4px 4px 0 var(--border)",
      }}
    >
      {badge && (
        <span
          className="absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded-full"
          style={{
            background: "#FFD65A",
            border: "1px solid #23262B",
            color: "#23262B",
          }}
        >
          {badge}
        </span>
      )}
      <div
        className="w-12 h-12 flex items-center justify-center mb-5"
        style={{
          background: iconBg,
          border: `1.5px solid ${iconBorder}`,
          borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
          boxShadow: `2px 2px 0 ${iconBorder}`,
        }}
      >
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-2 text-text-primary">{title}</h3>
      <p className="text-sm text-text-secondary leading-relaxed">{body}</p>
    </div>
  );
}

// ── Decorative ─────────────────────────────────────────────────────────────────
function WavyUnderline() {
  return (
    <svg
      width="200"
      height="14"
      viewBox="0 0 200 14"
      style={{ display: "block", margin: "0 auto" }}
    >
      <path
        className="wave-path"
        d="M4 10 C 30 2, 55 14, 80 7 S 130 2, 155 10 S 185 4, 196 8"
        fill="none"
        stroke="#FF6B4A"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength="300"
        strokeDasharray="300"
        strokeDashoffset="300"
      />
    </svg>
  );
}

// ── Icons ──────────────────────────────────────────────────────────────────────
const iconProps = {
  width: 20,
  height: 20,
  fill: "none",
  stroke: "#23262B",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const iconPropsWhite = { ...iconProps, stroke: "#ffffff" };

function SendIcon() {
  return (
    <svg {...iconPropsWhite} width={15} height={15} viewBox="0 0 24 24">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}
function GroupIcon() {
  return (
    <svg {...iconProps} viewBox="0 0 24 24">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function LockIcon() {
  return (
    <svg {...iconPropsWhite} viewBox="0 0 24 24">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
function ImageIcon() {
  return (
    <svg {...iconPropsWhite} viewBox="0 0 24 24">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  );
}
function PaletteIcon() {
  return (
    <svg {...iconProps} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <circle cx="8" cy="14" r="1.5" fill="#23262B" stroke="none" />
      <circle cx="12" cy="9" r="1.5" fill="#23262B" stroke="none" />
      <circle cx="16" cy="14" r="1.5" fill="#23262B" stroke="none" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg {...iconPropsWhite} viewBox="0 0 24 24">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.58 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function SparkleIcon() {
  return (
    <svg
      width={20}
      height={20}
      fill="none"
      stroke="#FFD65A"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
