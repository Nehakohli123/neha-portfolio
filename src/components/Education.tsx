import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Calendar } from "lucide-react";

const education = [
  {
    type: "degree",
    title: "Bachelor of Technology",
    institution: "JSS Academy Of Technical Education ",
    year: "2021 - 2025",
    description: "Information Technology",
  },
  {
    type: "degree",
    title: "Higher Secondary",
    institution: "KV AFS Bareilly",
    year: "2020 - 2021",
    description: "XII",
  },
];

const learnings = [
  {
<<<<<<< HEAD
    title: "Product Sense & Management",
    issuer: "Product roadmaps , feature prioritization ,Agile/Scrum , Jira",
    year: "2025",
  },
  {
    title: "UX Design & Research ",
    issuer: "Figma, Wireframing , Prototyping , User Research , Usability Testing",
    year: "2025",
  },
  {
    title: "Technical Skills",
    issuer: "Automstion(n8n),SQL",
    year: "2025",
  },
  {
    title: "Business & Analytics",
    issuer: "Market Research , KPI Tracking ,Excel ,Power BI",
    year: "2025",
=======
    title: "Product Strategy & Roadmapping",
    source: "Self-learning & Projects",
    year: "2024",
  },
  {
    title: "User Research & Analytics",
    source: "Online Courses",
    year: "2024",
  },
  {
    title: "Agile & Scrum Methodologies",
    source: "Team Projects",
    year: "2023",
  },
  {
    title: "SQL & Data Analysis",
    source: "Coursera",
    year: "2023",
>>>>>>> 2d36e9c8b3dae2bae413b2852e1417726fd00464
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 md:py-32">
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
              Education & <span className="gradient-text">Learnings</span>
            </motion.h2>
            <motion.p
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              My academic background and professional development journey
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 rounded-xl bg-primary/10">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-semibold">Education</h3>
              </div>

              <div className="space-y-6">
                {education.map((item, index) => (
                  <motion.div
                    key={item.title}
                    className="relative pl-8 border-l-2 border-border hover:border-primary/50 transition-colors"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-primary/20 border-2 border-primary" />
                    <div className="glass p-5 rounded-xl">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Calendar className="w-4 h-4" />
                        {item.year}
                      </div>
                      <h4 className="font-display font-semibold text-lg mb-1">
                        {item.title}
                      </h4>
                      <p className="text-primary text-sm font-medium mb-1">
                        {item.institution}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Learnings */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 rounded-xl bg-primary/10">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-semibold">Learnings</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {learnings.map((item, index) => (
                  <motion.div
                    key={item.title}
                    className="glass p-5 rounded-xl hover:border-primary/50 transition-all group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <BookOpen className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                      <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                        {item.year}
                      </span>
                    </div>
                    <h4 className="font-display font-semibold text-sm mb-1">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground text-xs">{item.source}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;