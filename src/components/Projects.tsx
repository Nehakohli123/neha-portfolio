import { motion } from "framer-motion";
import { ExternalLink, Layers } from "lucide-react";

const projects = [
  {
    title: "FRESH",
    description:
      "Conceptualized and designed a hyperlocal food marketplace enabling discovery and subscription-based ordering from women-led tiffin services,fresh juice providers, and local food vendors. Addressed the digitalaccess gap for small vendors while integrating an AI-powered assistant for personalized , diet- and protein-focused meal recommendations. ",
    tags: ["User Research", "Product Strategy", " UX Design","AI Integration"],
    color: "from-primary/20 to-amber-600/20",
    link:"https://drive.google.com/file/d/1jCEwEpLumLCPcFQNe8qUNeehSTPaGsD0/view?usp=sharing"
  },
  {
    title: " Smart Women Safety Bangle- Emergency Alert Wearable",
    description:
      "Designed a wearable safety solution that enables women to send real-time SOS alerts with location tracking to emergency contacts and nearby authorities during distress situations.",
    tags: ["0->1 Product", "User Research", "IoT Integration","Safety Tech","Go-To-Market"],
    color: "from-cyan-500/20 to-blue-600/20",
    link:"https://www.notion.so/Women-Safety-Bangle-2fe7cfdcecee80219d05c91aea1a2bcc"
  },
  {
    title: "Product Improvement Casestudy- Groww",
    description:
      "Improving First-Time Investor Activation in a Retail Investment Platform.",
    tags: ["Product Optimization", "A/B Testing", "Funnel Analysis","User Behaviour Insights","Conversion Growth"],
    color: "from-emerald-500/20 to-teal-600/20",
    link:"https://www.notion.so/Improving-First-Time-Investor-Activation-in-a-Retail-Investment-Platform-30d7cfdcecee80479eb7dc3958d3a3a3?source=copy_link"
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 bg-secondary/30">
      <div className="container px-6">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <motion.h2
              className="font-display text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Featured <span className="gradient-text">Projects</span>
            </motion.h2>
            <motion.p
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              A selection of projects showcasing my product thinking and execution
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <a
                 key={project.title}
                 href={project.link}
                 target="_blank"
                 rel="noopener no referrer"
                 className="block"
                 >

                
              <motion.div
                //key={project.title}
                className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                {/* Gradient header */}
                <div
                  className={`h-32 bg-gradient-to-br ${project.color} flex items-center justify-center`}
                >
                  <Layers className="w-12 h-12 text-foreground/60 group-hover:scale-110 transition-transform" />
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium bg-secondary rounded-full text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
                  <span className="flex items-center gap-2 text-primary font-medium">
                    View Case Study <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;