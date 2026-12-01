/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Noto Sans TC"', "sans-serif"],
        serif: ['"Source Serif 4"', '"Noto Serif TC"', "serif"],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans TC"', "sans-serif"],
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
        ink: "#141820",
        signal: {
          DEFAULT: "#2f6bfd",
          soft: "#dbe6ff",
          deep: "#1d4ed8",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        phone: "0 18px 40px rgba(15, 18, 28, 0.14), 0 2px 6px rgba(15, 18, 28, 0.06)",
        lift: "0 10px 28px rgba(15, 18, 28, 0.1)",
      },
      keyframes: {
        "phone-in": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "sheet-up": {
          from: { transform: "translateY(110%)" },
          to: { transform: "translateY(0)" },
        },
        "swipe-hint": {
          "0%, 20%": { transform: "translateX(0)" },
          "45%, 65%": { transform: "translateX(-56px)" },
          "85%, 100%": { transform: "translateX(0)" },
        },
        pulseRing: {
          "70%": { boxShadow: "0 0 0 12px rgba(47,107,253,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(47,107,253,0)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "phone-in": "phone-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "sheet-up": "sheet-up 0.7s cubic-bezier(0.2, 0.85, 0.2, 1) 0.15s both",
        "swipe-hint": "swipe-hint 2.8s ease-in-out infinite",
        pulseRing: "pulseRing 1.8s ease-out infinite",
        "fade-up": "fade-up 0.45s ease-out both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
