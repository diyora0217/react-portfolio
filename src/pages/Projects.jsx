import { useState } from "react";
import { useTranslation } from "react-i18next";

const aboutProjects = [
    {
        id: 1,
        image: "https://i.pinimg.com/1200x/78/53/16/7853162bfc7827a902d52993d374974f.jpg",
        title: {
            uz: "Men Haqimda",
            en: "About Me",
            ru: "Обо Мне"
        },
        shortDescription: {
            uz: "Salom, men Diyora.",
            en: "I am a SamDU student.",
            ru: "Я студентка СамГУ."
        },
        fullDescription: {
            uz: "Men 2007-yilda Navoiy viloyati Xatirchi tumanida tug‘ilganman. Hozirda SamDU talabasi bo‘lib, dasturlash va zamonaviy texnologiyalarni o‘rganmoqdaman.",
            en: "I was born in 2007 in Xatirchi district of Navoi region. Currently, I study at SamDU and learn programming and modern technologies.",
            ru: "Я родилась в 2007 году в Хатырчинском районе Навоийской области. Сейчас учусь в СамГУ и изучаю программирование и современные технологии."
        },
        technologies: ["React", "JavaScript", "Student"]
    },

    {
        id: 2,
        image: "https://publish.realmadrid.com/adobe/dynamicmedia/deliver/dm-aid--081447d0-e59a-47d1-a200-2f188d972960/Champions.webp?preferwebp=true?$Desktop$&fit=wrap",
        title: {
            uz: "Mening Qiziqishim",
            en: "My Interests",
            ru: "Мои Интересы"
        },
        shortDescription: {
            uz: "Futbolga qiziqishim haqida.",
            en: "I love football.",
            ru: "Я люблю футбол."
        },
        fullDescription: {
            uz: "Men futbolni juda yaxshi ko‘raman va ayniqsa Real Madrid klubining ashaddiy muxlisiman. Bo‘sh vaqtimda futbol o‘yinlarini tomosha qilaman.",
            en: "I really love football and I am a big fan of Real Madrid.",
            ru: "Я очень люблю футбол и являюсь большой фанаткой клуба Реал Мадрид. В свободное время смотрю футбольные матчи."
        },
        technologies: ["Football", "Real Madrid", "La Liga"]
    },

    {
        id: 3,
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
        title: {
            uz: "Talabalik Hayotim",
            en: "Student Life",
            ru: "Студенческая Жизнь"
        },
        shortDescription: {
            uz: "SamDUdagi hayotim.",
            en: "My life at SamDU is exciting.",
            ru: "Моя жизнь в СамГУ очень интересная."
        },
        fullDescription: {
            uz: "SamDUdagi talabalik hayotim davomida yangi bilimlar, tajribalar va do‘stlar orttirmoqdaman.",
            en: "During my student life at SamDU, I am gaining new knowledge and experiences.",
            ru: "Во время учебы в СамГУ я получаю новые знания, опыт и нахожу новых друзей."
        },
        technologies: ["University", "Education", "Student Life"]
    },

    {
        id: 4,
        image: "https://www.gazeta.uz/media/img/2016/12/dDw8l614824875652746_l.jpg",
        title: {
            uz: "Mening Shahrim",
            en: "My City",
            ru: "Мой Город"
        },
        shortDescription: {
            uz: "Navoiy mening shahrim.",
            en: "Navoi is a beautiful city.",
            ru: "Навои — очень красивый город."
        },
        fullDescription: {
            uz: "Navoiy shahri juda chiroyli va zamonaviy shaharlardan biri hisoblanadi. Men o‘z shahrim bilan faxrlanaman.",
            en: "Navoi city is one of the beautiful and modern cities.",
            ru: "Город Навои считается одним из самых красивых и современных городов. Я горжусь своим городом."
        },
        technologies: ["Navoi", "City", "Uzbekistan"]
    }
];

function Projects() {

    const { i18n } = useTranslation();
    const [openCard, setOpenCard] = useState(null);

    return (
        <section className="bg-gray-950 text-white min-h-screen py-20 px-6">

            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-16">

                    <p className="text-blue-400 text-lg mb-3">
                        Portfolio
                    </p>

                    <h1 className="text-5xl font-bold">
                        Diyora's Projects
                    </h1>

                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {aboutProjects.map((project) => (

                        <div
                            key={project.id}
                            className="
                                bg-gray-900
                                rounded-2xl
                                overflow-hidden
                                border
                                border-gray-800
                                hover:border-blue-500
                                transition
                                duration-300
                                hover:-translate-y-2
                            "
                        >

                            <img
                                src={project.image}
                                alt={project.title[i18n.language]}
                                className="w-full h-52 object-cover bg-white"
                            />

                            <div className="p-6">

                                <h2 className="text-2xl font-bold mb-3">
                                    {project.title[i18n.language]}
                                </h2>

                                <p className="text-gray-400 leading-7 text-sm">

                                    {openCard === project.id
                                        ? project.fullDescription[i18n.language]
                                        : project.shortDescription[i18n.language]
                                    }

                                </p>

                                <div className="flex flex-wrap gap-2 mt-5">

                                    {project.technologies.map((tech, index) => (
                                        <span
                                            key={index}
                                            className="
                                                bg-gray-800
                                                text-sm
                                                px-3
                                                py-1
                                                rounded-lg
                                                border
                                                border-gray-700
                                            "
                                        >
                                            {tech}
                                        </span>
                                    ))}

                                </div>

                                <button
                                    onClick={() =>
                                        setOpenCard(
                                            openCard === project.id
                                                ? null
                                                : project.id
                                        )
                                    }
                                    className="
                                        mt-6
                                        inline-flex
                                        items-center
                                        justify-center
                                        w-full
                                        bg-blue-500
                                        hover:bg-blue-600
                                        py-3
                                        rounded-xl
                                        font-semibold
                                        transition
                                        duration-300
                                    "
                                >
                                    {openCard === project.id
                                        ? (
                                            i18n.language === "ru"
                                                ? "Закрыть"
                                                : i18n.language === "en"
                                                    ? "Close"
                                                    : "Yopish"
                                        )
                                        : (
                                            i18n.language === "ru"
                                                ? "Подробнее"
                                                : i18n.language === "en"
                                                    ? "Details"
                                                    : "Batafsil"
                                        )}
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    )
}

export default Projects;