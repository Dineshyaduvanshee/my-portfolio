import React from "react";

const LiveWebsites = () => {
  // Array of your live websites with posters
  const websites = [
    {
      name: "Food Recipe App",
      url: "https://22-project-5-food-recipe.vercel.app/",
      poster: "/assets/foodRecipe.jpg",
      description: "A delicious recipe app with live recipes.",
    },
    {
      name: "Movie Zone",
      url: "https://15-project-3.vercel.app/",
      poster: "/assets/movie_zone.jpg",
      description: "Browse and watch movies online.",
    },
    {
      name: "clock App",
      url: "https://11-project-1.vercel.app/",
      poster: "/assets/clock.jpg",
      description: "A modern calculator with advanced functions.",
    },
    {
      name: "Kasmir Travel",
      url: "https://14-project-2-kasmir-8yjj.vercel.app/",
      poster: "/assets/kasmir.jpg",
      description: "Explore the beauty of Kasmir online.",
    },
    {
        name:"Calculator Website",
        url:"https://14-project-2-kasmir-a94g.vercel.app/",
        poster:"/assets/calculator.jpg",
        description:"Explore the Calculator."
    },
    {
        name:"Yadav Mahasabha",
        url:"https://yadavmahasabha-gn9d.vercel.app/",
        poster:"/assets/default.jpg",
        description:"Explore the yadavmahasabha."
    }
    // Add more websites here  
  ];

  return (
    <section className="bg-gray-900 text-white py-16 px-6" id="live-websites">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          My <span className="text-yellow-400">Live Websites</span>
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {websites.map((site, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-yellow-400/50 transition duration-300"
            >
              <img
                src={site.poster}
                alt={site.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2 capitalize">
                  {site.name}
                </h3>
                <p className="text-gray-300 text-sm mb-4">
                  {site.description}
                </p>
                <div className="flex justify-between items-center">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-yellow-400 text-gray-900 px-4 py-2 rounded-md font-medium hover:bg-yellow-300 transition"
                  >
                    Visit Website
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveWebsites;
