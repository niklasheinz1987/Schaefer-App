import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Home, List, PlusCircle, HeartPulse, GitBranch, Printer, Baby, Menu, X } from 'lucide-react';

const Layout = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const handlePrint = () => {
        setMenuOpen(false);
        window.print();
    };

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="app-container">
            <header className="mobile-header no-print">
                <div className="sidebar-logo-brand" style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--primary)' }}>
                    <HeartPulse size={24} />
                    <span>Schäfer App</span>
                </div>
                <button
                    type="button"
                    className="mobile-menu-btn"
                    onClick={() => setMenuOpen(prev => !prev)}
                    aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </header>

            {menuOpen && <div className="sidebar-overlay no-print" onClick={closeMenu} />}

            <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
                <div className="sidebar-logo">
                    <div className="sidebar-logo-brand">
                        <HeartPulse size={28} />
                        <span>Schäfer App</span>
                    </div>
                    <button
                        type="button"
                        className="sidebar-close-btn"
                        onClick={closeMenu}
                        aria-label="Menü schließen"
                    >
                        <X size={22} />
                    </button>
                </div>

                <nav className="nav-links">
                    <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} end onClick={closeMenu}>
                        <Home size={20} />
                        Übersicht
                    </NavLink>
                    <NavLink to="/bestand" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
                        <List size={20} />
                        Tierbestand
                    </NavLink>
                    <NavLink to="/neu" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
                        <PlusCircle size={20} />
                        Tier erfassen (Zukauf)
                    </NavLink>
                    <NavLink to="/geburt" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
                        <Baby size={20} />
                        Geburt erfassen
                    </NavLink>
                    <NavLink to="/gesundheit" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
                        <HeartPulse size={20} />
                        Gesundheitbuch
                    </NavLink>
                    <NavLink to="/abstammung" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
                        <GitBranch size={20} />
                        Abstammung
                    </NavLink>
                </nav>

                <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                    <button className="btn btn-secondary" style={{ width: '100%' }} onClick={handlePrint}>
                        <Printer size={18} />
                        Drucken
                    </button>
                </div>
            </aside>

            <main className="content">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
