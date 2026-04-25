import Image from "next/image";

export default function ChylLogo({
  className = "w-10 h-10",
}: {
  className?: string;
  color?: string; // kept for API compatibility, unused with image
}) {
  return (
    <div className={`relative ${className}`}>
      <Image
        src="/Chyl-Logo.png"
        alt="CHYL Logo"
        fill
        className="object-contain"
        priority
      />
    </div>
  );
}
