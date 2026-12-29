import "./Button.css";

function Button({ text, variant = "primary", onClick, type = "button", icon }) {
    return (
        <button
            type={type}
            className={`btn btn-${variant}`}
            onClick={onClick}
        >
            {icon && <span className="btn-icon">{icon}</span>}
            <span>{text}</span>
        </button>
    );
}

export default Button;
