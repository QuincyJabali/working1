import { Link, useNavigate } from "react-router-dom";
import {
    FaUserCircle,
    FaSignOutAlt,
    FaPlus,
    FaList,
    FaUserCog,
    FaShoppingCart // 1. Added Cart Icon
} from "react-icons/fa";

const Navbar = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    // Mock cart count - in a real app, you'd get this from context or Redux
    const cartCount = 0;

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/signin");
        window.location.reload();
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3">
            <div className="container">
                <Link className="navbar-brand fw-bold fs-4" to="/">
                    <span className="text-primary">Nabor</span>ly
                </Link>

                <button
                    className="navbar-toggler border-0"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarCollapse"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarCollapse">
                    <div className="navbar-nav me-auto">
                        <Link className="nav-link px-3" to="/">Home</Link>
                    </div>

                    <div className="navbar-nav ms-auto align-items-center gap-2">
                        {/* 2. Shopping Cart Icon with Badge */}
                        <Link
                            to="/cart"
                            className="nav-link position-relative px-3 d-flex align-items-center"
                            style={{ color: 'rgba(255,255,255,0.8)' }}
                        >
                            <FaShoppingCart size={22} />
                            {cartCount > 0 && (
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="nav-item dropdown">
                                <a
                                    className="nav-link dropdown-toggle d-flex align-items-center gap-2 text-white bg-secondary bg-opacity-25 rounded-pill px-3"
                                    href="#"
                                    id="userDropdown"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <FaUserCircle size={20} className="text-info" />
                                    <span>{user.username}</span>
                                </a>

                                <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 mt-2" aria-labelledby="userDropdown">
                                    <li className="px-3 py-2 border-bottom">
                                        <small className="text-muted d-block">Signed in as</small>
                                        <span className="fw-bold">{user.email || user.username}</span>
                                    </li>

                                    <li>
                                        <Link className="dropdown-item py-2 d-flex align-items-center gap-2" to="/myitems">
                                            <FaList className="text-muted" /> My Items
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item py-2 d-flex align-items-center gap-2" to="/additem">
                                            <FaPlus className="text-muted" /> Add New Item
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item py-2 d-flex align-items-center gap-2" to="/profile">
                                            <FaUserCog className="text-muted" /> Account Settings
                                        </Link>
                                    </li>

                                    <li><hr className="dropdown-divider" /></li>

                                    <li>
                                        <button
                                            className="dropdown-item py-2 d-flex align-items-center gap-2 text-danger"
                                            onClick={logout}
                                        >
                                            <FaSignOutAlt /> Log Out
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        ) : (
                            <div className="d-flex align-items-center gap-3">
                                <Link className="nav-link" to="/signin">Sign In</Link>
                                <Link className="btn btn-primary rounded-pill px-4 shadow-sm" to="/signup">
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;