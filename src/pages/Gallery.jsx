
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { createPortal } from "react-dom";
import "./Gallery.css";

function Gallery() {
  const categories = [
    "All",
    "Performances",
    "Dance",
    "Drumming",
    "Workshops",
    "Festivals",
  ];

  const [searchParams, setSearchParams] = useSearchParams();

  const requestedCategory = searchParams.get("category");

  const initialCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : "All";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryItems = [
    {
      title: "African Cultural Heritage",
      category: "Performances",
      image: "/images/wazobia%20culture.jpg",
    },
    {
      title: "Traditional Dance",
      category: "Dance",
      image: "/images/wazobia%20dance.jpg",
    },
    {
      title: "The Rhythm of Africa",
      category: "Drumming",
      image: "/images/wazobia%20drumming.jpg",
    },
    {
      title: "Cultural Learning",
      category: "Workshops",
      image: "/images/wazobia%20workshop.jpg",
    },
    {
      title: "Celebrating Our Heritage",
      category: "Festivals",
      image: "/images/wazobia%20festival.jpg",
    },
    {
      title: "Culture in Motion",
      category: "Performances",
      image: "/images/wazobia%20events.jpg",
    },
    {
      title: "African Traditions",
      category: "Performances",
      image: "/images/wazobia%20tradition.jpg",
    },
    {
      title: "The Spirit of WAZOBIA",
      category: "Festivals",
      image: "/images/wazobia-culture%202.jpg",
    },
  ];

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  function handleCategoryChange(category) {
    setActiveCategory(category);

    setSearchParams(
      category === "All" ? {} : { category }
    );
  }

  function openImage(item) {
    setSelectedImage(item);
  }

  function closeImage() {
    setSelectedImage(null);
  }

  function showPreviousImage() {
    if (!selectedImage) return;

    const currentIndex = galleryItems.findIndex(
      (item) => item.title === selectedImage.title
    );

    const previousIndex =
      (currentIndex - 1 + galleryItems.length) %
      galleryItems.length;

    setSelectedImage(galleryItems[previousIndex]);
  }

  function showNextImage() {
    if (!selectedImage) return;

    const currentIndex = galleryItems.findIndex(
      (item) => item.title === selectedImage.title
    );

    const nextIndex =
      (currentIndex + 1) % galleryItems.length;

    setSelectedImage(galleryItems[nextIndex]);
  }

  // Keep the lightbox fixed to the viewport and lock background scrolling.
  useEffect(() => {
    if (!selectedImage) return;

    const previousOverflow = document.body.style.overflow;

    function handleKeyDown(event) {
      if (event.key === "Escape") closeImage();
      if (event.key === "ArrowLeft") showPreviousImage();
      if (event.key === "ArrowRight") showNextImage();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedImage]);

  // Keep category selection synchronized with the URL.
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");

    setActiveCategory(
      categories.includes(categoryFromUrl)
        ? categoryFromUrl
        : "All"
    );
  }, [searchParams]);

  return (
    <main className="gallery-page">
      <section className="gallery-hero">
        <p className="eyebrow">OUR CREATIVE WORLD</p>

        <h1>
          Moments of Culture.
          <span>Stories Through Art.</span>
        </h1>

        <p className="gallery-intro">
          Explore the beauty, energy, and spirit of African
          heritage through our performances, traditions,
          workshops, and cultural celebrations.
        </p>
      </section>

      <section className="gallery-section">
        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category
                  ? "gallery-filter active"
                  : "gallery-filter"
              }
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <article
              className="gallery-item"
              key={item.title}
              style={{ "--item-index": index }}
            >
              <button
                type="button"
                className="gallery-image-button"
                onClick={() => openImage(item)}
                aria-label={`View ${item.title} image larger`}
              >
                <div className="gallery-image-wrapper">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                  <div className="gallery-overlay">
                    <span>{item.category}</span>
                    <h2>{item.title}</h2>

                    <p className="gallery-view-prompt">
                      View image <span>↗</span>
                    </p>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* PORTAL: Render lightbox directly under document.body */}
      {selectedImage &&
        createPortal(
          <div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedImage.title} image viewer`}
            onClick={closeImage}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={closeImage}
              aria-label="Close image viewer"
            >
              &times;
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-previous"
              onClick={(event) => {
                event.stopPropagation();
                showPreviousImage();
              }}
              aria-label="Previous image"
            >
              &#10094;
            </button>

            <div
              className="lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
              />

              <div className="lightbox-caption">
                <span>{selectedImage.category}</span>
                <h2>{selectedImage.title}</h2>
              </div>
            </div>

            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNextImage();
              }}
              aria-label="Next image"
            >
              &#10095;
            </button>
          </div>,
          document.body
        )}
    </main>
  );
}

export default Gallery;
