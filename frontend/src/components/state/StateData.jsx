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
  slangWords: {
      title: "Local Slang Words & Phrases",
      words: [
        { term: "Deuta", meaning: "Father (used in Assamese)" },
        { term: "Aita", meaning: "Mother" },
        { term: "Bhaal", meaning: "Good/Nice" },
        { term: "Ki khobor?", meaning: "What's up? / How are you?" },
      ],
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
        "/images/culture/nagaland_attire.png",
        "/images/culture/hornbill_dance.png",
        "/images/culture/tribal_festival.png",
        "/images/culture/naga_artifacts.png",
      ],
    },
    bestTime: {
      title: "Best Time to Visit",
      desc: `**October to May** is the ideal time to explore Nagaland’s pleasant highland weather and cultural festivities.  
      **Weather:** The climate is cool and comfortable, perfect for sightseeing and trekking.  
      **Activities:** Attend the Hornbill Festival in December, go hiking in Dzukou Valley, and explore tribal villages.  
      **Highlights:** Winter months (Nov–Feb) are festival-rich and offer clear skies, while spring (Mar–May) brings lush greenery and blooming flowers across the hills.`,
      images: [
        "/images/besttime/dzukou-valley.png",
        "/images/besttime/hornbill-festival.png",
        "/images/besttime/trekking.png",
      ],
    },
    transport: {
      title: "Transportation",
      desc: `Nagaland is well connected by **air, road, and limited rail services**. The nearest airport is **Dimapur Airport**, linked to major cities like Guwahati and Kolkata.  
      **By road:** National highways connect Dimapur, Kohima, and Mokokchung.  
      **By rail:** Dimapur Railway Station is the main railhead.  
      **Local transport:** Shared taxis, buses, and bikes are common for inter-town travel.`,
      images: [
        "/images/transport/dimapur-airport.png",
        "/images/transport/rail-nagaland.png",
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
manipur: {
  id: "manipur",
  name: "Manipur",
  banner: "/manipur.png",
  welcome: "Welcome to Manipur — The Jewel of India",
  about: {
    culture: {
      title: "Culture of Manipur",
      desc: `Manipur, often called the **“Jewel of India”**, is a land of **breathtaking landscapes, classical dance, and rich traditions**. The people of Manipur take pride in their art, handlooms, and martial traditions. The **Ras Leela**, a classical dance form depicting the divine love of Radha and Krishna, embodies grace and spirituality.  
      The Manipuri people are known for their **vibrant festivals**, including **Yaoshang (Holi)**, **Lai Haraoba**, and **Kang Chingba (Rath Yatra)**. Handwoven textiles, bamboo crafts, and the warm hospitality of the Meitei, Naga, and Kuki communities make Manipur’s culture truly unique.`,
      images: [
        "/images/culture/ras-leela.jpg",
        "/images/culture/lai-haraoba.jpg",
        "/images/culture/manipur-handloom.jpg",
        "/images/culture/manipur-dance.jpg",
      ],
    },
    bestTime: {
      title: "Best Time to Visit",
      desc: `**October to April** is the best time to visit Manipur when the weather is pleasant and clear.  
      **Weather:** The temperatures range between 10°C and 25°C, perfect for outdoor activities and sightseeing.  
      **Activities:** Visit Loktak Lake, attend cultural festivals, explore markets, and enjoy local performances.  
      **Highlights:** The famous **Sangai Festival** (November) celebrates the state’s heritage, wildlife, and crafts.`,
      images: [
        "/images/besttime/loktak-lake.jpg",
        "/images/besttime/sangai-festival.jpg",
        "/images/besttime/imphal-view.jpg",
        "/images/besttime/ukhrul-hills.jpg",
      ],
    },
    transport: {
      title: "Transportation",
      desc: `Manipur is accessible by **air, road, and limited rail connectivity**.  
      **By Air:** Imphal International Airport connects to major cities like Delhi, Kolkata, and Guwahati.  
      **By Road:** National Highways link Imphal with Guwahati and Dimapur.  
      **By Rail:** The nearest railhead is **Dimapur**, with new rail lines under construction to Imphal.  
      Within cities, local taxis, auto-rickshaws, and buses are easily available.`,
      images: [
        "/images/transport/imphal-airport.jpg",
        "/images/transport/manipur-highway.jpg",
        "/images/transport/local-bus.jpg",
        "/images/transport/railway-work.jpg",
      ],
    },
  },
  attractions: [
    {
      name: "Loktak Lake",
      desc: "The largest freshwater lake in Northeast India, famous for its floating islands called ‘phumdis’.",
      image: "/images/attractions/loktak-lake.jpg",
      event: "Sangai Festival Boat Rides — November 2025",
      lat: 24.4967,
      lon: 93.7833,
    },
    {
      name: "Kangla Fort",
      desc: "Ancient royal palace of the Meitei kings, located in the heart of Imphal, rich in legends and heritage.",
      image: "/images/attractions/kangla-fort.jpg",
      event: "Kangla Heritage Walk — Year-round",
      lat: 24.8170,
      lon: 93.9484,
    },
    {
      name: "Keibul Lamjao National Park",
      desc: "The world’s only floating national park, home to the endangered Sangai deer — the state animal of Manipur.",
      image: "/images/attractions/keibul-lamjao.jpg",
      event: "Wildlife Safari — Oct to Mar 2025",
      lat: 24.4975,
      lon: 93.8126,
    },
    {
      name: "Ukhrul",
      desc: "Hill station known for its rolling hills, Tangkhul Naga culture, and the rare Shirui Lily.",
      image: "/images/attractions/ukhrul.jpg",
      event: "Shirui Lily Festival — May 2025",
      lat: 25.1046,
      lon: 94.3616,
    },
  ],
  cuisines: [
    {
      name: "Eromba",
      desc: "A spicy and flavorful dish made from mashed boiled vegetables and fermented fish, seasoned with local herbs.",
      image: "/images/cuisine/eromba.jpg",
    },
    {
      name: "Chamthong (Vegetable Stew)",
      desc: "A healthy stew made with seasonal vegetables, herbs, and sometimes fish — a staple in every Manipuri household.",
      image: "/images/cuisine/chamthong.jpg",
    },
    {
      name: "Nga-Thongba",
      desc: "Traditional Manipuri fish curry cooked with local spices and fresh herbs, served with rice.",
      image: "/images/cuisine/nga-thongba.jpg",
    },
    {
      name: "Singju",
      desc: "A traditional salad made with shredded vegetables, chickpea powder, and herbs — crunchy, spicy, and refreshing.",
      image: "/images/cuisine/singju.jpg",
    },
    {
      name: "Alu Kangmet",
      desc: "Mashed boiled potatoes mixed with mustard oil and chilies — simple yet delicious comfort food.",
      image: "/images/cuisine/alu-kangmet.jpg",
    },
  ],
  hotels: [
    {
      name: "Classic Grande, Imphal",
      status: "Available",
      image: "/images/hotels/classic-grande.jpg",
    },
    {
      name: "Hotel Imphal by The Classic",
      status: "Available",
      image: "/images/hotels/hotel-imphal.jpg",
    },
    {
      name: "The Sangai Continental",
      status: "Full",
      image: "/images/hotels/sangai-continental.jpg",
    },
  ],
},

arunachal: {
  id: "arunachal",
  name: "Arunachal Pradesh",
  banner: "/arunachal.png",
  welcome: "Welcome to Arunachal Pradesh — The Land of the Rising Sun",
  about: {
    culture: {
      title: "Culture of Arunachal Pradesh",
      desc: `Arunachal Pradesh, known as the **Land of the Rising Sun**, is home to over **26 major tribes and more than 100 sub-tribes**, each with its own traditions, dialects, and festivals. The people celebrate life in close harmony with nature through vibrant festivals like **Losar**, **Solung**, and **Nyokum**.  
      The region’s culture is expressed in its colorful attire, bamboo and cane crafts, folk dances like the **Apatani and Monpa dances**, and warm hospitality. Tibetan Buddhist monasteries, tribal heritage, and spiritual serenity make Arunachal a land where **tradition meets tranquility**.`,
      images: [
        "/images/culture/arunachal-festival.jpg",
        "/images/culture/monpa-dance.jpg",
        "/images/culture/tawang-monastery.jpg",
        "/images/culture/tribal-attire.jpg",
      ],
    },
    bestTime: {
      title: "Best Time to Visit",
      desc: `**October to April** is the best time to explore Arunachal Pradesh’s natural beauty and cultural diversity.  
      **Weather:** The air is crisp and cool, with snow in higher regions like Tawang and Bomdila during winter.  
      **Activities:** Ideal for trekking, monastery visits, and attending cultural festivals.  
      **Highlights:** The **Tawang Festival** (October) and **Losar** (February) are perfect occasions to witness traditional dances, local music, and Buddhist rituals.`,
      images: [
        "/images/besttime/tawang-snow.jpg",
        "/images/besttime/ziro-valley.jpg",
        "/images/besttime/sela-pass.jpg",
        "/images/besttime/festival-celebration.jpg",
      ],
    },
    transport: {
      title: "Transportation",
      desc: `Arunachal Pradesh is accessible by **road and air**, though its mountainous terrain makes travel an adventure in itself.  
      **By Air:** The nearest airports are **Hollongi Airport (Itanagar)** and **Lilabari Airport (Assam)**.  
      **By Road:** Well-connected via National Highway 13 from Assam. Buses and shared taxis connect major towns like Itanagar, Bomdila, and Tawang.  
      **By Rail:** The nearest railway stations are Naharlagun and Harmuti.  
      Local transport includes taxis and jeeps suited for hilly terrain.`,
      images: [
        "/images/transport/hollongi-airport.jpg",
        "/images/transport/mountain-roads.jpg",
        "/images/transport/naharlagun-railway.jpg",
        "/images/transport/taxi-jeep.jpg",
      ],
    },
  },
  attractions: [
    {
      name: "Tawang Monastery",
      desc: "The largest Buddhist monastery in India, perched at 10,000 ft amidst the Himalayas — a serene spiritual haven.",
      image: "/images/attractions/tawang-monastery.jpg",
      event: "Tawang Festival — October 2025",
      lat: 27.5860,
      lon: 91.8590,
    },
    {
      name: "Ziro Valley",
      desc: "Famous for its lush paddy fields and the Ziro Music Festival, it’s the cultural heartland of the Apatani tribe.",
      image: "/images/attractions/ziro-valley.jpg",
      event: "Ziro Music Festival — September 2025",
      lat: 27.5623,
      lon: 93.8286,
    },
    {
      name: "Sela Pass",
      desc: "A breathtaking high-altitude mountain pass at 13,700 ft, known for its frozen lake and snow-capped vistas.",
      image: "/images/attractions/sela-pass.jpg",
      event: "Winter Trek — December 2025",
      lat: 27.5030,
      lon: 92.0885,
    },
    {
      name: "Namdapha National Park",
      desc: "One of India’s largest biodiversity hotspots, home to tigers, red pandas, and rare Himalayan flora.",
      image: "/images/attractions/namdapha.jpg",
      event: "Wildlife Safari — November to March 2025",
      lat: 27.4909,
      lon: 96.3723,
    },
  ],
  cuisines: [
    {
      name: "Thukpa",
      desc: "A comforting noodle soup influenced by Tibetan cuisine, made with vegetables, eggs, or meat.",
      image: "/images/cuisine/thukpa.jpg",
    },
    {
      name: "Zan",
      desc: "A staple dish of the Monpa tribe — made from millet flour and eaten with spicy meat or vegetable stew.",
      image: "/images/cuisine/zan.jpg",
    },
    {
      name: "Apong (Rice Beer)",
      desc: "A traditional rice beer brewed locally, often served during festivals and celebrations.",
      image: "/images/cuisine/apong.jpg",
    },
    {
      name: "Pika Pila",
      desc: "A tangy and spicy pickle made from bamboo shoots and pork fat, a favorite among the Apatani tribe.",
      image: "/images/cuisine/pika-pila.jpg",
    },
    {
      name: "Gyapa Khazi",
      desc: "A Monpa-style fried rice cooked with meat, fermented cheese, and local herbs — rich and aromatic.",
      image: "/images/cuisine/gyapa-khazi.jpg",
    },
  ],
  hotels: [
    {
      name: "Tawang View Hotel",
      status: "Available",
      image: "/images/hotels/tawang-view.jpg",
    },
    {
      name: "Hotel Blue Pine, Bomdila",
      status: "Available",
      image: "/images/hotels/blue-pine.jpg",
    },
    {
      name: "Ziro Valley Resort",
      status: "Full",
      image: "/images/hotels/ziro-valley-resort.jpg",
    },
  ],
},

mizoram: {
  id: "mizoram",
  name: "Mizoram",
  banner: "/mizoram.png",
  welcome: "Welcome to Mizoram — The Land of Blue Mountains",
  about: {
    culture: {
      title: "Culture of Mizoram",
      desc: `Mizoram, often called the **Land of Blue Mountains**, is a peaceful and picturesque state with a vibrant tribal culture. The Mizo people are known for their **colorful festivals, rich dances, and warm community spirit**.  
      The most celebrated festivals include **Chapchar Kut**, **Mim Kut**, and **Pawl Kut**, which mark agricultural seasons with dance, music, and feasts. Traditional dances like **Cheraw (bamboo dance)** and **Khuallam** showcase grace and unity.  
      Mizo society values **simplicity, equality, and harmony with nature**, reflected in their crafts, handlooms, and eco-friendly lifestyle.`,
      images: [
        "/images/culture/cheraw-dance.jpg",
        "/images/culture/chapchar-kut.jpg",
        "/images/culture/mizo-attire.jpg",
        "/images/culture/aizawl-night.jpg",
      ],
    },
    bestTime: {
      title: "Best Time to Visit",
      desc: `**October to April** is the best time to visit Mizoram, when the weather is cool, dry, and ideal for sightseeing.  
      **Weather:** Temperatures range between 11°C and 25°C — perfect for exploring hills and waterfalls.  
      **Activities:** Visit scenic viewpoints, attend cultural festivals like **Chapchar Kut (March)**, and trek through lush bamboo forests.  
      **Highlights:** Winter skies are clear, making it perfect for exploring Aizawl and nearby hill villages.`,
      images: [
        "/images/besttime/aizawl-view.jpg",
        "/images/besttime/blue-mountains.jpg",
        "/images/besttime/forest-trail.jpg",
        "/images/besttime/chapchar-festival.jpg",
      ],
    },
    transport: {
      title: "Transportation",
      desc: `Mizoram is connected to the rest of India mainly through **air and road** routes.  
      **By Air:** Lengpui Airport (near Aizawl) connects to Guwahati, Kolkata, and Imphal.  
      **By Road:** National Highway 306 links Mizoram to Silchar (Assam). Buses and shared taxis are available to major towns.  
      **By Rail:** The nearest railhead is at Bairabi, around 100 km from Aizawl.  
      Local transport includes taxis and motorbikes for hilly routes.`,
      images: [
        "/images/transport/lengpui-airport.jpg",
        "/images/transport/aizawl-road.jpg",
        "/images/transport/bus-service.jpg",
        "/images/transport/hill-transport.jpg",
      ],
    },
  },
  attractions: [
    {
      name: "Aizawl",
      desc: "The capital city nestled in the hills, offering scenic views, bustling markets, and Mizo cultural experiences.",
      image: "/images/attractions/aizawl.jpg",
      event: "Chapchar Kut Festival — March 2025",
      lat: 23.7271,
      lon: 92.7176,
    },
    {
      name: "Reiek",
      desc: "A serene mountain village offering panoramic views of the Mizo hills and sunset vistas.",
      image: "/images/attractions/reiek.jpg",
      event: "Reiek Heritage Festival — November 2025",
      lat: 23.7275,
      lon: 92.6050,
    },
    {
      name: "Phawngpui (Blue Mountain National Park)",
      desc: "The highest peak in Mizoram, known for orchids, butterflies, and breathtaking views of the Chhimtuipui valley.",
      image: "/images/attractions/phawngpui.jpg",
      event: "Phawngpui Adventure Trek — February 2025",
      lat: 22.6667,
      lon: 93.0500,
    },
    {
      name: "Vantawng Falls",
      desc: "The highest waterfall in Mizoram, cascading through dense forests near Thenzawl.",
      image: "/images/attractions/vantawng-falls.jpg",
      event: "Eco Trail — December 2025",
      lat: 23.3167,
      lon: 92.7333,
    },
  ],
  cuisines: [
    {
      name: "Bai",
      desc: "A Mizo staple dish made with boiled vegetables, bamboo shoots, and herbs, often served with rice.",
      image: "/images/cuisine/bai.jpg",
    },
    {
      name: "Vawksa Rep",
      desc: "Smoked pork cooked with leafy greens and bamboo shoots — a must-try Mizo delicacy.",
      image: "/images/cuisine/vawksa-rep.jpg",
    },
    {
      name: "Sawhchiar",
      desc: "A rice and meat porridge cooked with aromatic herbs, similar to khichdi — hearty and comforting.",
      image: "/images/cuisine/sawhchiar.jpg",
    },
    {
      name: "Sanpiau",
      desc: "A popular street food — rice porridge topped with shredded meat, spring onions, and chili sauce.",
      image: "/images/cuisine/sanpiau.jpg",
    },
    {
      name: "Chhangban Lehkhabu",
      desc: "A sweet dish made from sticky rice and jaggery — simple, soft, and satisfying.",
      image: "/images/cuisine/chhangban.jpg",
    },
  ],
  hotels: [
    {
      name: "The Grand Aizawl Hotel & Spa",
      status: "Available",
      image: "/images/hotels/grand-aizawl.jpg",
    },
    {
      name: "Hotel Regency, Aizawl",
      status: "Available",
      image: "/images/hotels/hotel-regency.jpg",
    },
    {
      name: "Chaltlang Tourist Lodge",
      status: "Full",
      image: "/images/hotels/chaltlang-lodge.jpg",
    },
  ],
},

meghalaya: {
  id: "meghalaya",
  name: "Meghalaya",
  banner: "/meghalaya.png",
  welcome: "Welcome to Meghalaya — The Abode of Clouds",
  about: {
    culture: {
      title: "Culture of Meghalaya",
      desc: `Meghalaya, meaning the **‘Abode of Clouds’**, is a land of rolling hills, lush forests, and living traditions.  
      It is home to three major tribes — the **Khasi, Garo, and Jaintia**, each with distinct languages, customs, and matrilineal heritage where lineage is traced through the mother’s line.  
      The people of Meghalaya celebrate life with colorful festivals like **Shad Suk Mynsiem**, **Wangala**, and **Behdeinkhlam**, showcasing music, dance, and unity.  
      Traditional bamboo houses, handwoven shawls, and the soulful sound of folk music define Meghalaya’s warm and nature-bound culture.`,
      images: [
        "/images/culture/shad-suk-mynsiem.jpg",
        "/images/culture/wangala-dance.jpg",
        "/images/culture/living-root-bridge.jpg",
        "/images/culture/jaintia-festival.jpg",
      ],
    },
    bestTime: {
      title: "Best Time to Visit",
      desc: `**October to April** is the best time to visit Meghalaya, with pleasant weather and clear skies.  
      **Weather:** Temperatures range between 10°C and 25°C — ideal for sightseeing, trekking, and waterfall exploration.  
      **Activities:** Visit waterfalls, caves, and living root bridges; explore Shillong’s cafés and attend local festivals.  
      **Highlights:** Winter is perfect for panoramic views, while the monsoon (June–September) transforms the hills into a lush green paradise.`,
      images: [
        "/images/besttime/umiam-lake.jpg",
        "/images/besttime/cherapunjee-hills.jpg",
        "/images/besttime/mawlynnong.jpg",
        "/images/besttime/waterfalls.jpg",
      ],
    },
    transport: {
      title: "Transportation",
      desc: `Meghalaya is well-connected by **road and air**.  
      **By Air:** The nearest airport is **Shillong Airport (Umroi)**, with better connectivity via **Guwahati Airport** (125 km away).  
      **By Road:** National Highway 6 connects Shillong to Guwahati, Silchar, and other northeastern cities.  
      **By Rail:** The nearest major railway station is **Guwahati**, from where taxis and buses operate to Shillong.  
      Local travel is convenient with taxis, shared cabs, and bikes.`,
      images: [
        "/images/transport/shillong-airport.jpg",
        "/images/transport/shillong-roads.jpg",
        "/images/transport/umroi-airstrip.jpg",
        "/images/transport/road-trip.jpg",
      ],
    },
  },
  attractions: [
    {
      name: "Shillong",
      desc: "The capital city, known as the ‘Scotland of the East’, famous for its music, cafés, and rolling hills.",
      image: "/images/attractions/shillong.jpg",
      event: "Shillong Autumn Festival — November 2025",
      lat: 25.5788,
      lon: 91.8933,
    },
    {
      name: "Cherrapunjee (Sohra)",
      desc: "Famous for its living root bridges, misty cliffs, and record-breaking rainfall.",
      image: "/images/attractions/cherrapunjee.jpg",
      event: "Monsoon Trek — July 2025",
      lat: 25.2841,
      lon: 91.7210,
    },
    {
      name: "Mawlynnong",
      desc: "Renowned as Asia’s cleanest village, offering scenic views of the Bangladesh plains.",
      image: "/images/attractions/mawlynnong.jpg",
      event: "Eco Tourism Festival — March 2025",
      lat: 25.2027,
      lon: 91.9191,
    },
    {
      name: "Dawki & Umngot River",
      desc: "Crystal-clear river famous for boating and its transparent waters near the India–Bangladesh border.",
      image: "/images/attractions/dawki.jpg",
      event: "Dawki Boating Festival — February 2025",
      lat: 25.2000,
      lon: 92.0333,
    },
  ],
  cuisines: [
    {
      name: "Jadoh",
      desc: "A Khasi delicacy made with rice and meat, flavored with local herbs and spices.",
      image: "/images/cuisine/jadoh.jpg",
    },
    {
      name: "Dohneiiong",
      desc: "Pork cooked in black sesame paste — rich, nutty, and flavorful.",
      image: "/images/cuisine/dohneiiong.jpg",
    },
    {
      name: "Nakham Bitchi",
      desc: "A spicy soup made from dry fish and chillies, popular among the Garo tribe.",
      image: "/images/cuisine/nakham-bitchi.jpg",
    },
    {
      name: "Tungrymbai",
      desc: "A fermented soybean dish stir-fried with pork and ginger, a Khasi favorite.",
      image: "/images/cuisine/tungrymbai.jpg",
    },
    {
      name: "Pukhlein",
      desc: "A sweet fried snack made from rice flour and jaggery — crisp and aromatic.",
      image: "/images/cuisine/pukhlein.jpg",
    },
  ],
  hotels: [
    {
      name: "Ri Kynjai – Serenity by the Lake",
      status: "Available",
      image: "/images/hotels/ri-kynjai.jpg",
    },
    {
      name: "Polo Orchid Resort, Cherrapunjee",
      status: "Available",
      image: "/images/hotels/polo-orchid.jpg",
    },
    {
      name: "Hotel Pinewood, Shillong",
      status: "Full",
      image: "/images/hotels/pinewood.jpg",
    },
  ],
},

tripura: {
  id: "tripura",
  name: "Tripura",
  banner: "/tripura.png",
  welcome: "Welcome to Tripura — The Land of Palaces and Hills",
  about: {
    culture: {
      title: "Culture of Tripura",
      desc: `Tripura, often called the **Land of Palaces**, blends ancient tribal traditions with royal heritage.  
      Home to **19 major tribes**, including the Tripuri, Reang, and Jamatia, the state’s culture is a vibrant mix of **dance, handicrafts, and folk music**.  
      Festivals like **Kharchi Puja**, **Garia Puja**, and **Ker Puja** reflect Tripura’s deep spiritual roots and harmony between tribal and Bengali cultures.  
      Traditional dances like **Hojagiri** and **Lebang Boomani** showcase the people’s joy and connection to nature. Bamboo art, handloom weaving, and warm hospitality make Tripura a true cultural mosaic.`,
      images: [
        "/images/culture/kharchi-puja.jpg",
        "/images/culture/hojagiri-dance.jpg",
        "/images/culture/tripura-attire.jpg",
        "/images/culture/royal-palace.jpg",
      ],
    },
    bestTime: {
      title: "Best Time to Visit",
      desc: `**October to March** is the best time to explore Tripura, when the weather is cool and pleasant.  
      **Weather:** Average temperatures range from 15°C to 25°C — ideal for sightseeing and outdoor excursions.  
      **Activities:** Visit royal palaces, explore ancient temples, and enjoy tribal festivals.  
      **Highlights:** **Kharchi Puja (July)** and **Durga Puja (October)** bring the state to life with color, music, and celebration.`,
      images: [
        "/images/besttime/neermahal-lake.jpg",
        "/images/besttime/tripura-scenery.jpg",
        "/images/besttime/palace-view.jpg",
        "/images/besttime/forest-trails.jpg",
      ],
    },
    transport: {
      title: "Transportation",
      desc: `Tripura is connected to the rest of India by **air, road, and rail**.  
      **By Air:** Maharaja Bir Bikram Airport (Agartala) offers flights to Kolkata, Guwahati, Delhi, and other cities.  
      **By Rail:** Agartala Railway Station connects Tripura to Assam and the Indian mainland.  
      **By Road:** National Highway 8 links Agartala to Guwahati via Shillong. Buses and taxis operate regularly between towns.  
      Local transport includes autos, shared cabs, and buses for short-distance travel.`,
      images: [
        "/images/transport/agartala-airport.jpg",
        "/images/transport/tripura-road.jpg",
        "/images/transport/agartala-railway.jpg",
        "/images/transport/local-taxi.jpg",
      ],
    },
  },
  attractions: [
    {
      name: "Ujjayanta Palace",
      desc: "A grand royal palace built by the Tripura kings, now a museum showcasing the state's rich heritage.",
      image: "/images/attractions/ujjayanta-palace.jpg",
      event: "Tripura Heritage Week — January 2025",
      lat: 23.8315,
      lon: 91.2820,
    },
    {
      name: "Neermahal",
      desc: "A stunning water palace in the middle of Rudrasagar Lake, reflecting Mughal and Hindu architectural styles.",
      image: "/images/attractions/neermahal.jpg",
      event: "Neermahal Water Festival — August 2025",
      lat: 23.4988,
      lon: 91.2592,
    },
    {
      name: "Unakoti",
      desc: "An ancient archaeological site featuring massive rock-cut sculptures of Hindu deities dating back to the 7th–9th centuries.",
      image: "/images/attractions/unakoti.jpg",
      event: "Ashokastami Mela — April 2025",
      lat: 24.3552,
      lon: 92.0148,
    },
    {
      name: "Sepahijala Wildlife Sanctuary",
      desc: "A lush green sanctuary home to clouded leopards, migratory birds, and botanical gardens.",
      image: "/images/attractions/sepahijala.jpg",
      event: "Nature Trail & Safari — November 2025",
      lat: 23.6650,
      lon: 91.3619,
    },
  ],
  cuisines: [
    {
      name: "Mui Borok",
      desc: "The traditional Tripuri meal featuring rice, fish, and herbs, often served with bamboo shoot chutney.",
      image: "/images/cuisine/mui-borok.jpg",
    },
    {
      name: "Mosdeng Serma",
      desc: "A spicy Tripuri chutney made with chillies, garlic, and fermented fish — a local favorite.",
      image: "/images/cuisine/mosdeng-serma.jpg",
    },
    {
      name: "Wahan Mosdeng",
      desc: "Smoked pork salad tossed with herbs, onions, and red chilli — simple yet full of flavor.",
      image: "/images/cuisine/wahan-mosdeng.jpg",
    },
    {
      name: "Chakhwi",
      desc: "A bamboo shoot-based curry cooked with green papaya, jackfruit seeds, and pork or fish.",
      image: "/images/cuisine/chakhwi.jpg",
    },
    {
      name: "Berma",
      desc: "Fermented and dried fish used as a flavor base in many Tripuri dishes — tangy and aromatic.",
      image: "/images/cuisine/berma.jpg",
    },
  ],
  hotels: [
    {
      name: "Ginger Agartala",
      status: "Available",
      image: "/images/hotels/ginger-agartala.jpg",
    },
    {
      name: "Hotel Sonar Tori",
      status: "Available",
      image: "/images/hotels/sonar-tori.jpg",
    },
    {
      name: "Neermahal Tourist Lodge",
      status: "Full",
      image: "/images/hotels/neermahal-lodge.jpg",
    },
  ],
},

sikkim: {
  id: "sikkim",
  name: "Sikkim",
  banner: "/sikkim.png",
  welcome: "Welcome to Sikkim — Where Nature Meets Serenity",
  about: {
    culture: {
      title: "Culture of Sikkim",
      desc: `Sikkim, nestled in the Himalayas, is a **melting pot of Nepali, Bhutia, and Lepcha cultures**, known for its spirituality, harmony, and scenic beauty.  
      The state radiates peace through its **Buddhist monasteries**, fluttering prayer flags, and snow-clad peaks like **Kanchenjunga**, the guardian deity of Sikkim.  
      Festivals such as **Losar**, **Saga Dawa**, and **Pang Lhabsol** are celebrated with grandeur, featuring masked dances, music, and prayers.  
      The people of Sikkim are warm, eco-conscious, and deeply connected to their land — making it a true Himalayan paradise.`,
      images: [
        "/images/culture/sikkim-monks.jpg",
        "/images/culture/rumtek-monastery.jpg",
        "/images/culture/lepcha-dance.jpg",
        "/images/culture/festival-sikkim.jpg",
      ],
    },
    bestTime: {
      title: "Best Time to Visit",
      desc: `**March to June** and **October to December** are the best times to visit Sikkim for pleasant weather and clear mountain views.  
      **Weather:** Summer and post-monsoon seasons offer mild temperatures and lush landscapes.  
      **Activities:** Trekking, monastery visits, paragliding, and exploring lakes and valleys.  
      **Highlights:** Spring brings colorful rhododendrons and orchids, while winter offers snow in places like Lachung and Yumthang.`,
      images: [
        "/images/besttime/kanchenjunga-view.jpg",
        "/images/besttime/tsomgo-lake.jpg",
        "/images/besttime/yumthang-valley.jpg",
        "/images/besttime/gangtok-sunset.jpg",
      ],
    },
    transport: {
      title: "Transportation",
      desc: `Sikkim is well connected by **road and air**, though its terrain makes travel adventurous and scenic.  
      **By Air:** The **Pakyong Airport (Gangtok)** connects Sikkim to major Indian cities like Kolkata and Delhi. The nearest major airport is **Bagdogra (West Bengal)**, about 120 km from Gangtok.  
      **By Road:** Sikkim is accessible from Siliguri via National Highway 10, offering breathtaking mountain drives.  
      **By Rail:** The nearest railhead is **New Jalpaiguri (NJP)**, from where taxis and buses go to Gangtok.  
      Local transport includes shared jeeps, taxis, and bikes for intra-state travel.`,
      images: [
        "/images/transport/pakyong-airport.jpg",
        "/images/transport/gangtok-road.jpg",
        "/images/transport/sikkim-jeep.jpg",
        "/images/transport/bagdogra-route.jpg",
      ],
    },
  },
  attractions: [
    {
      name: "Tsomgo Lake (Changu Lake)",
      desc: "A glacial lake at 12,000 ft, famous for its color-changing waters and yak rides amid snow-covered mountains.",
      image: "/images/attractions/tsomgo-lake.jpg",
      event: "Winter Snow Festival — January 2025",
      lat: 27.3742,
      lon: 88.7646,
    },
    {
      name: "Rumtek Monastery",
      desc: "One of the largest and most important monasteries in Sikkim, showcasing exquisite Tibetan Buddhist art and rituals.",
      image: "/images/attractions/rumtek.jpg",
      event: "Losar Celebrations — February 2025",
      lat: 27.3057,
      lon: 88.6241,
    },
    {
      name: "Yumthang Valley",
      desc: "Known as the ‘Valley of Flowers of Sikkim’, this lush valley blooms with rhododendrons and alpine flora.",
      image: "/images/attractions/yumthang.jpg",
      event: "Rhododendron Festival — April 2025",
      lat: 27.8045,
      lon: 88.6936,
    },
    {
      name: "Pelling & Pemayangtse Monastery",
      desc: "A serene hill town offering spectacular views of Kanchenjunga and one of Sikkim’s oldest monasteries.",
      image: "/images/attractions/pelling.jpg",
      event: "Saga Dawa Festival — June 2025",
      lat: 27.3099,
      lon: 88.2413,
    },
  ],
  cuisines: [
    {
      name: "Phagshapa",
      desc: "A traditional dish made with pork fat, radish, and dried chilies — lightly spiced and full of flavor.",
      image: "/images/cuisine/phagshapa.jpg",
    },
    {
      name: "Thenthuk",
      desc: "Hand-pulled noodle soup with vegetables, meat, and herbs — warm, hearty, and perfect for mountain weather.",
      image: "/images/cuisine/thenthuk.jpg",
    },
    {
      name: "Momos",
      desc: "Steamed dumplings filled with vegetables or meat — a must-try delicacy in every Sikkimese meal.",
      image: "/images/cuisine/momos.jpg",
    },
    {
      name: "Kinema Curry",
      desc: "A flavorful curry made from fermented soybeans, giving it a distinct tangy taste — a Nepali and Lepcha favorite.",
      image: "/images/cuisine/kinema.jpg",
    },
    {
      name: "Gundruk Soup",
      desc: "A healthy fermented leafy green soup, tangy and comforting, often eaten with rice.",
      image: "/images/cuisine/gundruk.jpg",
    },
  ],
  hotels: [
    {
      name: "Mayfair Spa Resort & Casino, Gangtok",
      status: "Available",
      image: "/images/hotels/mayfair-sikkim.jpg",
    },
    {
      name: "The Elgin Nor-Khill, Gangtok",
      status: "Available",
      image: "/images/hotels/elgin-norkhill.jpg",
    },
    {
      name: "Le Vintuna Gangtok",
      status: "Full",
      image: "/images/hotels/le-vintuna.jpg",
    },
  ],
},


};
