import Image from "next/image";

interface StarsProps {
  /** e.g. 4.5 shows four full stars and one outline */
  value: number;
  size?: number;
  /** "summary" = outline in primary (rating block), "review" = darker outline (review rows) */
  tone?: "summary" | "review";
}

export function Stars({ value, size = 18, tone = "summary" }: StarsProps) {
  const full = tone === "summary" ? "/icons/star.svg" : "/icons/star-review.svg";
  const empty = tone === "summary" ? "/icons/star-outline.svg" : "/icons/star-review-outline.svg";
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Image
          key={n}
          src={n <= Math.floor(value) ? full : empty}
          alt=""
          width={size}
          height={size}
        />
      ))}
    </div>
  );
}
