
import { useParams, Link } from "react-router-dom";
import Projects from "./ProjectData";

function Details() {
    const { id } = useParams();

    const project = Projects.find(
        (p) => p.id === Number(id)
    );

    if (!project) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h1 className="text-3xl font-bold">
                    Project Not Found
                </h1>
                <Link to="/" className="mt-4 text-blue-500">
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <section className="max-w-7xl mx-auto px-4 py-20">

            <div className="grid md:grid-cols-2 gap-10 items-center">

                {/* Project Image */}
                <div>
                    <img
                        src={project.icon}
                        alt={`${project.heading} preview`}
                        className="w-full rounded-xl"
                    />
                </div>

                {/* Project Details */}
                <div>
                    <span className="text-sm text-blue-500 font-semibold">
                        {project.tag}
                    </span>

                    <h1 className="text-4xl font-bold mt-3">
                        {project.heading}
                    </h1>

                    <p className="text-gray-500 mt-5 leading-7">
                        {project.discription}
                    </p>

                    <h2 className="text-xl font-semibold mt-8 mb-4">
                        Technologies Used
                    </h2>

                    <ul className="flex flex-wrap gap-3">
                        {project.tec.map((tech) => (
                            <li
                                key={tech}
                                className="bg-gray-100 px-4 py-2 rounded-lg text-sm"
                            >
                                {tech}
                            </li>
                        ))}
                    </ul>

                    <Link
                        to="/"
                        className="inline-block mt-8 text-blue-500 hover:underline"
                    >
                        ← Back to Projects
                    </Link>
                </div>

            </div>
        </section>
    );
}

export default Details;
