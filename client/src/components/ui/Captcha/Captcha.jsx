import { useState, useEffect } from "react";
import "./Captcha.css";
import { FaSync } from "react-icons/fa";

function generateQuestion() {
    const ops = ["+", "-"];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b;
    if (op === "+") {
        a = Math.floor(Math.random() * 10) + 1;
        b = Math.floor(Math.random() * 10) + 1;
    } else {
        a = Math.floor(Math.random() * 10) + 5;
        b = Math.floor(Math.random() * a) + 1;
    }
    return { a, b, op, answer: op === "+" ? a + b : a - b };
}

function Captcha({ onValidate }) {
    const [question, setQuestion] = useState(generateQuestion());
    const [userAnswer, setUserAnswer] = useState("");
    const [status, setStatus] = useState("idle"); // idle | correct | wrong

    const refresh = () => {
        setQuestion(generateQuestion());
        setUserAnswer("");
        setStatus("idle");
        onValidate(false);
    };

    useEffect(() => {
        if (userAnswer === "") {
            setStatus("idle");
            onValidate(false);
            return;
        }
        const correct = parseInt(userAnswer, 10) === question.answer;
        setStatus(correct ? "correct" : "wrong");
        onValidate(correct);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userAnswer, question.answer]);

    return (
        <div className={`captcha-box ${status}`}>
            <div className="captcha-label">
                <span>🔒 Verify: What is</span>
                <strong className="captcha-question">
                    {question.a} {question.op} {question.b} = ?
                </strong>
            </div>
            <div className="captcha-input-row">
                <input
                    type="number"
                    placeholder="Your answer"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    className={`captcha-input ${status === "wrong" ? "input-wrong" : status === "correct" ? "input-correct" : ""}`}
                />
                <button
                    type="button"
                    className="captcha-refresh"
                    onClick={refresh}
                    title="Get a new question"
                >
                    <FaSync />
                </button>
            </div>
            {status === "wrong" && (
                <p className="captcha-hint">❌ Incorrect answer. Please try again.</p>
            )}
            {status === "correct" && (
                <p className="captcha-hint captcha-success">✅ CAPTCHA verified!</p>
            )}
        </div>
    );
}

export default Captcha;
