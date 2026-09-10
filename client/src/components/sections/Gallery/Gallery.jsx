import "./Gallery.css";
import FadeIn from "../../ui/FadeIn/FadeIn";
import { useState, useEffect } from "react";
import staticGallery from "../../../data/gallery";

function Gallery() {
    const [gallery, setGallery] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/gallery")
            .then((r) => r.json())
            .then((data) => {
                if (data.success && data.gallery.length > 0) {
                    // Show only the first 6 on the home page
                    setGallery(data.gallery.slice(0, 6));
                } else {
                    setGallery(staticGallery.slice(0, 6));
                }
            })
            .catch(() => setGallery(staticGallery.slice(0, 6)));
    }, []);

    return (
        <FadeIn>
            <section id="gallery" className="gallery">
                <h2>Our Clinic Gallery</h2>
                <p className="gallery-description">
                    Explore our modern clinic, advanced equipment and comfortable treatment rooms.
                </p>

                <div className="gallery-container">
                    {gallery.map((image) => (
                        <div key={image._id || image.id} className="gallery-card">
                            <img
                                src={image.src}
                                alt={image.alt}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/600x400?text=Clinic";
                                }}
                            />
                            <div className="gallery-info">
                                <h3>{image.location}</h3>
                                <p>{image.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </FadeIn>
    );
}

export default Gallery;