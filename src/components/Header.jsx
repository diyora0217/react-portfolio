import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import {
    Home,
    FolderKanban,
    Mail,
    Menu,
    X,
    Code2
} from "lucide-react";

import LanguageSelect from "./LanguageSelect";

function Header() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const { t } = useTranslation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            scrolled 
                ? "bg-gradient-to-r from-purple-900/95 via-indigo-900/95 to-blue-900/95 backdrop-blur-xl shadow-2xl" 
                : "bg-gradient-to-r from-purple-900/80 via-indigo-900/80 to-blue-900/80 backdrop-blur-md"
        } border-b border-white/10`}>

            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-16 py-4 md:py-5">

                {/* Logo with icon */}
                <Link to="/" className="group">
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Code2 className="w-8 h-8 text-purple-400 group-hover:rotate-12 transition-transform duration-300" />
                            <div className="absolute inset-0 bg-purple-400 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                        </div>
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                            {t("header.logo")}
                        </h2>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-6">

                    <Link
                        to="/"
                        className="relative group flex items-center gap-2 text-base font-medium text-gray-200 hover:text-white transition duration-300"
                    >
                        <Home size={18} className="group-hover:scale-110 transition-transform" />
                        <span>{t("header.home")}</span>
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
                    </Link>

                    <Link
                        to="/projects"
                        className="relative group flex items-center gap-2 text-base font-medium text-gray-200 hover:text-white transition duration-300"
                    >
                        <FolderKanban size={18} className="group-hover:scale-110 transition-transform" />
                        <span>{t("header.projects")}</span>
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
                    </Link>

                    <Link
                        to="/contact"
                        className="relative group flex items-center gap-2 text-base font-medium text-gray-200 hover:text-white transition duration-300"
                    >
                        <Mail size={18} className="group-hover:scale-110 transition-transform" />
                        <span>{t("header.contact")}</span>
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
                    </Link>

                    <div className="ml-2">
                        <LanguageSelect />
                    </div>


                </nav>

                {/* Mobile Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                >
                    {menuOpen
                        ? <X size={24} className="text-white" />
                        : <Menu size={24} className="text-white" />
                    }
                </button>

            </div>

            {/* Mobile Menu with animation */}
            <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
                menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}>
                <nav className="flex flex-col gap-3 px-6 py-6 bg-gradient-to-br from-purple-900/95 via-indigo-900/95 to-blue-900/95 backdrop-blur-xl border-t border-white/10">
                    
                    <Link
                        to="/"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-base font-medium text-gray-200 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 group"
                    >
                        <Home size={20} className="group-hover:scale-110 transition-transform" />
                        <span>{t("header.home")}</span>
                    </Link>

                    <Link
                        to="/projects"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-base font-medium text-gray-200 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 group"
                    >
                        <FolderKanban size={20} className="group-hover:scale-110 transition-transform" />
                        <span>{t("header.projects")}</span>
                    </Link>

                    <Link
                        to="/contact"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-base font-medium text-gray-200 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 group"
                    >
                        <Mail size={20} className="group-hover:scale-110 transition-transform" />
                        <span>{t("header.contact")}</span>
                    </Link>

                    <div className="px-4 pt-2">
                        <LanguageSelect />
                    </div>

                </nav>
            </div>

        </header>
    )
}

export default Header;