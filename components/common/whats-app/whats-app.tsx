
import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappBusinessIcon } from "@hugeicons/core-free-icons";

export default function WhatsApp() {
  const phoneNumber = "919771661629";
  const message = "Hi! I want to know more about your services.";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="
        fixed
        bottom-6
        right-6
        z-9999
        flex
        h-14
        w-14
        items-center
        justify-center
        rounded-full
        bg-[#25D366]
        text-white
        shadow-lg
        transition-transform
        duration-300
        hover:scale-110
        hover:bg-[#20BA5A]
      "
    >
      <HugeiconsIcon
        icon={WhatsappBusinessIcon}
        size={30}
        color="white"
        strokeWidth={2}
      />
    </a>
  );
}
