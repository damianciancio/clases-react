import { NewEntity } from "./new.entity.js"; 

export class NewsRepository {
    private news: NewEntity[] = [
        {
            "id": 1,
            "title": "Avances en energías renovables impulsan inversiones globales",
            "content": "Diversos países anunciaron nuevos proyectos de energía solar y eólica, con el objetivo de acelerar la transición hacia fuentes más sostenibles y reducir las emisiones de carbono.",
            "pais": "Argentina"
        },
        {
            "id": 2,
            "title": "La inteligencia artificial transforma la industria tecnológica",
            "content": "Empresas de todo el mundo continúan incorporando soluciones basadas en inteligencia artificial para optimizar procesos, mejorar la experiencia del cliente y desarrollar nuevos productos.",
            "pais": "Argentina"
        },
        {
            "id": 3,
            "title": "El turismo internacional muestra signos de recuperación",
            "content": "Las reservas hoteleras y los vuelos internacionales registraron un crecimiento sostenido durante el último trimestre, impulsados por una mayor demanda de viajes.",
            "pais": "Brasil"
        },
        {
            "id": 4,
            "title": "Nuevas tendencias redefinen el mercado laboral",
            "content": "El trabajo remoto y los modelos híbridos siguen consolidándose como opciones preferidas tanto para empleados como para empleadores en múltiples sectores.",
            "pais": "Argentina"
        },
        {
            "id": 5,
            "title": "Descubrimiento científico abre nuevas posibilidades médicas",
            "content": "Investigadores presentaron resultados prometedores en el desarrollo de terapias innovadoras que podrían mejorar el tratamiento de enfermedades complejas.",
            "pais": "Brasil"
        },
        {
            "id": 6,
            "title": "Las ciudades inteligentes ganan protagonismo",
            "content": "Gobiernos locales implementan tecnologías de monitoreo y automatización para optimizar el tránsito, la seguridad y la gestión de servicios públicos.",
            "pais": "Argentina"
        },
        {
            "id": 7,
            "title": "El comercio electrónico mantiene su crecimiento sostenido",
            "content": "Las ventas online continúan expandiéndose gracias a nuevas plataformas, mejores sistemas logísticos y una mayor confianza de los consumidores.",
            "pais": "Argentina"
        },
        {
            "id": 8,
            "title": "La exploración espacial alcanza nuevos hitos",
            "content": "Agencias espaciales y compañías privadas avanzan en misiones destinadas a estudiar planetas, asteroides y nuevas tecnologías para viajes de larga distancia.",
            "pais": "Brasil"
        },
        {
            "id": 9,
            "title": "La educación digital amplía su alcance global",
            "content": "Instituciones académicas y plataformas virtuales desarrollan nuevas herramientas para facilitar el acceso al aprendizaje en línea en todo el mundo.",
            "pais": "Argentina"
        },
        {
            "id": 10,
            "title": "Innovaciones en salud mejoran la atención al paciente",
            "content": "Hospitales y centros médicos incorporan tecnologías avanzadas para optimizar diagnósticos, tratamientos y el seguimiento clínico.",
            "pais": "Brasil"
        }
        ];

    getOneByID(id: number) {
        const found = this.news.find((n) => n.id === id);
        if (!found) {
            return null;
        }
        return found;
    }

    save(entity: NewEntity) {
        const newEntity = {
            ...entity,
            id: this.news.length + 1
        }

        console.log(newEntity)
        this.news.push(newEntity);
        return newEntity;
    }

    getAll(options: { filters?: any }) {
        let filteredNews = this.news;
        if (options.filters) {
            if (options.filters.pais) {
                filteredNews = filteredNews.filter((n) => n.pais === options.filters.pais);
            }
        }

        return [...filteredNews];
    }
    deleteOne(id: number) {
        const index = this.news.findIndex((n) => n.id === id);
        if (index == -1) {
            return -1;
        }
        this.news.splice(index, 1);
        return index;
    }
}