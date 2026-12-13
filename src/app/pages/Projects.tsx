import { motion } from "motion/react";
import {
  Github,
  Smartphone,
  ShoppingCart,
  ServerCog,
  Droplets,
  Gamepad2,
  Trophy,
} from "lucide-react";
import { SEO } from "../components/SEO";

const projects = [
  {
    id: 1,
    title: "Streetwear E-Commerce",
    type: "Web Application",
    icon: ShoppingCart,
    websiteIcon: ShoppingCart,
    description:
      "Site e-commerce de vêtements et accessoires streetwear, interface moderne et responsive, gestion des produits et panier.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "E-commerce",
    ],
    github: "https://github.com/dhiaeaouragh0/cap-e-com",
    website: null,
    color: "#5b21b6",
    gradient: "from-[#8b5cf6] to-[#6d28d9]",
    image: "/images/streetwear.png",
  },
  {
    id: 6,
    title: "MIEL D'OR",
    type: "E-Commerce",
    icon: Droplets,
    websiteIcon: ShoppingCart,
    description:
      "Plateforme e-commerce moderne dédiée à la vente de miel naturel, avec une présentation claire des produits et une expérience d'achat simple et responsive.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "E-Commerce",
    ],
    website: "https://miel.dhiae.space/fr",
    github: "https://github.com/dhiaeaouragh0/Miel-d-Or",
    color: "#5b21b6",
    gradient: "from-[#8b5cf6] to-[#6d28d9]",
    image: "/images/miel.png",
  },

  {
    id: 2,
    title: "E-Commerce Website",
    type: "Web Application",
    icon: ShoppingCart,
    websiteIcon: ShoppingCart,
    description:
      "Site web e-commerce classique avec React, Node.js et MongoDB.",
    technologies: ["React", "Node.js", "MongoDB"],
    github: null,
    website: null,
    color: "#5b21b6",
    gradient: "from-[#8b5cf6] to-[#6d28d9]",
    image: "/images/ecom1.png",
  },

  {
    id: 3,
    title: "CowCar Mobile App",
    type: "Mobile App",
    icon: Smartphone,
    websiteIcon: Smartphone,
    description:
      "Application mobile Android de gestion d’élevage bovin avec identification par code QR.",
    technologies: ["Java", "XML", "SQL-Server"],
    github: "#",
    website: null,
    color: "#5b21b6",
    gradient: "from-[#8b5cf6] to-[#6d28d9]",
    image: "/images/cowcar.png",
  },

  {
    id: 4,
    title: "Gaming E-Commerce Website",
    type: "Web Application",
    icon: ShoppingCart,
    websiteIcon: ShoppingCart,
    description:
      "Marketplace pour accessoires gaming avec MERN stack et interface responsive.",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    github: "https://github.com/dhiaeaouragh0/dhiae-zone-admin",
    website: null,
    color: "#5b21b6",
    gradient: "from-[#8b5cf6] to-[#6d28d9]",
    image: "/images/ecom2.png",
  },

  {
    id: 5,
    title: "Home Server & Monitoring",
    type: "Infrastructure / DevOps",
    icon: ServerCog,
    websiteIcon: ServerCog,
    description:
      "Mise en place d’un serveur personnel complet avec DDNS, Nginx load balancing, sauvegardes MongoDB automatisées, et monitoring Prometheus/Grafana.",
    technologies: [
      "Nginx",
      "DDNS",
      "MongoDB",
      "Prometheus",
      "Grafana",
      "Linux",
    ],
    github: "#",
    website: null,
    color: "#5b21b6",
    gradient: "from-[#8b5cf6] to-[#6d28d9]",
    image: "/images/home-server.png",
  },
  {
    id: 7,
    title: "OUTER.SPACE",
    type: "CS2 Gaming Platform",
    icon: Gamepad2,
    websiteIcon: Gamepad2,
    description:
      "Plateforme complète dédiée au serveur CS2 OUTER.SPACE avec informations en temps réel, statut du serveur, scoreboard, loadouts joueurs et catalogue des skins, stickers et charms. Le site propose également un système de challenges et différentes fonctionnalités pour enrichir l'expérience de la communauté.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "CS2",
      "API",
      "Linux",
    ],
    website: "https://skins.dhiae.space",
    github: "#",
    color: "#5b21b6",
    gradient: "from-[#8b5cf6] to-[#6d28d9]",
    image: "/images/skins.png",
  },

  {
    id: 8,
    title: "OUTER5",
    type: "Competitive Gaming Platform",
    icon: Trophy,
    websiteIcon: Trophy,
    description:
      "Plateforme compétitive inspirée de Faceit permettant aux joueurs de participer à des matchs CS2 en 5v5 sur des serveurs algériens afin de profiter d'un ping local. OUTER5 intègre un système de matchmaking, de matchs compétitifs, de joueurs et de nombreuses fonctionnalités dédiées à l'écosystème CS2.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "CS2",
    ],
    website: "https://mm.dhiae.space",
    github: "#",
    color: "#5b21b6",
    gradient: "from-[#8b5cf6] to-[#6d28d9]",
    image: "/images/outer5.png",
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#0b0b10] text-white">
      <SEO
        title="Projets - AOURAGH DHIAEDDINE"
        description="Portfolio de projets : applications web, mobile, e-commerce, infrastructure et plateformes gaming développées avec des technologies modernes."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Mes <span className="text-[#8b5cf6]">Projets</span>
          </h1>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Quelques projets réalisés, démontrant mes compétences en
            développement web, mobile, e-commerce, infrastructure et
            plateformes gaming.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-12">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              className="group bg-gradient-to-br from-[#1f1f28] to-[#111118] rounded-2xl border border-[#27273a] overflow-hidden hover:border-[#8b5cf6]/50 transition-all"
            >
              <div className="grid md:grid-cols-2 gap-8 p-6 md:p-10">
                {/* Left: Info */}
                <div className="space-y-4">
                  <div className="flex items-center mb-4">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center mr-3 bg-gradient-to-br ${project.gradient}`}
                    >
                      <project.icon size={24} className="text-white" />
                    </div>

                    <div>
                      <span className="text-sm text-[#8b5cf6] font-semibold">
                        {project.type}
                      </span>

                      <h2 className="text-2xl md:text-3xl font-bold text-white group-hover:text-[#8b5cf6] transition-colors">
                        {project.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-gray-300">{project.description}</p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.05 }}
                        className={`px-3 py-1.5 bg-gradient-to-r ${project.gradient} bg-opacity-10 text-[#a78bfa] rounded-lg text-sm font-medium border border-[#8b5cf6]/30`}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Website */}
                  {project.website && project.website !== "#" && (
                    <motion.a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center space-x-2 mt-4 mr-3 px-6 py-3 bg-gradient-to-r from-[#8b5cf6] to-[#6d28d9] text-white rounded-lg font-semibold shadow-lg"
                    >
                      <project.websiteIcon size={20} />
                      <span>Voir le projet</span>
                    </motion.a>
                  )}

                  {/* GitHub */}
                  {project.github && project.github !== "#" && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center space-x-2 mt-4 px-6 py-3 bg-[#18181f] border border-[#343444] text-white rounded-lg font-semibold shadow-lg hover:border-[#8b5cf6]/50 transition-colors"
                    >
                      <Github size={20} />
                      <span>Code Source</span>
                    </motion.a>
                  )}
                </div>

                {/* Right: Image */}
                <div className="flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="rounded-xl border border-[#27273a] object-cover w-full h-64 md:h-80"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}