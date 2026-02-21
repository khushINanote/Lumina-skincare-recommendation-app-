import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, User, LogIn, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';

const Navbar = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Sync user state with localStorage
        const checkUser = () => {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            } else {
                setUser(null);
            }
        };

        checkUser();
        // Listen for storage changes (for tab sync or login/logout)
        window.addEventListener('storage', checkUser);

        // Also check on a small interval for single-page navigations 
        // that don't trigger storage events but modify localStorage
        const interval = setInterval(checkUser, 1000);

        return () => {
            window.removeEventListener('storage', checkUser);
            clearInterval(interval);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('questionnaire');
        localStorage.removeItem('latestAnalysis');
        setUser(null);
        navigate('/');
    };

    return (
        <nav className="sticky top-0 z-50 glass-card mx-4 mt-4 px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
                <Sparkles className="text-primary-600" size={28} />
                <span className="text-2xl font-bold gradient-text">Lumina</span>
            </Link>

            <div className="flex items-center gap-6">
                <Link to="/questionnaire" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
                    Generate Routine
                </Link>

                <div className="h-6 w-px bg-gray-200"></div>

                {user ? (
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-gray-700 font-medium">
                            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                                <User size={18} />
                            </div>
                            <span>{user.name}</span>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-gray-500 hover:text-red-500 font-medium transition-colors"
                        >
                            <LogOut size={20} />
                            Logout
                        </button>
                    </div>
                ) : (
                    <>
                        <Link to="/login" className="flex items-center gap-2 text-gray-600 hover:text-primary-600 font-medium transition-colors">
                            <LogIn size={20} />
                            Login
                        </Link>
                        <Link to="/signup" className="bg-primary-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-primary-700 transition-all shadow-md">
                            Sign Up
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
