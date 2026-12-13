
import { HugeiconsIcon } from "@hugeicons/react";
import { socialLinks } from "@/constants/social-media";

interface SocialMediaIconProps {
  socials?: string[];
  size?: number;
  className?: string;
  iconClassName?: string;
  gap?: number;
  direction?: "row" | "column";
}

export default function SocialMediaIcon({
  socials = ["instagram", "facebook", "whatsapp"],
  size = 20,
  className = "",
  iconClassName = "",
  gap = 5,
  direction = "row",
}: SocialMediaIconProps) {
  const filteredSocials = socialLinks.filter((social) =>
    socials.includes(social.id)
  );

  return (
    <div
      className={`flex items-center ${
        direction === "row" ? "flex-row" : "flex-col"
      } ${className}`}
      style={{ gap: `${gap * 4}px` }}
    >
      {filteredSocials.map((social) => (
        <a
          key={social.id}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          title={social.name}
          className={`inline-flex items-center justify-center transition-all duration-300 ease-in-out ${iconClassName}`}
        >
          <HugeiconsIcon
            icon={social.icon}
            size={size}
            strokeWidth={1.7}
          />
        </a>
      ))}
    </div>
  );
}
