import "./ScrollButton.css";
import { FaArrowUp } from "react-icons/fa";
import { useEffect, useState } from "react";

function ScrollButton() {

    const [visible, setVisible] = useState(false);

    useEffect(() => {

        const toggle = () => {

            setVisible(window.scrollY > 300);

        };

        window.addEventListener("scroll", toggle);

        return () => window.removeEventListener("scroll", toggle);

    }, []);

    const scrollTop = () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    };

    return (

        visible && (

            <button

                className="scroll-btn"

                onClick={scrollTop}

            >

                <FaArrowUp />

            </button>

        )

    );

}

export default ScrollButton;