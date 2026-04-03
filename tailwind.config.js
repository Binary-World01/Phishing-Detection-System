/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: '#00ff9f',
          red: '#ff3b3b',
          blue: '#00c3ff',
          yellow: '#ffdd00',
          purple: '#b14aed',
        },
        cyber: {
          black: '#050505',
          dark: '#0a0a0f',
          panel: '#0d1117',
          border: '#1a2332',
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        mono: ['Share Tech Mono', 'monospace'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-green': '0 0 10px #00ff9f, 0 0 20px #00ff9f40, 0 0 40px #00ff9f20',
        'neon-blue': '0 0 10px #00c3ff, 0 0 20px #00c3ff40, 0 0 40px #00c3ff20',
        'neon-red': '0 0 10px #ff3b3b, 0 0 20px #ff3b3b40, 0 0 40px #ff3b3b20',
        'neon-purple': '0 0 10px #b14aed, 0 0 20px #b14aed40',
        'glow-sm': '0 0 5px currentColor, 0 0 10px currentColor',
        'panel': '0 8px 32px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255,255,255,0.05)',
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(0,195,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,195,255,0.05) 1px, transparent 1px)',
        'neon-gradient': 'linear-gradient(135deg, #00ff9f20, #00c3ff20)',
        'danger-gradient': 'linear-gradient(135deg, #ff3b3b20, #b14aed20)',
      },
      backgroundSize: {
        'grid': '50px 50px',
      },
      animation: {
        'pulse-neon': 'pulseNeon 2s ease-in-out infinite',
        'flicker': 'flicker 3s linear infinite',
        'scanline': 'scanline 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glitch': 'glitch 0.3s steps(2) infinite',
        'typing': 'typing 0.05s steps(1) forwards',
        'spin-slow': 'spin 8s linear infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'slide-in': 'slideIn 0.5s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'count-up': 'countUp 2s ease-out forwards',
        'blink': 'blink 1s step-end infinite',
        'grid-move': 'gridMove 20s linear infinite',
        'shake': 'shake 0.4s ease-in-out',
      },
      keyframes: {
        pulseNeon: {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '50%': { opacity: '0.7', filter: 'brightness(1.5)' },
        },
        flicker: {
          '0%, 95%, 100%': { opacity: '1' },
          '96%': { opacity: '0.4' },
          '97%': { opacity: '1' },
          '98%': { opacity: '0.2' },
          '99%': { opacity: '1' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '25%': { transform: 'translate(-2px, 1px)', filter: 'hue-rotate(20deg)' },
          '50%': { transform: 'translate(2px, -1px)', filter: 'hue-rotate(-20deg)' },
          '75%': { transform: 'translate(-1px, 2px)' },
          '100%': { transform: 'translate(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        gridMove: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '50px 50px' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-4px)' },
          '40%': { transform: 'translateX(4px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
      },
    },
  },
  plugins: [],
}
