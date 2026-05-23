import React from "react";

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 mt-12 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <div className="flex flex-col items-center md:items-start">
          <p className="font-medium text-slate-700 dark:text-slate-300">
            Designed and built with ❤️ by Salauddin
          </p>
          <p className="mt-1">Open-source educational platform for Game Theory.</p>
        </div>
        
        <div>
          <a
            href="https://www.buymeacoffee.com/salauddin.n"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFDD00] text-black font-semibold rounded-xl hover:bg-[#FFEA00] transition-transform hover:scale-105 active:scale-95 shadow-sm"
          >
            ☕ Buy me a coffee
          </a>
        </div>
      </div>
    </footer>
  );
}
