import "./GalleryGrid.css";
import { useState, useEffect } from "react";
import staticGallery from "../../../data/gallery";

function GalleryGrid() {
    const [gallery, setGallery] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState("All");

    useEffect(() => {
        fetch("http://localhost:5000/api/gallery")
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
                <span className="section-tag">OUR GALLERY</span>
                <h1>Explore Our Clinic</h1>
                <p>
                    Take a look at our modern clinic, advanced equipment,
                    consultation rooms, and treatment areas.
                </p>
            </div>

            <div className="gallery-filter">
                {["All", "Clinic", "Treatments", "Equipment"].map((category) => (
                    <button
                        key={category}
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
                        <div key={image._id || image.id} className="gallery-item">
                            <img
                                src={image.src}
                                alt={image.alt}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/600x400?text=Clinic+Facility";
                                }}
                            />
                            <div className="gallery-overlay">
                                <h3>{image.location}</h3>
                                <p>{image.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default GalleryGrid;