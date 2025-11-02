//Frontend\mat_system/src/pages/common/Home.jsx
import { useNavigate } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import "../../styles/Home.css";
import menus from "../Menus";
import mat from "../../img/mat.png";
import hr from "../../img/hr.png";
import room from "../../img/room.png";


export default function Home() {
    const navigate = useNavigate(); // สร้าง hook สำหรับไปหน้าอื่น

    const goToMaterials = () => {
        navigate("/materials/materials"); // เปลี่ยนหน้าไป Materials.jsx
    };

    return (
        <MainLayout userName="สมชาย พัสดุ" menus={menus.homeSystem}>
            <div className="home-container">
                <h1 className="home-title">🏢 ระบบบริหารงาน กองบริหารการบินเกษตร</h1>
                <div className="grid-container">
                    <div className="grid-item" onClick={goToMaterials} style={{ cursor: "pointer" }}>
                        <img src={mat} alt="mat" className="img-system" />
                    </div>
                    <div className="grid-item"><img src={hr} alt="hr" className="img-system" /></div>
                    <div className="grid-item"><img src={room} alt="room" className="img-system" /></div>
                    <div className="grid-item">04</div>
                    <div className="grid-item">05</div>
                    <div className="grid-item">06</div>
                    <div className="grid-item">07</div>
                </div>
                <p className="home-text">ยินดีต้อนรับเข้าสู่ระบบเบิกจ่ายวัสดุ</p>
            </div>
        </MainLayout>
    );
}
