import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import projects from "../data/projects";

function ProjectDetails() {

    const { id } = useParams();

    const { i18n } = useTranslation();

    const project = projects.find(
        project => project.id === parseInt(id)
    );

    // Project topilmasa
    if (!project) {
        return (
            <section className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">

                <div className="text-center">

                    <h1 className="text-5xl font-bold text-red-500">
                        Project Topilmadi
                    </h1>

                    <p className="text-gray-400 mt-5">
                        Siz izlagan loyiha mavjud emas.
                    </p>

                    <Link
                        to="/projects"
                        className="
                            inline-block
                            mt-8
                            bg-blue-500
                            hover:bg-blue-600
                            transition
                            duration-300
                            px-6
                            py-3
                            rounded-xl
                            font-semibold
                        "
                    >
                        Orqaga qaytish
                    </Link>

                </div>

            </section>
        );
    }

    return (
        <section className="bg-gray-950 text-white min-h-screen py-20 px-6">

            <div className="max-w-6xl mx-auto">

                {/* Image */}
                <div className="overflow-hidden rounded-3xl border border-gray-800">

                    <img
                        src={project.image}
                        alt={project.title[i18n.language]}
                        className="w-full h-[500px] object-cover bg-white"
                    />

                </div>

                {/* Content */}
                <div className="mt-12">

                    <p className="text-blue-400 text-lg mb-3">
                        Portfolio Project
                    </p>

                    <h1 className="text-5xl font-bold">
                        {project.title[i18n.language]}
                    </h1>

                    <p className="text-gray-400 leading-8 mt-6 text-lg">
                        {project.description[i18n.language]}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-3 mt-8">

                        {project.technologies.map((tech, index) => (
                            <span
                                key={index}
                                className="
                                    bg-gray-900
                                    border
                                    border-gray-700
                                    px-5
                                    py-2
                                    rounded-xl
                                "
                            >
                                {tech}
                            </span>
                        ))}

                    </div>

                    {/* Extra Info */}
                    <div className="mt-10 space-y-5">

                        {project.id === 1 && (
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h2 className="text-2xl font-bold mb-3 text-blue-400">
                                    Men haqimda
                                </h2>

                                <p className="text-gray-300 leading-8">
                                    Men 2007-yilda Navoiy viloyati Xatirchi
                                    tumanida tug‘ilganman. Hozirda SamDU
                                    universitetida tahsil olyapman.
                                    Dasturlash, web sayt yaratish va yangi
                                    texnologiyalarni o‘rganishga qiziqaman.
                                </p>
                            </div>
                        )}

                        {project.id === 2 && (
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h2 className="text-2xl font-bold mb-3 text-blue-400">
                                    Futbolga qiziqishim
                                </h2>

                                <p className="text-gray-300 leading-8">
                                    Men futbolning ashaddiy muxlisiman.
                                    Ayniqsa Real Madrid klubini juda yaxshi
                                    ko‘raman va ularning barcha o‘yinlarini
                                    kuzatib boraman.
                                </p>
                            </div>
                        )}

                        {project.id === 3 && (
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h2 className="text-2xl font-bold mb-3 text-blue-400">
                                    Talabalik hayoti
                                </h2>

                                <p className="text-gray-300 leading-8">
                                    SamDUdagi talabalik hayotim davomida
                                    ko‘plab yangi bilimlar va tajribalar
                                    orttirmoqdaman. Universitet hayoti men
                                    uchun juda qiziqarli va foydali.
                                </p>
                            </div>
                        )}

                        {project.id === 4 && (
                            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                                <h2 className="text-2xl font-bold mb-3 text-blue-400">
                                    Navoiy shahri
                                </h2>

                                <p className="text-gray-300 leading-8">
                                    Navoiy shahri O‘zbekistonning eng
                                    zamonaviy va chiroyli shaharlaridan biri.
                                    Men o‘z shahrim bilan faxrlanaman.
                                </p>
                            </div>
                        )}

                    </div>

                    {/* Buttons */}
                    <div className="flex gap-5 mt-10 flex-wrap">

                        <Link
                            to="/projects"
                            className="
                                bg-blue-500
                                hover:bg-blue-600
                                transition
                                duration-300
                                px-8
                                py-4
                                rounded-2xl
                                font-semibold
                            "
                        >
                            Orqaga qaytish
                        </Link>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default ProjectDetails;