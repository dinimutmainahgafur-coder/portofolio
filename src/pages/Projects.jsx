import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    id: 1,
    title: "E-Commerce",
    description: "Website jual beli online",
    image:
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
  },
  {
    id: 2,
    title: "Mobile Banking",
    description: "Aplikasi perbankan digital",
    image:
      "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
  },
  {
    id: 3,
    title: "Portfolio",
    description: "Website portfolio pribadi",
    image:
      "https://images.pexels.com/photos/3184656/pexels-photo-3184656.jpeg",
  },
];

export default function Projects() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-12">
          Proyek Saya
        </h1>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
