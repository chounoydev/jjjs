export default function ProjectCard({ title, description, link, openInNewTab, image }) {
  return (
    <div className="bg-red-900/20 border border-red-700 rounded-xl p-4 hover:bg-red-700/30 transition shadow-lg">
      
      {/* Project Image */}
      <div className="w-full h-48 rounded-lg overflow-hidden mb-4">
        <img 
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Project Info */}
      <h3 className="text-2xl font-bold text-white">{title}</h3>
      <p className="text-gray-300 mt-2 mb-4">{description}</p>

      <a
        href={link}
        target={openInNewTab ? "_blank" : "_self"}
        className="inline-block bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-bold"
      >
        View Project
      </a>
    </div>
  );
}
