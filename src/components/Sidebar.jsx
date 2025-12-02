import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Ripple } from 'primereact/ripple';

const Sidebar = ({ visible }) => {
    const { logout } = useAuth();

    const baseLinkStyle =
        `p-ripple flex align-items-center p-3 text-700 border-round-2xl transition-colors transition-duration-150 
        no-underline mb-1 hover:surface-100 cursor-pointer w-full font-medium text-base
        ${!visible ? 'justify-content-center' : ''}`;

    const getLinkClass = ({ isActive }) => {
        const active = "bg-blue-50 text-blue-700 font-bold";
        return isActive ? `${baseLinkStyle} ${active}` : baseLinkStyle;
    };

    const textClass = visible ? "fadein transition-duration-300 ml-3" : "hidden";
    const labelClass = visible ? "fadein transition-duration-300" : "hidden";

    return (
        <div className="flex flex-column h-full surface-0 w-full px-2">

            {/* Logo */}
            <div
                className={`flex align-items-center justify-content-center py-2 mb-2`}
                style={{ transition: 'all 0.3s ease-in-out' }}
            >
                <img
                    src="/tip_logo.png"
                    alt="Logo"
                    style={{
                        width: visible ? '80px' : '40px',
                        height: visible ? '80px' : '40px',
                        objectFit: 'contain',
                        transition: 'all 0.3s ease-in-out'
                    }}
                />
            </div>

            {/* Menú */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">

                {visible && (
                    <div className="px-3 mb-1 mt-0">
                        <span style={{ color: '#6b7280', fontSize: '0.875rem', fontWeight: 500 }}>Navegación</span>
                    </div>
                )}

                <NavLink to="/home" className={getLinkClass}>
                    <i className="pi pi-home text-lg"></i>
                    <span className={`${textClass} white-space-nowrap`}>Dashboard</span>
                    <Ripple />
                </NavLink>

                <NavLink to="/mapa" className={getLinkClass}>
                    <i className="pi pi-map text-lg"></i>
                    <span className={`${textClass} white-space-nowrap`}>Mapa</span>
                    <Ripple />
                </NavLink>
            </div>

            {/* Acciones del sistema */}
            <div className="mt-auto pb-3 pt-2" style={{ borderTop: '1px solid #e5e7eb' }}>

                <NavLink to="/configuracion" className={getLinkClass}>
                    <i className="pi pi-cog text-lg"></i>
                    <span className={`${textClass} white-space-nowrap`}>Configuración</span>
                    <Ripple />
                </NavLink>

                <button
                    onClick={logout}
                    className={`${baseLinkStyle} border-none bg-transparent text-left w-full mt-1`}
                >
                    <i className="pi pi-sign-out text-lg"></i>
                    <span className={`${textClass} white-space-nowrap`}>Cerrar Sesión</span>
                    <Ripple />
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
