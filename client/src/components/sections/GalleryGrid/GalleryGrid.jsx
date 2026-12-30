import "./GalleryGrid.css";
import { useState, useEffect } from "react";
import staticGallery from "../../../data/gallery";
import GalleryLightbox from "../../ui/GalleryLightbox/GalleryLightbox";

function GalleryGrid() {
    const [gallery, setGallery] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState("All");
    const [activeImage, setActiveImage] = useState(null);

    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_URL}/api/gallery`)
            .then((r) => r.json())
            .then((data) => {
                if (data.success && data.gallery.length > 0) {
                    setGallery(data.gallery);
                } else {
                    setGallery(staticGallery);
                }
            })
            .catch(() => setGallery(staticGallery))
            .finally(() => setLoading(false));
    }, []);

    const filteredGallery = gallery.filter((item) => {
        if (activeFilter === "All") return true;
        return item.category?.toLowerCase() === activeFilter.toLowerCase();
    });

    return (
        <section className="gallery-page">
            <div className="gallery-header">
                <span className="eyebrow-pill">OUR GALLERY</span>
                <h1>
                    Explore Our <span className="serif-accent">Clinic</span>
                </h1>
                <p>
                    Take a look at our modern clinic, advanced laser equipment, consultation
                    rooms, and hygienic treatment suites. Click any image to view larger.
                </p>
            </div>

            <div className="gallery-filter">
                {["All", "Clinic", "Treatments", "Equipment"].map((category) => (
                    <button
                        key={category}
                        type="button"
                        className={activeFilter === category ? "active" : ""}
                        onClick={() => setActiveFilter(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {loading ? (
                <div style={{ textAlign: "center", padding: "60px", color: "#64748B" }}>
                    Loading gallery...
                </div>
            ) : (
                <div className="gallery-grid">
                    {filteredGallery.map((image) => (
                        <button
                            key={image._id || image.id}
                            type="button"
                            className="gallery-item"
                            onClick={() => setActiveImage(image)}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src =
                                        "https://placehold.co/600x400/EAF6FF/0F4C81?text=Clinic+Facility";
                                }}
                            />
                            <div className="gallery-overlay">
                                <h3>{image.location}</h3>
                                <p>{image.description}</p>
                            </div>
                        </button>
                    ))}
                </div>
            )}

            <GalleryLightbox image={activeImage} onClose={() => setActiveImage(null)} />
        </section>
    );
}

export default GalleryGrid;
