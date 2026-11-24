export default function StarRating({ value }: { value: number }) {
  return (
    <>
      {Array.from({ length: 5 }, (_, i) => {
        const n = i + 1;
        const icon =
          value >= n
            ? "bi-star-fill"
            : value >= n - 0.5
              ? "bi-star-half"
              : "bi-star";
        return <i key={n} className={`bi ${icon}`} />;
      })}
    </>
  );
}
