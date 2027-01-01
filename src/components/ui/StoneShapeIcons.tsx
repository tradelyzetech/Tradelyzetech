import type { SVGProps } from "react";

interface StoneShapeIconProps extends SVGProps<SVGSVGElement> {
  shapeId?: string | null;
}

export function StoneShapeIcon({
  shapeId,
  className = "w-6 h-6",
  strokeWidth = 1.25,
  ...props
}: StoneShapeIconProps) {
  const normalizedId = shapeId?.toLowerCase().trim() || "";

  const renderShape = () => {
    switch (normalizedId) {
      case "round":
        return (
          <>
            <circle cx="12" cy="12" r="10" />
            <polygon points="10,7 14,7 17,10 17,14 14,17 10,17 7,14 7,10" />
            <path d="M12,2 L10,7 L4.9,4.9 L7,10 L2,12 L7,14 L4.9,19.1 L10,17 L12,22 L14,17 L19.1,19.1 L17,14 L22,12 L17,10 L19.1,4.9 L14,7 Z" />
          </>
        );
      case "princess":
        return (
          <>
            <rect x="3" y="3" width="18" height="18" />
            <rect x="7" y="7" width="10" height="10" />
            <path d="M3,3 L7,7 M21,3 L17,7 M21,21 L17,17 M3,21 L7,17" />
            <path d="M7,7 L17,17 M7,17 L17,7" />
          </>
        );
      case "cushion":
        return (
          <>
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <rect x="7" y="7" width="10" height="10" rx="2" />
            <path d="M4.5,4.5 L7,7 M19.5,4.5 L17,7 M19.5,19.5 L17,17 M4.5,19.5 L7,17" />
            <path d="M7,7 L17,17 M7,17 L17,7" />
          </>
        );
      case "emerald":
        return (
          <>
            <polygon points="7,2 17,2 22,7 22,17 17,22 7,22 2,17 2,7" />
            <polygon points="8,4 16,4 20,8 20,16 16,20 8,20 4,16 4,8" />
            <polygon points="9.5,6.5 14.5,6.5 17.5,9.5 17.5,14.5 14.5,17.5 9.5,17.5 6.5,14.5 6.5,9.5" />
          </>
        );
      case "asscher":
        return (
          <>
            <polygon points="7,3 17,3 21,7 21,17 17,21 7,21 3,17 3,7" />
            <polygon points="9,5 15,5 19,9 19,15 15,19 9,19 5,15 5,9" />
            <rect x="10.5" y="10.5" width="3" height="3" />
          </>
        );
      case "radiant":
        return (
          <>
            <polygon points="7,2 17,2 22,7 22,17 17,22 7,22 2,17 2,7" />
            <polygon points="9,5 15,5 18,8 18,16 15,19 9,19 6,16 6,8" />
            <path d="M9,5 L15,19 M9,19 L15,5" />
          </>
        );
      case "baguette":
        return (
          <>
            <rect x="5" y="2" width="14" height="20" />
            <rect x="8" y="5" width="8" height="14" />
            <path d="M5,2 L8,5 M19,2 L16,5 M19,22 L16,19 M5,22 L8,19" />
          </>
        );
      case "oval":
        return (
          <>
            <ellipse cx="12" cy="12" rx="9" ry="11" />
            <ellipse cx="12" cy="12" rx="5" ry="7" />
            <path d="M12,5 L7,12 L12,19 L17,12 Z" />
          </>
        );
      case "pear":
        return (
          <>
            <path d="M12 2 C12 2 4 9 4 15 C4 19.418 7.582 23 12 23 C16.418 23 20 19.418 20 15 C20 9 12 2 12 2 Z" />
            <path d="M12 6 C12 6 7 11 7 15 C7 17.761 9.239 20 12 20 C14.761 20 17 17.761 17 15 C17 11 12 6 12 6 Z" />
          </>
        );
      case "marquise":
        return (
          <>
            <path d="M12 2 C5 8 3 13 12 22 C21 13 19 8 12 2 Z" />
            <path d="M12 6 C8 10 7 13 12 18 C17 13 16 10 12 6 Z" />
          </>
        );
      case "heart":
        return (
          <>
            <path d="M12 22 C12 22 2 13 2 7 C2 3.5 5 2 8 2 C10 2 11.5 3 12 4.5 C12.5 3 14 2 16 2 C19 2 22 3.5 22 7 C22 13 12 22 12 22 Z" />
            <path d="M12 18 C12 18 6 11.5 6 7.5 C6 5.5 7.5 4.5 9 4.5 C10.5 4.5 11 5 12 6.5 C13 5 13.5 4.5 15 4.5 C16.5 4.5 18 5.5 18 7.5 C18 11.5 12 18 12 18 Z" />
          </>
        );
      case "trillion":
        return (
          <>
            <path d="M12 2 Q 20 8 22 18 Q 12 21 2 18 Q 4 8 12 2 Z" />
            <polygon points="12,6 17,16 7,16" />
          </>
        );
      default:
        return <path d="M12 2 L20 8 L12 22 L4 8 Z" />;
    }
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`fill-none ${className}`}
      {...props}
    >
      {renderShape()}
    </svg>
  );
}
