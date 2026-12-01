/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', '"Noto Sans TC"', "sans-serif"],
        serif: ['"Source Serif 4"', '"Noto Serif TC"', "serif"],
        sans: ['"DM Sans"', '"Noto Sans TC"', "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        ink: "#15202b",
        seafoam: {
          DEFAULT: "#1f8a7a",
          soft: "#9fd6cc",
          deep: "#14685c",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "rise-in": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "phone-in": {
          from: { opacity: "0", transform: "translateY(24px) rotate(-1.5deg)" },
          to: { opacity: "1", transform: "translateY(0) rotate(0)" },
        },
        "sheet-up": {
          from: { transform: "translateY(110%)" },
          to: { transform: "translateY(0)" },
        },
        "atmosphere-drift": {
          from: { transform: "scale(1) translate(0, 0)" },
          to: { transform: "scale(1.06) translate(-1.5%, 1%)" },
        },
        "swipe-hint": {
          "0%, 20%": { transform: "translateX(0)" },
          "45%, 65%": { transform: "translateX(-56px)" },
          "85%, 100%": { transform: "translateX(0)" },
        },
        pulseRing: {
          "70%": { boxShadow: "0 0 0 12px rgba(0,122,255,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(0,122,255,0)" },
        },
      },
      animation: {
        "rise-in": "rise-in 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "phone-in": "phone-in 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "sheet-up": "sheet-up 0.7s cubic-bezier(0.2, 0.85, 0.2, 1) 0.2s both",
        "atmosphere-drift": "atmosphere-drift 18s ease-in-out infinite alternate",
        "swipe-hint": "swipe-hint 2.8s ease-in-out infinite",
        pulseRing: "pulseRing 1.8s ease-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
