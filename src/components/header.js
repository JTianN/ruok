import "../components/header.css";
import '../App.css';



export default function Header() {
    return(
        <div>
            <div className="Header_bar">
                <div className="text_header">RUOK</div>
                <div className="ibm-plex-sans-thai-looped-medium">ยินดีให้คำปรึกษา เย้ !!</div>
                <div className="textGuide">โปรด ระวังถ้อยคำรุนแรงที่เกิดขึ้น</div>
            </div>
        </div>
    );
}