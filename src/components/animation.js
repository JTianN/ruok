import { useEffect, useRef, useState } from "react";
import "../components/animation.css";

export default function Animation({ trigger ,responseText}) {
    const [currentFrame, setCurrentFrame] = useState(0); // frame 0 = frame001
    const [isAnimating, setIsAnimating] = useState(false);
    const intervalRef = useRef(null);
    const timeoutRef = useRef(null);

    const totalFrames = 5;
    const frameDelay = 100; // 10 fps
    const animationDuration = 60000; // 1 minute

    useEffect(() => {
        if (trigger) {
            // หยุด loop เก่าถ้ามี
            clearInterval(intervalRef.current);
            clearTimeout(timeoutRef.current);

            // setIsAnimating(true);
            setCurrentFrame(0); // เริ่มจาก frame001

            // ⏱ เริ่ม interval loop frame 0–9
            let frame = 0;
            intervalRef.current = setInterval(() => {
                setCurrentFrame(frame);
                frame = (frame + 1) % totalFrames;
            }, frameDelay);

            // ⏳ หยุดหลัง 1 นาที
            timeoutRef.current = setTimeout(() => {
                clearInterval(intervalRef.current);
                setIsAnimating(false);
                setCurrentFrame(0); // กลับไปแสดง frame001
            }, animationDuration);
        }

        return () => {
            // ล้างของเก่าเสมอ
            clearInterval(intervalRef.current);
            clearTimeout(timeoutRef.current);
        };
    }, [trigger]);

    const filename = String(currentFrame + 1).padStart(3, "0"); // 001, 002, ...
    const imageSrc = `/frames/frame${filename}.PNG`; // ต้องใช้ .PNG พิมพ์ใหญ่

    return (
        <div>

                            {/* แสดงกล่องคำพูด ถ้ามีข้อความ */}
        {responseText && (
            <div className="cloud-box-animation">
                {responseText}
            </div>
        )}
{/* 
                    <div style={{ width: "300px", height: "300px" }}>
            <img src={imageSrc} alt={`frame-${filename}`} width="100%" />
        </div> */}

        
        <div  style={{ width: "300px", height: "300px" }}>
                 <img
        key={imageSrc}  // บังคับ React รีโหลดรูปใหม่ทุกครั้ง
        src={imageSrc}
        alt={`frame-${filename}`}
        width="100%"
        height="100%"
      />
        </div>







        </div>

        
    );
}
