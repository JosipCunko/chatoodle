import { redirect } from "next/navigation";
import { auth } from "../_lib/auth";
import GoogleSignInButton from "../_components/GoogleSignInButton";

export default async function LoginPage() {
  const session = await auth();
  const user = session?.user;

  if (user) {
    redirect("/chat");
  }

  return (
    <div
      className="w-full min-h-screen relative overflow-hidden flex items-center justify-center p-6"
      style={{ background: "#FAF6EC" }}
    >
      {/* faint ruled-paper lines */}
      <div className="pointer-events-none absolute inset-0 doodle-lines" />

      {/* scattered doodle chat bubbles — hidden on small screens so the card stays the focus */}
      <div className="hidden md:block pointer-events-none absolute inset-0">
        <Bubble
          text="hey!!"
          t
          top="14%"
          left="10%"
          rotate="-6deg"
          color="#FF6B4A"
          delay="0s"
        />
        <Bubble
          text="omg yes 😄"
          top="20%"
          left="72%"
          rotate="4deg"
          color="#2FB6A6"
          delay="0.15s"
        />
        <Bubble
          text="brb"
          top="70%"
          left="8%"
          rotate="5deg"
          color="#FFD65A"
          delay="0.3s"
        />
        <TypingBubble top="66%" left="76%" rotate="-4deg" delay="0.45s" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* wordmark */}
        <div className="text-center mb-10 select-none">
          <h1
            className="text-6xl leading-none"
            style={{
              fontWeight: 700,
              color: "#23262B",
              transform: "rotate(-2deg)",
            }}
          >
            Chatoodle
          </h1>
          <Squiggle />
          <p className="mt-3 text-lg" style={{ color: "#55585F" }}>
            pull up a chair, the chat&apos;s waiting
          </p>
        </div>

        {/* card, taped down like an index card */}
        <div
          className="relative bg-white rounded-md p-8 pt-10"
          style={{
            transform: "rotate(-1deg)",
            boxShadow: "0 18px 40px -12px rgba(35,38,43,0.18)",
            border: "1.5px solid #23262B",
          }}
        >
          <Tape />

          <p className="text-center text-sm mb-6" style={{ color: "#55585F" }}>
            Sign in to keep the conversation going
          </p>

          <GoogleSignInButton />

          <p className="text-center text-xs mt-5" style={{ color: "#9A968A" }}>
            No new password to remember. Promise.
          </p>
        </div>
      </div>

      <style>{`
        .doodle-lines {
          background-image: repeating-linear-gradient(
            to bottom,
            transparent,
            transparent 35px,
            #E4DCC8 36px
          );
        }

        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.75) rotate(var(--r, 0deg)) translateY(6px); }
          70% { opacity: 1; transform: scale(1.05) rotate(var(--r, 0deg)) translateY(0); }
          100% { opacity: 1; transform: scale(1) rotate(var(--r, 0deg)) translateY(0); }
        }

        @keyframes drawSquiggle {
          from { stroke-dashoffset: 220; }
          to { stroke-dashoffset: 0; }
        }

        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-3px); opacity: 1; }
        }

        .btn-wiggle:hover {
          transform: rotate(-1deg);
        }

        @media (prefers-reduced-motion: reduce) {
          .doodle-pop, .squiggle-path { animation: none !important; }
        }
      `}</style>
    </div>
  );
}

function Bubble({ text, top, left, rotate, color, delay }) {
  return (
    <div
      className="doodle-pop absolute px-4 py-2 text-base whitespace-nowrap"
      style={{
        top,
        left,
        color: "#23262B",
        background: "#fff",
        border: "1.5px solid #23262B",
        borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
        boxShadow: `2px 2px 0px ${color}`,
        // @ts-expect-error css var
        "--r": rotate,
        animation: `popIn 0.5s ease-out both`,
        animationDelay: delay,
      }}
    >
      {text}
    </div>
  );
}

function TypingBubble({ top, left, rotate, delay }) {
  return (
    <div
      className="doodle-pop absolute px-4 py-3 flex items-center gap-1.5"
      style={{
        top,
        left,
        background: "#fff",
        border: "1.5px solid #23262B",
        borderRadius: "225px 15px 255px 15px / 15px 255px 15px 225px",
        boxShadow: "2px 2px 0px #FF6B4A",
        // @ts-expect-error css var
        "--r": rotate,
        animation: `popIn 0.5s ease-out both`,
        animationDelay: delay,
      }}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "#23262B",
            display: "inline-block",
            animation: "typingDot 1.1s ease-in-out infinite",
            animationDelay: `${i * 0.15}s`,
          }}
        />
      ))}
    </div>
  );
}

function Squiggle() {
  return (
    <svg
      width="180"
      height="18"
      viewBox="0 0 180 18"
      className="mx-auto mt-1"
      style={{ display: "block" }}
    >
      <path
        d="M4 12 C 30 2, 50 18, 76 8 S 122 2, 148 12 S 172 4, 176 10"
        fill="none"
        stroke="#FF6B4A"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength="220"
        strokeDasharray="220"
        className="squiggle-path"
        style={{ animation: "drawSquiggle 0.8s ease-out 0.3s both" }}
      />
    </svg>
  );
}

function Tape() {
  return (
    <div
      className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-6"
      style={{
        background: "rgba(255, 214, 90, 0.55)",
        border: "1px solid rgba(35,38,43,0.15)",
        transform: "translateX(-50%) rotate(-2deg)",
      }}
    />
  );
}
