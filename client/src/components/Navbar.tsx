import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { logout } from "../redux/slices/authSlice";
import { Search, Film, User, Plus, LogOut } from "lucide-react";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { token } = useSelector((state: RootState) => state.auth);

    const isActive = (path: string) => location.pathname === path;

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <nav className="sticky top-0 z-50 bg-gray-800 backdrop-blur-sm border-b border-card-border text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <Film className="h-8 w-8 text-primary group-hover:text-primary-hover transition-colors" />
                        <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-whites">
                            CineReview
                        </span>
                    </Link>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:text-primary focus:outline-none"
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {isOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/"
                            className={`text-sm font-medium transition-colors hover:text-primary ${
                                isActive("/")
                                    ? "text-primary"
                                    : "text-muted-foreground"
                            }`}
                        >
                            Home
                        </Link>
                        <Link
                            to="/movies"
                            className={`text-sm font-medium transition-colors hover:text-primary ${
                                isActive("/movies")
                                    ? "text-primary"
                                    : "text-muted-foreground"
                            }`}
                        >
                            Movies
                        </Link>
                        {token && (
                            <Link
                                to="/add-movie"
                                className={`text-sm font-medium transition-colors hover:text-primary ${
                                    isActive("/add-movie")
                                        ? "text-primary"
                                        : "text-muted-foreground"
                                }`}
                            >
                                Add Movie
                            </Link>
                        )}
                    </div>

                    {/* Search Bar - Desktop */}
                    <div className="hidden sm:flex items-center max-w-sm flex-1 mx-8">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <input
                                placeholder="Search movies..."
                                className="pl-10 bg-muted/20 border-card-border focus:border-primary"
                            />
                        </div>
                    </div>

                    {/* Right Side Actions */}
                    <div className="hidden md:flex items-center space-x-4">
                        {token ? (
                            <>
                                <Link to="/profile" className="flex items-center">
                                    <button
                                        className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                                            isActive("/profile")
                                                ? "text-white bg-gray-100/10 hover:bg-gray-100/20"
                                                : "text-muted-foreground hover:bg-gray-100/10"
                                        }`}
                                    >
                                        <User className="h-5 w-5" />
                                        <span className="text-sm font-medium">Profile</span>
                                    </button>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center space-x-2 px-3 py-2 rounded-md text-muted-foreground hover:bg-gray-100/10 hover:text-destructive transition-colors"
                                >
                                    <LogOut className="h-5 w-5" />
                                    <span className="text-sm font-medium">Logout</span>
                                </button>
                            </>
                        ) : (
                            <Link to="/login" className="flex items-center">
                                <button className="flex items-center space-x-2 px-3 py-2 rounded-md text-muted-foreground hover:bg-gray-100/10 transition-colors">
                                    <User className="h-5 w-5" />
                                    <span className="text-sm font-medium">Login</span>
                                </button>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Mobile menu */}
                {isOpen && (
                    <div className="md:hidden py-4 space-y-2">
                        <div className="relative mb-4">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <input
                                placeholder="Search movies..."
                                className="pl-10 bg-muted/20 border-card-border focus:border-primary w-full"
                            />
                        </div>
                        <Link
                            to="/"
                            className={`block px-4 py-2 text-sm font-medium rounded-md ${
                                isActive("/")
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-muted/50"
                            }`}
                            onClick={() => setIsOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            to="/movies"
                            className={`block px-4 py-2 text-sm font-semibold rounded-md ${
                                isActive("/movies")
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-muted/50"
                            }`}
                            onClick={() => setIsOpen(false)}
                        >
                            Movies
                        </Link>
                        {token && (
                            <Link
                                to="/add-movie"
                                className={`block px-4 py-2 text-sm font-semibold rounded-md ${
                                    isActive("/add-movie")
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-muted/50"
                                }`}
                                onClick={() => setIsOpen(false)}
                            >
                                Add Movie
                            </Link>
                        )}
                        <Link
                            to="/profile"
                            className={`block px-4 py-2 text-sm font-semibold rounded-md ${
                                isActive("/profile")
                                    ? "bg-gray-700 text-primary"
                                    : "text-muted-foreground hover:bg-muted/50"
                            }`}
                            onClick={() => setIsOpen(false)}
                        >
                            Profile
                        </Link>
                        {token ? (
                            <button
                                onClick={() => {
                                    handleLogout();
                                    setIsOpen(false);
                                }}
                                className="w-full text-left px-4 py-2 text-lg font-semibold text-destructive hover:bg-destructive/10 rounded-md"
                            >
                                Logout
                            </button>
                        ) : (
                            <Link
                                to="/login"
                                className="block px-4 py-2 text-lg font-semibold text-primary hover:bg-primary/10 rounded-md"
                                onClick={() => setIsOpen(false)}
                            >
                                Login
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
