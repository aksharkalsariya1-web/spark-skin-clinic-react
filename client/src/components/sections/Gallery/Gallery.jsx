import "./Gallery.css";
import FadeIn from "../../ui/FadeIn/FadeIn";
import GalleryLightbox from "../../ui/GalleryLightbox/GalleryLightbox";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaExpandAlt } from "react-icons/fa";
import staticGallery from "../../../data/gallery";

function Gallery() {
    const [gallery, setGallery] = useState([]);
    const [activeImage, setActiveImage] = useState(null);

    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_URL}/api/gallery`)
            .then((r) => r.json())
            .then((data) => {
                if (data.success && data.gallery.length > 0) {
                    setGallery(data.gallery.slice(0, 6));
                } else {
                    setGallery(staticGallery.slice(0, 6));
                }
            })
            .catch(() => setGallery(staticGallery.slice(0, 6)));
    }, []);

    return (
        <FadeIn>
            <section id="gallery" className="gallery-preview-section">
                <div className="gallery-preview-inner">
                    <span className="eyebrow-pill">CLINIC TOUR</span>

                    <h2 className="gallery-preview-heading">
                        Our Clinic <span className="serif-accent">Facilities</span>
                    </h2>

                    <p className="gallery-preview-desc">
                        Explore our hygienic treatment suites, US-FDA approved laser rooms, and
                        welcoming patient spaces in Kamrej, Surat. Click any photo to inspect.
                    </p>

                    <div className="gallery-preview-grid">
                        {gallery.map((image) => (
                            <button
                                key={image._id || image.id}
                                type="button"
                                className="gallery-preview-card"
                                onClick={() => setActiveImage(image)}
                            >
                                <div className="gallery-img-wrap">
                                    <img
                                        src={image.src}
                                        alt={image.alt}
                                        loading="lazy"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src =
                                                "https://placehold.co/600x400/EAF6FF/0F4C81?text=Spark+Clinic";
                                        }}
                                    />
                                    {image.category && (
                                        <span className="gallery-cat-badge">{image.category}</span>
                                    )}
                                    <span className="gallery-zoom-badge" aria-hidden="true">
                                        <FaExpandAlt size={12} />
                                    </span>
                                </div>
                                <div className="gallery-preview-info">
                                    <h3>{image.location}</h3>
                                    <p>{image.description}</p>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="gallery-preview-cta">
                        <Link to="/gallery" className="btn-outline-pill">
                            Explore Full Gallery <FaArrowRight size={13} />
                        </Link>
                    </div>
                </div>

                <GalleryLightbox image={activeImage} onClose={() => setActiveImage(null)} />
            </section>
        </FadeIn>
    );
}

export default Gallery;
