/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        spacegrotesk : ["SpaceGrotesk", "sans-serif"],
        ibm: ["IBMPlexSerif", "serif"],
      },
      backgroundImage: {
        founder: "url('../src/assets/images/founder.webp')",
         premium: "url('../src/assets/images/premium.webp')",

      },
      colors: {
        purple: "#8C46E5",
        blue: "#4543A0",
        lightPurple:"#F6EEFF",
        darkPurple:"#160337",
        purple100:"#190F2E",
          purple200:"#0C091A",
          gray:"#9892A3"
      },
    },
  },
  plugins: [],
};
