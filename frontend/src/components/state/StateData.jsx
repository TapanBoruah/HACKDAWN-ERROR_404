export const stateDetails = {
  assam: {
    id:"assam",
    name: "Assam",
    banner: "/assam2.png", 
    welcome:"Welcome to Assam — Gateway to the Northeast",
    about: {  
      culture: {
    title: "Culture of Assam",
    desc: `Assam’s culture is a harmonious blend of ancient traditions, **rich art forms, and warm hospitality**. The people celebrate life through colorful festivals like Bihu, showcasing graceful dances, **rhythmic beats of the Dhol**, and beautiful traditional attires such as the **Mekhela Chador**. From **handwoven silk of Sualkuchi** to soulful folk music echoing through the valleys, Assam’s cultural essence reflects its deep connection to nature and unity in diversity.`,
    images: ["/images/culture/assam-attire.webp", "/images/culture/assam-dance.avif","/images/culture/assam-dance2.jpg","/images/culture/spiritual.avif"],
  },
  bestTime: {
    title: "Best Time to Visit",
    desc: `**October to April** is the best time to visit Assam for pleasant weather and festivals like Bihu.
    **Weather:** The weather is cool, pleasant, and less humid, with clear skies making it perfect for outdoor activities. 
    **Activities:** Ideal for wildlife viewing, visiting tea gardens, and exploring the state's natural beauty.
    **Highlights:** Orchids are in full bloom from March to May, and the famous Bihu festival takes place during this time.  
    `,
    images: ["/images/besttime/scenery.jpeg", "/images/besttime/bihu.jpeg","/images/besttime/rhino.jpeg","/images/besttime/kamakhya.jpg"],
  },
  transport: {
    title: "Transportation",
    desc: "Assam is well connected by air (Guwahati Airport), rail, and road to major cities across India. Between inter district or places  water transport is also available.",
    images: ["/images/transport/rail.webp", "/images/transport/bus.jpeg","/images/transport/water.jpg","/images/transport/flight.webp"],
  },
  },
    attractions: [
      {
        name: "Kaziranga National Park",
        desc: "Home to the one-horned rhinoceros.",
        image: "/images/kaziranga.jpg", 
        event: "Wildlife Jeep Safari, Jan–Mar 2025",
        lat: 26.5775,
        lon: 93.1711 ,
      },
      {
        name: "Majuli Island",
        desc: "World’s largest river island, hub of neo-Vaishnavite culture.",
        image: "/images/majuli-island.jpeg", 
        event: "Raas Festival, November 2025",
        lat: 27.0083,
        lon: 94.2249 ,
      },
      {
        name: "Kamakhya Temple",
        desc: "A famous Shakti Peetha located in Guwahati.",
        image: "/images/besttime/kamakhya.jpg",
        event:"Ambubachi Mela",
        lat: 26.1667,
        lon: 91.7050,
      },
      {
        name:"Sivasagar",
        desc:"Well known for its Ahom palaces and monuments",
        image:"/images/besttime/sivasagar.png",
        event:"Magh Bihu",
        lat: 26.9891,
        lon: 94.6394,
      }
    ],
    cuisines: [
      {
        name: "Masor Tenga",
        desc: "Tangy fish curry, traditional Assamese dish.",
        image: "/images/cuisine/masor-tenga.webp",
      },
      {
        name: "Pitha",
        desc: "Rice cake made during Bihu.",
        image: "/images/cuisine/pitha.jpg",
      },
      {
        name: "Doi-Chira",
        desc: "Doi Chira is a sweet and creamy treat made from beaten rice (poha), yoghurt, jaggery, and cream. ",
        image: "/images/cuisine/doi.webp",
      },
      {
        name: "Omita Khar",
        desc: "Khar is banana peel ash extract. It is an exotic liquid strained from sun-dried banana skin and cooked with a seasonal vegetable ",
        image: "/images/cuisine/omitakhar.jpg",
      },
      {
        name: "Duck Curry",
        desc: "Assamese duck curry “haa” cooked with joha gourd, ginger, garlic, and spices — a fragrant Uruka feast favorite during Magh Bihu.",
        image: "/images/cuisine/duckcurry.png",
      },
    ],
    hotels: [
      {
        name: "Vivanta Guwahati",
        status: "Available",
        image: "/images/hotel1.png",
      },
      {
        name: "Kaziranga Borgos Resort",
        status: "Full",
        image: "/images/hotel2.png",
      },
    ],
  },
  nagaland: {
  id: "nagaland",
  name: "Nagaland",
  banner: "/nagaland.png",
  welcome: "Welcome to Nagaland — The Land of Festivals",
  about: {
    culture: {
      title: "Culture of Nagaland",
      desc: `Nagaland’s culture is a **vibrant tapestry of 16 major tribes**, each with its own unique customs, festivals, and traditional attire. The state is famously known as the **“Land of Festivals”**, as celebrations mark every agricultural cycle. The iconic **Hornbill Festival**, held every December, brings together all tribes in a spectacular showcase of **dance, music, crafts, and cuisine**. Nagas are known for their **colorful shawls**, intricate beadwork, and community-driven lifestyle that honors nature and unity.`,
      images: [
        "/images/culture/nagaland-attire.jpg",
        "/images/culture/hornbill-dance.jpg",
        "/images/culture/tribal-festival.jpg",
        "/images/culture/naga-artifacts.jpg",
      ],
    },
    bestTime: {
      title: "Best Time to Visit",
      desc: `**October to May** is the ideal time to explore Nagaland’s pleasant highland weather and cultural festivities.  
      **Weather:** The climate is cool and comfortable, perfect for sightseeing and trekking.  
      **Activities:** Attend the Hornbill Festival in December, go hiking in Dzukou Valley, and explore tribal villages.  
      **Highlights:** Winter months (Nov–Feb) are festival-rich and offer clear skies, while spring (Mar–May) brings lush greenery and blooming flowers across the hills.`,
      images: [
        "/images/besttime/dzukou-valley.jpg",
        "/images/besttime/hornbill-festival.jpg",
        "/images/besttime/trekking.jpg",
        "/images/besttime/kohima-town.jpg",
      ],
    },
    transport: {
      title: "Transportation",
      desc: `Nagaland is well connected by **air, road, and limited rail services**. The nearest airport is **Dimapur Airport**, linked to major cities like Guwahati and Kolkata.  
      **By road:** National highways connect Dimapur, Kohima, and Mokokchung.  
      **By rail:** Dimapur Railway Station is the main railhead.  
      **Local transport:** Shared taxis, buses, and bikes are common for inter-town travel.`,
      images: [
        "/images/transport/dimapur-airport.jpg",
        "/images/transport/nagaland-roads.jpg",
        "/images/transport/rail-nagaland.jpg",
        "/images/transport/local-transport.jpg",
      ],
    },
  },
  attractions: [
    {
      name: "Kohima War Cemetery",
      desc: "A World War II memorial honoring Allied soldiers, surrounded by serene hills.",
      image: "/images/attractions/kohima-war-cemetery.jpg",
      event: "Remembrance Ceremony — April 2025",
      lat: 25.6751,
      lon: 94.1086,
    },
    {
      name: "Dzukou Valley",
      desc: "Known as the ‘Valley of Flowers of the Northeast’, famous for its seasonal blooms and scenic treks.",
      image: "/images/attractions/dzukou-valley.jpg",
      event: "Dzukou Valley Trek — June to September 2025",
      lat: 25.5793,
      lon: 93.8094,
    },
    {
      name: "Hornbill Festival (Kisama Heritage Village)",
      desc: "Nagaland’s grand festival showcasing tribal dances, crafts, and local cuisine.",
      image: "/images/attractions/hornbill-festival.jpg",
      event: "Hornbill Festival — December 1–10, 2025",
      lat: 25.6435,
      lon: 94.0936,
    },
    {
      name: "Mokokchung",
      desc: "Cultural heart of the Ao tribe, known for its hospitality and scenic hill views.",
      image: "/images/attractions/mokokchung.jpg",
      event: "Moatsu Festival — May 2025",
      lat: 26.3231,
      lon: 94.5186,
    },
  ],
  cuisines: [
    {
      name: "Smoked Pork with Bamboo Shoot",
      desc: "A signature Naga dish made from smoked pork, bamboo shoots, and local spices — a flavorful delicacy enjoyed in most households.",
      image: "/images/cuisine/smoked-pork.jpg",
    },
    {
      name: "Axone (Fermented Soybean) Curry",
      desc: "A unique dish using fermented soybean paste, often cooked with meat, giving a distinct earthy flavor.",
      image: "/images/cuisine/axone.jpg",
    },
    {
      name: "Galho",
      desc: "A wholesome porridge made of rice, vegetables, and meat — similar to khichdi but with a Naga twist.",
      image: "/images/cuisine/galho.jpg",
    },
    {
      name: "Anishi",
      desc: "Dry yam leaves (colocasia) cooked with smoked meat — a popular traditional dish among the Ao tribe.",
      image: "/images/cuisine/anishi.jpg",
    },
    {
      name: "Zutho",
      desc: "A traditional Naga rice beer with a mild tangy flavor, commonly served during festivals.",
      image: "/images/cuisine/zutho.jpg",
    },
  ],
  hotels: [
    {
      name: "Hotel Vivor, Kohima",
      status: "Available",
      image: "/images/hotels/hotel-vivor.jpg",
    },
    {
      name: "Niathu Resort, Dimapur",
      status: "Available",
      image: "/images/hotels/niathu-resort.jpg",
    },
    {
      name: "East Gate Hotel, Kohima",
      status: "Full",
      image: "/images/hotels/east-gate.jpg",
    },
  ],
},

};
