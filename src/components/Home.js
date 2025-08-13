import "../components/home.css";
import Animation from "./animation";
import Header from "./header";
import Input from "./input";
import { useState, useEffect } from "react";

const API_TOKEN = "ut_jLEFackx9bnREneAN84Ngp1qZ5EAuKuRSeZK1IAe"; // 👈 เปลี่ยนเป็น Token จริงของคุณ

export default function Home() {
    const [animateTrigger, setAnimateTrigger] = useState(false);
    const [responseText, setResponseText] = useState("");
    const [visitorCount, setVisitorCount] = useState(0);

    const handleTriggerAnimation = ({ text, type, result }) => {
        setAnimateTrigger(prev => !prev);
        setResponseText(result);
    };

    useEffect(() => {
        // 👇 trigger update count (+1)
        fetch("https://api.counterapi.dev/v2/ruok/ruok/up", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${API_TOKEN}`,
            },
        })
        .then(res => res.json())
        .then(data => {
            if (data && data.data && typeof data.data.up_count === 'number') {
                setVisitorCount(data.data.up_count);
            }
        })
        .catch(err => {
            console.error("Error updating count:", err);
        });
    }, []);

    return (
        <div>
            <div className="Body">
                {/* 👀 visitor counter */}
                <div className="visitor-counter">
                    👀 ผู้เข้าชม: {visitorCount.toLocaleString()} คน
                </div>

                <div><Header /></div>
                <div><Animation trigger={animateTrigger} responseText={responseText} /></div>
                <div><Input onButtonClick={handleTriggerAnimation} /></div>
            </div>
        </div>
    );
}
