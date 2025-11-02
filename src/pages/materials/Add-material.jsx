
//src/pages/materials/dd-material.jsx
import { useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import "../../styles/add-material.css";
import "../../styles/button.css";
import menus from "../Menus";

export default function Addmaterial() {
    const [imagePreview, setImagePreview] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImagePreview(URL.createObjectURL(file)); // แสดงรูปที่เลือกทันที
        }
    };

    return (
        <MainLayout
            userName="สมชาย พัสดุ"
            menus={menus.materialsSystem} // ✅ ใช้เฉพาะเมนูของระบบนี้ 
        >
            <h1 className="Addmaterial-title">📝 เพิ่มวัสดุ</h1>

            <div className="main-content flex-1">
                {/* Form Section */}
                <div className="form-section">
                    {/* ✅ ส่วนอัปโหลดรูปภาพ */}
                    <div className="form-upload">

                        <div className="form-image-preview">
                            {imagePreview ? (
                                <img src={imagePreview} alt="Preview" />
                            ) : (
                                <p className="text-gray-400">ยังไม่มีรูปที่เลือก</p>
                            )}
                        </div>

                        <button
                            type="button"
                            className="form-file-input"
                            onClick={() => document.getElementById("hidden-file-input").click()}
                        >
                            เลือกรูปภาพ
                        </button>

                        <input
                            id="hidden-file-input"
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            style={{ display: "none" }}
                        />
                    </div>


                    {/* ✅ ฟอร์มกรอกข้อมูล */}
                    <div className="form-container">
                        {/* รหัสวัสดุ */}
                        <div className="form-row">
                            <div className="form-column">
                                <label>รหัสวัสดุ</label>
                                <input 
                                type="text" 
                                className="form-input"
                                placeholder="รายละเอียดเพิ่มเติม..." />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-column">
                                <label>ชื่อวัสดุ</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="-กรอกชื่อวัสดุ-" />
                            </div>

                            <div className="form-column">
                                <label>ประเภท</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="-กรอกชื่อวัสดุ-" />
                            </div>
                        </div>


                        {/* รายละเอียด */}
                        <div className="form-column-full">
                            <label className="block mb-1 font-semibold">รายละเอียด</label>
                            <textarea
                                className="form-input form-textarea"
                                rows={4}
                                placeholder="รายละเอียดเพิ่มเติม..."
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-column">
                                <label>วันที่ได้มา</label>
                                <input 
                                type="date" 
                                className="form-input" />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-column">
                                <label>จำนวน/ชิ้น</label>
                                <input 
                                type="number" 
                                className="form-input"
                                placeholder="1,2,3,.." />
                            </div>

                            <div className="form-column">
                                <label>หน่วยนับ</label>
                                <input 
                                type="text" 
                                className="form-input"
                                placeholder="ชิ้น,อัน,กล่อง,..." />
                            </div>
                        </div>

                        <div className="form-button">
                            <button
                                type="button"
                                className="button-save"
                            >
                                ยืนยัน
                            </button>
                            <button
                                type="button"
                                className="button-cancel"
                            >
                                ยกเลิก
                            </button>
                        </div>

                    </div>

                </div>

            </div>
        </MainLayout>
    );
}
