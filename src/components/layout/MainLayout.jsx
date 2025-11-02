// src/components/layout/MainLayout.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/layout.css";
import "../../styles/sidebar.css";
import "../../styles/img.css";
import logo from "../../img/logo.png";

export default function MainLayout({ children, systemName, userName, menus, searchComponent }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="root-container">
            {/* Header */}
            <header className="header">
                <div className="header-left">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="menu-button"
                    >
                        ☰
                    </button>
                    <img src={logo} alt="logo" className="logo" />

                    <div className="system-title">
                        <span>ระบบบริหารงาน กองบริหารการบินเกษตร</span>
                        <span>กรมฝนหลวงและการบินเกษตร</span>
                    </div>
                </div>
                <div className="username">👤 {userName || "ผู้ใช้งาน"}</div>
            </header>

            {/* Sidebar + Main */}
            <div className="content-container">
                {/* Sidebar */}
                <aside className={`sidebar ${isSidebarOpen ? "" : "sidebar-closed"}`}>
                    {isSidebarOpen && (
                        <div>
                            <div className="sidebar-header">เมนู</div>
                            <nav className="sidebar-nav">
                                {menus?.length ? (
                                    menus.map((menu, i) => (
                                        <Link key={i} to={menu.link} className="sidebar-link">
                                            {menu.icon} {menu.name}
                                        </Link>
                                    ))
                                ) : (
                                    <p className="no-menu">ไม่มีเมนู</p>
                                )}
                            </nav>
                        </div>
                    )}
                </aside>

                {/* Main Content Column */}
                <div className="main-column">
                    {/* Search Component */}
                    {searchComponent && (
                        <div className="search-wrapper">
                            {searchComponent}
                        </div>
                    )}

                    {/* Page Content */}
                    <div className="main-content">
                        {children}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="footer">
                © {new Date().getFullYear()} กองบริหารการบินเกษตร | พัฒนาโดย กานต์ธิดา เทียนสุวรรณ
            </footer>
        </div>
    );
}
