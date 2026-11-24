import { useState } from "react";

export default function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [index, setIndex] = useState(0);
  const move = (step: number) =>
    setIndex((i) => (i + step + images.length) % images.length);

  return (
    <div className="product-gallery">
      <div className="main-showcase">
        <div className="image-zoom-container">
          <img
            src={images[index]}
            alt={alt}
            className="img-fluid main-product-image"
          />
          <div className="image-navigation">
            <button
              className="nav-arrow prev-image image-nav-btn"
              type="button"
              onClick={() => move(-1)}
            >
              <i className="bi bi-chevron-left" />
            </button>
            <button
              className="nav-arrow next-image image-nav-btn"
              type="button"
              onClick={() => move(1)}
            >
              <i className="bi bi-chevron-right" />
            </button>
          </div>
        </div>
      </div>

      <div className="thumbnail-grid">
        {images.map((src, i) => (
          <div
            key={src}
            className={`thumbnail-wrapper thumbnail-item ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          >
            <img
              src={src}
              alt={`${alt} - ảnh ${i + 1}`}
              className="img-fluid"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
