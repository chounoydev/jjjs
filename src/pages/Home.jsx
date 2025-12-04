import Header from "../components/Header";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";

export default function Home() {
  const portfolioItems = [
    {
      id: 1,
      title: "Online Shop",
      description:
        "Modern e-commerce mockup with product browsing, search, cart, and checkout.",
      link: "https://projectday.vercel.app/",
      openInNewTab: true,
      image: "ecomerg.png", // <-- Place shop.png in public/ folder
    },
  ];

  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className="relative bg-black text-white overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-20 bg-red-600 hidden md:block"></div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 py-24 relative z-10">
          
          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center space-y-4">
            <div className="inline-block bg-red-700 px-6 py-2 rounded-full text-3xl font-bold">
              OS PORTFOLIO PROJECT
            </div>

            <h1 className="text-6xl font-bold">Hi, I’m John</h1>

            <p className="text-red-500 text-5xl font-extrabold">
              Web Designer
            </p>

            <p className="text-gray-300 max-w-md">
              A young web designer passionate about creating modern UI designs.
            </p>

            <div className="flex gap-4 text-2xl mt-4">
              <i className="bx bxl-dribbble"></i>
              <i className="bx bxl-behance"></i>
              <i className="bx bxl-instagram"></i>
              <i className="bx bxl-github"></i>
            </div>

            <div className="flex gap-4 mt-6">
              <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-bold">
                Hire Me
              </button>

              {/* RESUME DOWNLOAD BUTTON */}
              <a
                href="resume.jpg"
                download
                className="border-2 border-red-600 px-6 py-3 rounded-lg hover:bg-red-600 font-bold cursor-pointer"
              >
                Resume
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center items-center">
            <div className="absolute w-96 h-96 bg-red-600 rounded-full -z-10"></div>
            <div className="absolute top-8 right-10 w-24 h-24 bg-red-900 rounded-full -z-20"></div>
            <div className="absolute bottom-8 left-8 w-32 h-32 bg-red-900 rounded-full -z-20"></div>

            <div className="w-72 h-72 md:w-80 md:h-80 rounded-full border-4 border-red-400 overflow-hidden shadow-xl">
              <img
                src="jan.jpg"
                alt="Profile"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="max-w-6xl mx-auto px-6 mt-20">
        <h2 className="text-center text-red-400 uppercase tracking-wider mb-4">
          Skills
        </h2>
        <h3 className="text-center text-5xl font-bold mb-10">What I Can Do</h3>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "HTML & CSS", icon: "bx bxl-html5" },
            { name: "JavaScript", icon: "bx bxl-javascript" },
            { name: "React.js", icon: "bx bxl-react" },
            { name: "UI/UX Design", icon: "bx bxs-paint" },
            { name: "Figma", icon: "bx bxl-figma" },
            { name: "TailwindCSS", icon: "bx bxl-tailwind-css" },
          ].map((skill, i) => (
            <div
              key={i}
              className="bg-red-900/20 border border-red-700 rounded-xl p-6 text-center hover:bg-red-700/30 transition"
            >
              <i className={`${skill.icon} text-5xl text-red-400`}></i>
              <p className="mt-4 text-xl font-bold">{skill.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RECENT PROJECTS */}
      <section className="max-w-6xl mx-auto px-6 mt-20 mb-20">
        <h2 className="text-center text-red-400 uppercase tracking-wider mb-4">
          My Work
        </h2>
        <h3 className="text-center text-5xl font-bold mb-10">Recent Projects</h3>

        <div className="grid md:grid-cols-3 gap-8">
          {/* FCFS Project */}
          <ProjectCard
            title="FCFS Scheduler"
            description="Interactive CPU scheduling simulator."
            link="/fcfs"
            openInNewTab={false}
            image="fcfs.png" // <-- Place fcfs.png in public/
          />

          {/* Online Shop Project */}
          {portfolioItems.map((p) => (
            <ProjectCard
              key={p.id}
              title={p.title}
              description={p.description}
              link={p.link}
              openInNewTab={p.openInNewTab}
              image={p.image}
            />
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="bg-red-900/20 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-red-400 uppercase tracking-wider mb-4">
            Contact
          </h2>
          <h3 className="text-5xl font-bold mb-10">Get In Touch</h3>

          <div className="bg-black/40 p-10 rounded-xl border border-red-700">
            <p className="text-xl mb-4">
              Feel free to reach out to me anytime!
            </p>

            <div className="space-y-3 text-lg">
              <p>
                <i className="bx bx-envelope text-red-400"></i>  
                <span className="ml-2">johndegamo45@gmail.com</span>
              </p>

              <p>
                <i className="bx bx-phone text-red-400"></i>  
                <span className="ml-2">+63 951 249 589</span>
              </p>

              <p>
                <i className="bx bx-map text-red-400"></i>  
                <span className="ml-2">Philippines</span>
              </p>
            </div>

            <a
              href="mailto:johndegamo45@gmail.com"
              className="inline-block mt-6 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-bold"
            >
              Send Message
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
