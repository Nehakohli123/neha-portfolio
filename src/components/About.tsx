import { motion } from "framer-motion";
import { Lightbulb, Users, Target, TrendingUp } from "lucide-react";

const skills = [
  {
    icon: Lightbulb,
    title: "Product Strategy",
    description: "Defining vision and roadmaps that align with business goals",
  },
  {
    icon: Users,
    title: "User Research",
    description: "Understanding customer needs through data-driven insights",
  },
  {
    icon: Target,
    title: "Prioritization",
    description: "Making tough decisions using frameworks like RICE & MoSCoW",
  },
  {
    icon: TrendingUp,
    title: "Data Analysis",
    description: "Leveraging metrics to measure impact and drive decisions",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container px-6">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                About <span className="gradient-text">Me</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                I'm an aspiring Product Manager with a deep passion for creating 
                products that make a difference. With a strong foundation in 
                user research, data analysis, and cross-functional collaboration, 
                I'm ready to drive product success.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I believe great products come from understanding users deeply, 
                iterating quickly, and never losing sight of the bigger picture. 
                I'm excited to bring my skills to a team that values innovation 
                and customer-centricity.
              </p>
            </motion.div>
            
            {/* Skills grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.title}
                  className="glass p-6 rounded-xl hover:border-primary/50 transition-all group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <skill.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-display font-semibold text-lg mb-2">
                    {skill.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {skill.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;