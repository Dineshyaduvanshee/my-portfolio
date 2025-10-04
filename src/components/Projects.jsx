import React, { useEffect, useState } from "react";

const Projects = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Poster mapping array
  const posterMap = [
    { keyword: "food", src: "/assets/foodRecipe.jpg" },
    { keyword: "api", src: "/assets/api_poster.jpg" },
    { keyword: "clock", src: "/assets/clock.jpg" },
    { keyword: "calculator", src: "/assets/calculator.jpg" },
    { keyword: "kasmir", src: "/assets/kasmir.jpg" },
    { keyword: "movie", src: "/assets/movie_zone.jpg" },
  ];

  // Function to get poster for a repo name
  const getPoster = (repoName) => {
    const lower = repoName.toLowerCase();
    const match = posterMap.find((p) => lower.includes(p.keyword));
    return match ? match.src : "/assets/default.jpg";
  };

  useEffect(() => {
    fetch("https://api.github.com/users/Dineshyaduvanshee/repos")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch repositories");
        return res.json();
      })
      .then((data) => {
        const sorted = data.sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        );
        setRepos(sorted.slice(0, 6));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-gray-900 text-white py-16 px-6" id="projects">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          My <span className="text-yellow-400">Projects</span>
        </h2>

        {loading && <p className="text-center text-gray-400">Loading...</p>}
        {error && <p className="text-center text-red-400">{error}</p>}

        {!loading && !error && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => {
              const poster = getPoster(repo.name);

              return (
                <div
                  key={repo.id}
                  className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-yellow-400/50 transition duration-300"
                >
                  <img
                    src={poster}
                    alt={repo.name}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-5">
                    <h3 className="text-xl font-semibold mb-2 capitalize">
                      {repo.name.replaceAll("-", " ")}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4">
                      {repo.description || "No description provided."}
                    </p>
                    <div className="flex justify-between items-center">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-yellow-400 text-gray-900 px-4 py-2 rounded-md font-medium hover:bg-yellow-300 transition"
                      >
                        View Repo
                      </a>
                      <span className="text-xs text-gray-400">
                        ⭐❤️🎉 {repo.stargazers_count}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;