import Image from "next/image";
import { REVIEW_SUMMARY, SAMPLE_REVIEWS } from "@/lib/reviews";
import { Stars } from "./Stars";

export function Reviews() {
  const { rating, count, distribution } = REVIEW_SUMMARY;
  return (
    <section aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="px-4 pb-2 pt-4 text-title font-bold">
        Reviews
      </h2>
      <div className="flex flex-wrap gap-x-8 gap-y-6 p-4">
        <div className="flex flex-col gap-2">
          <p className="text-rating font-black">{rating}</p>
          <Stars value={rating} />
          <p className="text-body">{count} reviews</p>
        </div>
        <dl className="grid min-w-[200px] flex-1 grid-cols-[20px_1fr_40px] items-center gap-x-2 gap-y-3">
          {distribution.map((pct, i) => (
            <div key={i} className="contents">
              <dt className="text-small">{5 - i}</dt>
              <dd className="h-2 overflow-hidden rounded bg-line">
                <div className="h-full rounded bg-primary" style={{ width: `${pct}%` }} />
              </dd>
              <dd className="text-right text-small text-muted">{pct}%</dd>
            </div>
          ))}
        </dl>
      </div>
      <ul className="flex flex-col gap-8 p-4">
        {SAMPLE_REVIEWS.map((r) => (
          <li key={r.id} className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Image
                src={r.avatar}
                alt=""
                width={40}
                height={40}
                className="size-10 rounded-full object-cover"
              />
              <div>
                <p className="text-body font-medium">{r.author}</p>
                <p className="text-small text-muted">{r.when}</p>
              </div>
            </div>
            <Stars value={r.stars} size={20} tone="review" />
            <p className="text-body">{r.text}</p>
            <div className="flex gap-9 text-body text-muted">
              <span className="flex items-center gap-2">
                <Image src="/icons/thumbs-up.svg" alt="Helpful" width={20} height={20} />
                {r.likes}
              </span>
              <span className="flex items-center gap-2">
                <Image src="/icons/thumbs-down.svg" alt="Not helpful" width={20} height={20} />
                {r.dislikes}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
