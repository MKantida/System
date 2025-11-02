// System/src/pages/materials/Dashboard.jsx
import MainLayout from "../../components/layout/MainLayout";
import "../../styles/dashboard.css";
import menus from "../Menus";

export default function Dashboard() {

    return (
        <MainLayout

            userName="สมชาย พัสดุ"
            menus={menus.materialsSystem} // ✅ ใช้เฉพาะเมนูของระบบนี้
        >
            <div className="bg-white p-6 rounded-xl shadow">
                <h1 className="text-xl font-bold text-blue-700 mb-3">📊 แดชบอร์ด</h1>
                <p className="text-gray-600">
                    สรุปข้อมูลเบื้องต้นของระบบวัสดุ เช่น วัสดุคงเหลือ, จำนวนคำขอรออนุมัติ
                </p>
            </div>

        </MainLayout>
    );
}
