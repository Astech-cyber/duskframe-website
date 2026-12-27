window.tailwind = window.tailwind || {};
window.tailwind.config = {
  theme: {
    extend: {
      colors: {
        midnight: "#0B1220",
        "slate-night": "#131C2E",
        "dusk-blue": "#1E3A5F",
        ember: "#C2410C",
        tungsten: "#F59E0B",
        ivory: "#FAF7F2",
        horizon: "#8FB0D1",
        fog: "#A7B0C0",
        sand: "#E7DCCB",
        charcoal: "#0A0F1A"
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        heading: ["Manrope", "system-ui", "sans-serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"]
      },
      borderRadius: {
        card: "12px",
        btn: "8px"
      }
    }
  }
};
