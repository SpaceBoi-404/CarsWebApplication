import { NavLink, useLocation, useNavigate } from "react-router";
import { useCarUiStore } from "../store/useCarUiStore";
import { useAuthStore } from "../store/useAuthStore";

export function MainNavigation() {
    const { pathname } = useLocation()
    const isCarsActive = pathname.startsWith('/cars') && pathname !== '/cars/new'

    const user = useAuthStore((state) => state.user);
    const favoriteCount = useCarUiStore((state) => user ? (state.favoriteCarIdsByUser[user.id] ?? []).length : 0)
    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate('/login');
    }

    return (
        <nav className="app-navbar navbar px-3 py-2 mb-4 ">
            <div className="navbar-nav flex-row flex-wrap gap-2">
                {user && (
                    <>
                        <NavLink to='/' end className={({ isActive }) => "nav-link text-nowrap" + (isActive ? " active" : "")}>
                            Strona główna
                        </NavLink>

                        <NavLink to="/cars" className={() => "nav-link text-nowrap" + (isCarsActive ? " active" : "")} end>
                            Samochody
                        </NavLink>

                        <NavLink to="/cars/new" className={({ isActive }) => "nav-link text-nowrap" + (isActive ? " active" : "")}>
                            Dodaj samochód
                        </NavLink>
                    </>
                )}
                <NavLink to="/about" className={({ isActive }) => "nav-link text-nowrap" + (isActive ? " active" : "")}>
                    O aplikacji
                </NavLink>
            </div>
            <div className="d-flex flex-wrap gap-3 ms-auto align-items-center">
                {user ? (
                <>
                    <span className="small">Ulubione: {favoriteCount}</span>
                    <span className="small">
                        {user.userName} ({user.roles.join(', ')})
                    </span>
                    <button className="btn btn-primary btn-sm" onClick={handleLogout}>Wyloguj</button>
                </>
                ) : (
                <>
                    <NavLink to="/login" className={({ isActive }) => "nav-link py-1" + (isActive ? " active" : "")}>
                        Logowanie
                    </NavLink>
                    <NavLink to="/register" className={({ isActive }) => "nav-link py-1" + (isActive ? " active" : "")}>
                        Rejestracja
                    </NavLink>
                </>
                )}
            </div>
        </nav>
    );
}