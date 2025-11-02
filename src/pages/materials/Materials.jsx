// src/pages/materials/Materials.jsx
import MainLayout from "../../components/layout/MainLayout";
import "../../styles/materials.css";
import "../../styles/table.css";
import "../../styles/button.css";
import "../../styles/img.css";
import menus from "../Menus";
import pen from "../../img/pen.jpg";
import book from "../../img/book.jpg";
import pmm from "../../img/pmm.jpg";
import hp from "../../img/hp.jpg";
import duo from "../../img/duo.jpg";
import ar from "../../img/ar.jpg";

export default function MaterialsPage() {
    const materials = [
        { no: "1", img: <img src={pen} alt="pen" className="img-mat" />, code: "M001", name: "ปากกา", qty: 100 },
        { no: "2", img: <img src={book} alt="book" className="img-mat" />, code: "M002", name: "สมุดบันทึก", qty: 50 },
        { no: "3", img: <img src={pmm} alt="pmm" className="img-mat" />, code: "M003", name: "แฟ้มเอกสาร", qty: 30 },
        { no: "4", img: <img src={hp} alt="hp" className="img-mat" />, code: "M004", name: "ดินสอ", qty: 200 },
        { no: "5", img: <img src={duo} alt="duo" className="img-mat" />, code: "M005", name: "ยางลบ", qty: 150 },
        { no: "6", img: <img src={ar} alt="ar" className="img-mat" />, code: "M006", name: "สีไม้", qty: 80 },
    ];

    return (
        <MainLayout
            userName="สมชาย พัสดุ"
            systemName="ระบบเบิกจ่ายวัสดุ"
            menus={menus.materialsSystem} // ✅ ใช้เฉพาะเมนูของระบบนี้
        >
            <div className="main-content flex-1">


                <div className="search-filter">
                    {/* ✅ ฟอร์มกรอกข้อมูล */}
                    <div className="search-container">

                        <div className="search-row">
                            <div className="search-column">
                                <label>รหัสวัสดุ</label>
                                <input
                                    type="text"
                                    className="search-input"
                                    placeholder="-กรอกชื่อวัสดุหรือรหัสวัสดุ-" />
                            </div>

                            <div className="search-column">
                                <label>ประเภทวัสดุ</label>
                                <input
                                    type="text"
                                    className="search-input"
                                    placeholder="-กรอกประเภทวัสดุ-" />
                            </div>
                        </div>

                        <div className="search-row">
                            <div className="search-column">
                                <label>ชื่อวัสดุ</label>
                                <input
                                    type="text"
                                    className="search-input"
                                    placeholder="เช่น ชิ้น, กล่อง, อัน" />
                            </div>

                            <div className="search-column">
                                <label>รายละเอียดวัสดุ</label>
                                <input
                                    type="number"
                                    className="search-input"
                                    placeholder="0" />
                            </div>
                        </div>

                        <div className="search-button-group">
                            <button
                                type="button"
                                className="button-search"
                            >
                                ค้นหา
                            </button>
                            <button
                                type="button"
                                className="button-reset"
                            >
                                ล้างค่า
                            </button>
                        </div>

                    </div>

                </div>


                <div className="button-container">
                    <button
                        type="button"
                        className="button-add"
                    >
                        เพิ่มวัสดุ
                    </button>
                </div>


                {/* Table */}
                <div className="table-container">
    
                    <table className="table table-xs table-pin-rows table-pin-cols w-full">
                        <thead className="table-thead">
                            <tr>
                                <th>ลำดับ</th>
                                <th>รูปภาพ</th>
                                <th>รหัส</th>
                                <th>ชื่อวัสดุ</th>
                                <th>รายละเอียดวัสดุ</th>
                                <th>คงเหลือ</th>
                                <th>จัดการ</th>
                            </tr>
                        </thead>
                        <tbody>
                            {materials.map((m, i) => (
                                <tr key={i}>
                                    <th>{m.no}</th>
                                    <td>{m.img}</td>
                                    <th>{m.code}</th>
                                    <td>{m.name}</td>
                                    <td>{m.name}</td>
                                    <td>{m.qty}</td>
                                    <td className="action-buttons">
                                        <button className="btn-view">ดู</button>
                                        <button className="btn-edit">แก้ไข</button>
                                        <button className="btn-delete">ลบ</button>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </MainLayout>
    );
}
