import GlobalContextProvider from "./_components/GlobalContextProvider";
import "@/app/_styles/globals.css";
import { Playpen_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import StatusHandler from "./_components/StatusHandler";

export const metadata = {
  title: "Chatoodle - Connect instatly with your friends",
  description: "A simple chat application ",
};

const PlaypenSans = Playpen_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playpensans",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${PlaypenSans.className} w-full max-w-[2000px] mx-auto h-full border border-border`}
      >
        <GlobalContextProvider>
          <main className="flex h-full bg-background">
            <StatusHandler />
            {children}
          </main>
        </GlobalContextProvider>
        <Toaster
          position="top-right"
          gutter={12}
          containerStyle={{ margin: "8px" }}
          toastOptions={{
            style: {
              background: "var(--background)",
              color: "var(--text-primary)",
              fontSize: "16px",
              maxWidth: "500px",
              padding: "14px 22px",
            },
            success: {
              duration: 5000,
            },
            error: {
              duration: 5000,
            },
          }}
        />
      </body>
    </html>
  );
}
