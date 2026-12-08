import { WHATSAPP_NUMBER } from "@/data/content";
import "./whatsapp.css";

const message = "Hello Moonlit Wardrobe, I have a question.";

/** Floating WhatsApp chat button, shown on every page. */
export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="wa-button wa-enter group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      {[0, 1.2].map((delay) => (
        <span key={delay} aria-hidden className="wa-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]" style={{ animationDelay: `${delay}s` }} />
      ))}
      <span aria-hidden className="wa-circle absolute inset-0 rounded-full transition-transform duration-300 group-hover:scale-115" />
      <span aria-hidden className="wa-bubble pointer-events-none absolute right-full mr-4 origin-right whitespace-nowrap rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-left text-xs font-semibold text-[#1b1740] shadow-[0_10px_30px_rgb(0_0_0/0.3)]">
        Chat with us 👋
        <span className="block text-[10px] font-normal text-[#4d4a70]">Questions? Message us on WhatsApp</span>
      </span>
      <span className="wa-shake relative flex">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-8 w-8 sm:h-9 sm:w-9">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.73-1.7-.82-.23-.08-.39-.12-.56.12-.17.25-.64.82-.78.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z" />
        </svg>
      </span>
    </a>
  );
}
