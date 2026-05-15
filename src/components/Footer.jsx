import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Code2, Heart } from "lucide-react";

function Footer() {

    const { t } = useTranslation();

    return (
        <footer className="relative bg-gradient-to-br from-purple-950 via-indigo-950 to-blue-950 border-t border-white/10 text-white px-6 md:px-16 py-12 overflow-hidden">
            
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500 rounded-full blur-3xl"></div>
            </div>

            <div className="relative max-w-7xl mx-auto z-10">

                {/* Top Section */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">

                    {/* Left - Logo & Description */}
                    <div className="text-center md:text-left">
                        <Link to="/" className="group inline-block">
                            <div className="flex items-center gap-2 justify-center md:justify-start">
                                <div className="relative">
                                    <Code2 className="w-8 h-8 text-purple-400 group-hover:rotate-12 transition-transform duration-300" />
                                    <div className="absolute inset-0 bg-purple-400 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                                </div>
                                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                                    {t("footer.logo")}
                                </h2>
                            </div>
                        </Link>

                        <p className="text-gray-300 mt-4 max-w-[350px] leading-relaxed">
                            {t("footer.description")}
                        </p>
                    </div>

                    {/* Right - Navigation Links */}
                    <nav className="flex flex-wrap gap-6 justify-center">
                        <Link
                            to="/"
                            className="relative group px-3 py-2 text-base font-medium text-gray-200 hover:text-white transition duration-300"
                        >
                            <span>{t("footer.home")}</span>
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
                        </Link>

                        <Link
                            to="/projects"
                            className="relative group px-3 py-2 text-base font-medium text-gray-200 hover:text-white transition duration-300"
                        >
                            <span>{t("footer.projects")}</span>
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
                        </Link>

                        <Link
                            to="/contact"
                            className="relative group px-3 py-2 text-base font-medium text-gray-200 hover:text-white transition duration-300"
                        >
                            <span>{t("footer.contact")}</span>
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
                        </Link>
                    </nav>

                </div>
{/* Bottom Section - Copyright */}
                <div className="pt-8 border-t border-white/10 text-center">
                    <p className="text-gray-300 flex items-center justify-center gap-2 flex-wrap">
                        <span>{t("footer.copyright")}</span>
                        <Heart size={16} className="text-red-400 animate-pulse inline-block" />
                        <span className="hidden md:inline">•</span>
                        <span className="text-sm text-gray-400">2026</span>
                    </p>
                </div>

            </div>
        </footer>
    )
}

export default Footer;