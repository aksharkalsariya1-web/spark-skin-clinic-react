import { useEffect, useRef } from "react";
import { FaTimes, FaMapMarkerAlt } from "react-icons/fa";
import "./GalleryLightbox.css";

function GalleryLightbox({ image, onClose }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (image && !dialog.open) {
            dialog.showModal();
        } else if (!image && dialog.open) {
            dialog.close();
        }
    }, [image]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        let pressedOutside = false;
        const isOutside = (e) => {
            const rect = dialog.getBoundingClientRect();
            return (
                e.clientX < rect.left ||
                e.clientX > rect.right ||
                e.clientY < rect.top ||
                e.clientY > rect.bottom
            );
        };

        const handlePointerDown = (e) => {
            pressedOutside = isOutside(e);
        };
        const handlePointerUp = (e) => {
            if (pressedOutside && isOutside(e)) onClose();
            pressedOutside = false;
        };
        const handleCancel = (e) => {
            e.preventDefault();
            onClose();
        };

        dialog.addEventListener("pointerdown", handlePointerDown);
        dialog.addEventListener("pointerup", handlePointerUp);
        dialog.addEventListener("cancel", handleCancel);
        return () => {
            dialog.removeEventListener("pointerdown", handlePointerDown);
            dialog.removeEventListener("pointerup", handlePointerUp);
            dialog.removeEventListener("cancel", handleCancel);
        };
    }, [onClose]);

    return (
        <dialog
            ref={dialogRef}
            className="gallery-lightbox"
            aria-labelledby="lightbox-title"
            closedby="any"
        >
            {image && (
                <div className="lightbox-frame">
                    <button
                        type="button"
                        className="lightbox-close"
                        aria-label="Close photo preview"
                        onClick={onClose}
                    >
                        <FaTimes />
                    </button>
                    <img
                        src={image.src}
                        alt={image.alt}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src =
                                "https://placehold.co/900x600/EAF6FF/0F4C81?text=Spark+Clinic";
                        }}
                    />
                    <div className="lightbox-caption">
                        <div className="lightbox-caption-top">
                            <h1 id="lightbox-title">{image.location}</h1>
                            {image.category && (
                                <span className="lightbox-badge">{image.category}</span>
                            )}
                        </div>
                        <p>
                            <FaMapMarkerAlt style={{ marginRight: "6px" }} />
                            {image.description}
                        </p>
                    </div>
                </div>
            )}
        </dialog>
    );
}

export default GalleryLightbox;
