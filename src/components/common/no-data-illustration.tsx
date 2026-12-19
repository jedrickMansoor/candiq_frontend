import Image from "next/image";

interface NoDataIllustrationProps {
  subtitle: string;
  className?: string;
}

export function NoDataIllustration({
  subtitle,
  className,
}: NoDataIllustrationProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 py-4 ${className ?? ""}`}
    >
      <Image
        src="/images/illustrations/no-data.png"
        alt=""
        width={160}
        height={120}
        className="h-auto w-40"
      />
      <p className="text-sm text-text-muted">{subtitle}</p>
    </div>
  );
}
