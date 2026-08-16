import { COMPANY_WHATSAPP, WHATSAPP_MESSAGE } from '../../utils/constants';

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${COMPANY_WHATSAPP.replace(/\D/g, '')}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/85 bg-[#25D366] text-white shadow-[0_8px_20px_rgba(0,0,0,0.35)] ring-2 ring-[#25D366]/35 transition-transform duration-200 hover:scale-105 hover:bg-[#1fb857] sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="h-7 w-7 sm:h-8 sm:w-8"
        fill="currentColor"
      >
        <path d="M19.11 17.43c-.28-.14-1.65-.82-1.9-.91-.25-.09-.43-.14-.61.14-.19.28-.7.91-.86 1.1-.16.19-.32.21-.59.07-.28-.14-1.17-.43-2.22-1.38-.82-.73-1.37-1.63-1.53-1.91-.16-.28-.02-.43.12-.57.13-.13.28-.32.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.49.07-.74.35-.25.28-.95.93-.95 2.27s.98 2.63 1.12 2.81c.14.19 1.9 2.9 4.6 4.07.64.28 1.14.45 1.53.58.64.2 1.22.18 1.68.11.51-.08 1.65-.68 1.88-1.34.23-.67.23-1.24.16-1.34-.07-.09-.25-.16-.53-.3Zm-2.87 6.48h-.01a10.56 10.56 0 0 1-5.4-1.48l-.39-.23-4.02 1.05 1.08-3.92-.25-.4a10.53 10.53 0 1 1 9 4.98Zm8.98-8.97a13.38 13.38 0 0 0-23.93-8.25A13.38 13.38 0 0 0 5.83 25.6L4 32l6.56-1.72a13.33 13.33 0 0 0 6.38 1.62h.01A13.38 13.38 0 0 0 25.22 14.94Z" />
      </svg>
    </a>
  );
}