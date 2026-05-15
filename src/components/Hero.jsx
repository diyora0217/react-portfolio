import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect, useRef } from "react";

function Hero() {
    const { t } = useTranslation();
    const heroRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!heroRef.current) return;

            const { clientX, clientY } = e;
            const { width, height, left, top } =
                heroRef.current.getBoundingClientRect();

            const x = (clientX - left) / width;
            const y = (clientY - top) / height;

            heroRef.current.style.setProperty("--mouse-x", x);
            heroRef.current.style.setProperty("--mouse-y", y);
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative min-h-screen bg-gray-100 text-gray-900 flex items-center justify-center px-6 overflow-hidden"
        >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200"></div>

            {/* Blur Circles */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"></div>

            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>

            {/* Grid Pattern */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(0,0,0,0.04)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)'/%3E%3C/svg%3E")`,
                }}
            ></div>

            <div className="relative max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center z-10">
                {/* LEFT SIDE */}
                <div className="space-y-6">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-300 rounded-full px-4 py-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>

                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>

                        <span className="text-blue-600 text-sm font-medium">
                            {t("hero.smallTitle")}
                        </span>
                    </div>

                    {/* Main Title */}
                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight">
                        <span className="bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                            {t("hero.name")}
                        </span>
                    </h1>

                    {/* Job */}
                    <div className="relative inline-block">
                        <h2 className="text-2xl md:text-3xl text-gray-700">
                            {t("hero.job")}
                        </h2>

                        <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
                        {t("hero.description")}
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-4 pt-4 flex-wrap">
                        <Link
                            to="/projects"
                            className="group relative px-8 py-4 rounded-xl font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"></div>

                            <span className="relative flex items-center gap-2">
                                {t("hero.projectsButton")}

                                <svg
                                    className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                                    />
                                </svg>
                            </span>
                        </Link>

                        <Link
                            to="/contact"
                            className="group relative px-8 py-4 rounded-xl font-semibold border-2 border-gray-300 text-gray-800 overflow-hidden transition-all duration-300 hover:border-blue-500 hover:text-blue-600 hover:scale-105"
                        >
                            <span className="relative flex items-center gap-2">
                                {t("hero.contactButton")}

                                <svg
                                    className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                </svg>
                            </span>
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-8 pt-8">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-gray-900">
                                1+
                            </div>
                            <div className="text-sm text-gray-500">
                                Learning Experience
                            </div>
                        </div>

                        <div className="text-center">
                            <div className="text-2xl font-bold text-gray-900">
                                10+
                            </div>
                            <div className="text-sm text-gray-500">
                                Practice Projects
                            </div>
                        </div>

                        <div className="text-center">
                            <div className="text-2xl font-bold text-gray-900">
                                100%
                            </div>
                            <div className="text-sm text-gray-500">
                                Motivation
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex justify-center items-center">
                    <div className="relative group">
                        {/* Glow */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-blue-300 via-purple-300 to-cyan-300 rounded-full opacity-60 blur-xl"></div>

                        {/* Main Circle */}
                        <div className="relative w-[380px] h-[380px] md:w-[420px] md:h-[420px] rounded-full bg-gradient-to-br from-white to-gray-100 p-1 shadow-2xl">
                            <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
                                <img
                                    src="/images/image.png"
                                    alt={t("hero.name")}
                                    className="w-full h-full object-cover scale-110 group-hover:scale-105 transition-transform duration-500"
                                />

                                {/* Decorative */}
                                <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-blue-300/30 rounded-full blur-2xl"></div>

                                <div className="absolute -top-2 -left-2 w-20 h-20 bg-purple-300/30 rounded-full blur-2xl"></div>
                            </div>
                        </div>

                        {/* Badge */}
                        <div className="absolute -bottom-4 -right-4 bg-white border border-blue-300 rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>

                            <span className="text-sm font-medium text-gray-800">
                                Available for work
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
                <span className="text-sm text-gray-500">Scroll</span>

                <svg
                    className="w-5 h-5 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                </svg>
            </div>
        </section>
    );
}

export default Hero;