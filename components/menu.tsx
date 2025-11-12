import Image from "next/image";

export default function Menu() {
  const dishes = [
    {
      name: "Pappardelle al Cinghiale",
      description: "Wild boar ragu with fresh pappardelle",
      image: "/pappardelle-pasta-wild-boar-sauce-italian.jpg",
    },
    {
      name: "Branzino al Forno",
      description: "Mediterranean sea bass with herbs and lemon",
      image: "/grilled-branzino-sea-bass-italian-restaurant.jpg",
    },
    {
      name: "Bistecca alla Fiorentina",
      description: "32oz T-bone steak, Tuscan style",
      image: "/bistecca-fiorentina-italian-steak.jpg",
    },
    {
      name: "Tartufo Nero Risotto",
      description: "Black truffle risotto with Parmigiano-Reggiano",
      image: "/black-truffle-risotto-italian.jpg",
    },
  ];

  return (
    <section id="menu" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Signature Dishes
          </h2>
          <p className="text-lg text-foreground/70">
            Explore our carefully curated selection of Tuscan delights
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative h-64 overflow-hidden rounded-sm mb-4">
                <Image
                  src={dish.image || "/placeholder.svg"}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  fill
                />
                {/* <img
                  src={dish.image || "/placeholder.svg"}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                /> */}
              </div>
              <h3 className="text-lg font-serif font-bold text-primary mb-2">
                {dish.name}
              </h3>
              <p className="text-foreground/70 text-sm">{dish.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition font-medium">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
