import "../components/input.css";
import '../App.css';
import { useState, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

export default function Input({ onButtonClick }) {
    const [selectedType, setSelectedType] = useState(null);
    const [inputText, setInputText] = useState("");
    const [responseText, setResponseText] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showResponse, setShowResponse] = useState(false);
    const [progress, setProgress] = useState(100); // สำหรับ Progress Bar

    const cardOptions = [
        { id: 1, label: "ยีราฟ", icon: "🦒" },
        { id: 2, label: "หมีควาย" ,icon: "🐻"},
        { id: 4, label: "โจร500" ,icon: "👳"},
        { id: 5, label: "เอเลี่ยน", icon: "👽" },
        { id: 6, label: "คุณประจบ" , icon: "🧔"},
        { id: 7, label: "คุณครู ใจดี" , icon: "👩‍🏫"},
        { id: 8, label: "Ben10" , icon: "🧒"},
        { id: 9, label: "SnowMan" , icon: "⛄️"},
        { id: 10, label: "รากมะม่วง" , icon: "🌱"},
    ];

    const handleSelect = (id) => {
        setSelectedType(id);
    };

    const handleGenerate = async () => {
        const a = inputText.trim();
        const selectedOption = cardOptions.find(option => option.id === selectedType);
        const b = selectedOption ? selectedOption.label : null;

        if (!a || !b) {
            alert("กรุณาใส่ข้อความ และเลือกที่ปรึกษาด้วยนะ");
            return;
        }

        setIsLoading(true);
        setShowResponse(false);
        setProgress(100); // reset progress ก่อน

        // เริ่มปากขยับก่อน (เช่น 1 วินาที)
        setTimeout(async () => {
            try {
                const genAI = new GoogleGenerativeAI("AIzaSyDT3nRi6Wh6a5UvoPdGEQgeho1qY7rB-Dk");
                const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

                const result = await model.generateContent(
                    `ช่วยด่าเป็นภาษาไทย โดยดึงเนื้อหาจาก "${a}" มาเป็น main topic และแนวทางการพูดแบบ "${b}" ขอสัก 1 บรรทัด `
                    // `"${a}" ให้ AI ชื่อ "${b}" เพื่อใช้ในการตอบ เเละ คำตอบสั้นๆประมาณ 1 บรรทัด `
                );

                const response = await result.response;
                const text = response.text();
                setResponseText(text);
                setShowResponse(true);

                if (onButtonClick) {
                    onButtonClick({
                        text: inputText,
                        type: selectedOption.label,
                        result: text,
                    });
                }
            } catch (error) {
                console.error("Error calling Gemini API:", error);
                setResponseText("เกิดข้อผิดพลาดในการติดต่อกับ Gemini API");
                setShowResponse(true);
            } finally {
                setIsLoading(false);
            }
        }, 1000);
    };

    // 🔄 ควบคุม Progress Bar นับถอยหลัง 10 วินาที
    useEffect(() => {
        if (!isLoading) return;

        let start = Date.now();
        const interval = setInterval(() => {
            const elapsed = Date.now() - start;
            const percent = Math.max(100 - (elapsed / 10000) * 100, 0);
            setProgress(percent);

            if (percent <= 0) {
                clearInterval(interval);
            }
        }, 100);

        return () => clearInterval(interval);
    }, [isLoading]);

    return (
        <div className="main_input">
            <div className="input_1">
                <div className="ibm-plex-sans-thai-looped-medium">รู้สึกอะไร พูดออกมาสิ !!</div>
                <input
                    className="InputText"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                />
            </div>

            <div className="input_2">
                <div className="ibm-plex-sans-thai-looped-medium">เลือกคนที่จะปรึกษา</div>

                <div className="card-row">
                    {cardOptions.map((option) => (
                        <div
                            key={option.id}
                            className={`card-option ${selectedType === option.id ? "selected" : ""}`}
                            onClick={() => handleSelect(option.id)}
                        >
                          
                            <div className="icon">{option.icon}</div>
                            <div className="label">{option.label}</div>
                        </div>
                    ))}
                </div>

                <div className="btnheart" onClick={handleGenerate}>ไป!!!</div>
            </div>

            {/* 🔄 Loading Spinner + Progress Bar */}
            {isLoading && (
                <div className="loading-overlay">
                    <div className="spinner" />
                    <div className="mirror-text"> โปรดรอสักครู่น่ะครับ</div>

                    <div className="progress-container">
                        <div className="progress-bar" style={{ width: `${progress}%` }} />
                       
                    </div>
                </div>
            )}
        </div>
    );
}
