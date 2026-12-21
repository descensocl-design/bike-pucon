const negocio={whatsapp:'56995794818',email:'bikepucontours@gmail.com',tiendaActiva:false, urlTienda:'', instagram:'https://www.instagram.com/bikepucon/',reviews:'https://www.tripadvisor.com/Attraction_Review-g294297-d13276410-Reviews-Bike_Pucon_Tours-Pucon_Araucania_Region.html'}
const portadas=['patron1','trail-building','weekend2']
const heroSlides=[
 {tag:['Pucón · Chile · Desde 2006','Pucón · Chile · Since 2006'],title:['20 años abriendo caminos.','20 years of building trails.'],body:['Somos Bike Pucón, pioneros en la construcción de senderos de mountain bike en el volcán Villarrica. Hoy te guiamos por estas montañas en e-bike.','Bike Pucón pioneered mountain bike trail building on the slopes of Villarrica Volcano. Today, we take you out on guided electric mountain bike tours through the landscapes we know best.'],alt:['Ciclistas descendiendo por la ladera del volcán Villarrica, vistos desde el aire','Aerial view of mountain bikers riding down the slopes of Villarrica Volcano']},
 {tag:['Nuestra historia','Our story'],title:['No solo los conocemos. Los construimos.','We don’t just ride the trails. We built them.'],body:['Fuimos los primeros en abrir pistas de mountain bike en el volcán Villarrica. Veinte años de trabajo, pasión por la bicicleta y conocimiento del terreno.','We were the first to build mountain bike trails on the slopes of Villarrica Volcano. Two decades of trail building, guiding and riding have given us a deep knowledge of this terrain.'],alt:['Equipo de Bike Pucón abriendo un sendero con maquinaria','Bike Pucón crew building a trail with an excavator']},
 {tag:['Tours guiados · E-MTB','Guided tours · E-MTB'],title:['Vive el volcán sobre dos ruedas.','Ride the slopes of Villarrica Volcano.'],body:['Bosques nativos, paisajes volcánicos y senderos para distintos niveles. Descubre Pucón de una manera diferente con nuestro equipo de guías.','Explore native forests, volcanic landscapes and trails for a range of skill levels. Discover a different side of Pucón with our local guides.'],alt:['Experiencia de mountain bike en Pucón','Mountain biking experience in Pucón']}
]
const tours=[
  {
    "id": "inicio",
    "name": [
      "Primera vez en E-MTB",
      "E-MTB for Beginners"
    ],
    "level": 1,
    "skill": [
      "Principiante",
      "Beginner"
    ],
    "time": [
      "2 horas",
      "2 hours"
    ],
    "distance": "15 km",
    "photos": [
      2,
      3,
      1
    ],
    "body": [
      "Una introducción al mountain bike en la base del volcán Villarrica. Recorre bosque y antiguas corridas volcánicas por senderos fáciles, con pequeños desafíos para aprender la técnica de forma progresiva. Tu guía te enseñará a aprovechar la asistencia eléctrica y a ganar confianza en las bajadas, sin necesidad de un gran estado físico.",
      "Discover mountain biking at the foot of Villarrica Volcano. Ride easy forest trails and volcanic lava flows, with small challenges that help you build skills gradually. Your guide will teach you how to use pedal assist and gain confidence on descents, without needing a high level of fitness."
    ],
    "terrain": [
      "Bosque, corridas volcánicas y senderos suaves",
      "Forest, volcanic lava flows and easy trails"
    ],
    "slots": [
      "08:00–10:00",
      "10:00–12:00",
      "12:00–14:00",
      "14:00–16:00",
      "17:00–19:00"
    ],
    "meeting": true,
    "price": 150000
  },
  {
    "id": "enduro",
    "name": [
      "Enduro Volcán",
      "Volcano Enduro"
    ],
    "level": 2,
    "skill": [
      "Intermedio a avanzado",
      "Intermediate to advanced"
    ],
    "time": [
      "3 horas en bici",
      "3 hours riding"
    ],
    "distance": "≈ 30 km",
    "elevation": [
      "≈ 1.200–1.500 m",
      "≈ 1,200–1,500 m"
    ],
    "photos": [
      3,
      1,
      2
    ],
    "body": [
      "Desde nuestra tienda recorremos Zanjón Seco, el sector del centro de ski y los bosques aledaños. Dos rutas combinan roca volcánica, senderos preparados y enduro entre bosque nativo. El recorrido ofrece vistas al lago y al volcán y permite conocer una de las redes de pistas más clásicas de Pucón.",
      "Set off from our shop and ride through Zanjón Seco, the ski resort area and surrounding forests. Two routes combine volcanic rock, purpose-built trails and enduro riding through native forest. Enjoy views of the lake and volcano while exploring one of Pucón’s classic trail networks."
    ],
    "terrain": [
      "Roca volcánica, bosque nativo, senderos preparados y enduro",
      "Volcanic rock, native forest, purpose-built trails and enduro"
    ],
    "slots": [
      "10:00–13:00",
      "16:00–19:00"
    ],
    "minimum": 1,
    "meeting": true,
    "transfer": [
      "Traslado Pucón–tienda Bike Pucón (km 8) no incluido. Disponible previa solicitud al reservar, por $10.000 adicionales.",
      "Transfer from Pucón to the Bike Pucón shop (km 8) is not included. Available on request when booking for an additional CLP 10,000."
    ],
    "price": 140000
  },
  {
    "id": "patron",
    "name": [
      "El Patrón Freeride",
      "El Patrón Freeride"
    ],
    "level": 2,
    "skill": [
      "Avanzado a experto",
      "Advanced to expert"
    ],
    "time": [
      "5 horas",
      "5 hours"
    ],
    "elevation": [
      "1.500 m",
      "1,500 m"
    ],
    "photos": [
      2,
      1,
      3
    ],
    "body": [
      "Por la cara este del volcán Villarrica ascendemos al cerro Patrón, parte de su antiguo cono volcánico. Desde allí comienza una larga bajada freeride por laderas abiertas, donde puedes elegir tus propias trazadas naturales. La ruta se interna en bosque de araucarias y conecta con el sector de Cerduo, combinando dos paisajes y tipos de terreno en una jornada.",
      "Ride up the eastern side of Villarrica Volcano to Cerro Patrón, part of the volcano’s older cone. From there, a long freeride descent across open volcanic slopes lets you choose your own natural lines. The route continues through native Araucaria forest and connects with the Cerduo area, offering two very different landscapes in one ride."
    ],
    "terrain": [
      "Terreno volcánico, freeride abierto, araucarias y travesía",
      "Volcanic terrain, open freeride slopes, Araucaria forest and traverses"
    ],
    "slots": [
      "08:00–13:00",
      "14:00–19:00"
    ],
    "includedTransfer": true,
    "price": 160000
  },
  {
    "id": "cerduo",
    "name": [
      "Cerduo Volcanic Trails",
      "Cerduo Volcanic Trails"
    ],
    "level": 2,
    "skill": [
      "Avanzado a experto",
      "Advanced to expert"
    ],
    "time": [
      "5 horas",
      "5 hours"
    ],
    "distance": "33 km",
    "elevation": [
      "1.400 m",
      "1,400 m"
    ],
    "photos": [
      2,
      1,
      3
    ],
    "body": [
      "Explora dos valles volcánicos conectados en su parte alta, entre formaciones de roca y senderos naturales. La travesía continúa hacia Cerduo Bike Park, donde las pistas sobre roca volcánica ofrecen un carácter muy particular. Son cuatro horas de pedaleo y una hora de traslado.",
      "Explore two volcanic valleys connected high in the mountains, riding past striking rock formations and along natural trails. Continue to Cerduo Bike Park, where the volcanic rock trails offer a truly distinctive ride. Allow four hours of riding and one hour of transport."
    ],
    "terrain": [
      "Roca y formaciones volcánicas, bosque y senderos naturales",
      "Volcanic rock and formations, forest and natural trails"
    ],
    "rideTime": [
      "4 h en bicicleta + 1 h de traslado",
      "4 hours riding + 1 hour transfer"
    ],
    "slots": [
      "09:00–14:00",
      "14:00–19:00"
    ],
    "minimum": 1,
    "includedTransfer": true,
    "price": 160000
  },
  {
    "id": "weekend",
    "name": [
      "Pucón MTB Weekend",
      "Pucón MTB Weekend"
    ],
    "level": 3,
    "skill": [
      "Varios días",
      "Multi-day"
    ],
    "time": [
      "4 días",
      "4 days"
    ],
    "nights": [
      "3 noches",
      "3 nights"
    ],
    "routes": [
      "4 rutas MTB",
      "4 MTB rides"
    ],
    "photos": [
      2,
      3,
      1
    ],
    "body": [
      "Cuatro jornadas de mountain bike por distintas caras del Villarrica: enduro, bosque nativo, terreno volcánico y grandes líneas de freeride. El programa combina pedaleo guiado, tres noches en Ruka Lodge junto a los senderos y gastronomía local de El Castillo Restaurant, además de otras experiencias culinarias.",
      "Spend four days exploring different sides of Villarrica Volcano, from enduro trails and native forests to volcanic terrain and big freeride lines. The package combines guided riding, three nights at Ruka Lodge close to the trails, and local cuisine at El Castillo Restaurant and other dining experiences."
    ],
    "terrain": [
      "Senderos, enduro, freeride, bosque nativo y terreno volcánico",
      "Trails, enduro, freeride, native forest and volcanic terrain"
    ],
    "stay": [
      "Ruka Lodge",
      "Ruka Lodge"
    ],
    "food": [
      "El Castillo Restaurant y experiencias gastronómicas locales",
      "El Castillo Restaurant and local dining experiences"
    ],
    "transfer": [
      "Traslados aeropuerto–Pucón–aeropuerto incluidos.",
      "Return airport transfers to and from Pucón included."
    ],
    "price": 850000
  }
]
const preguntas=[
['¿Necesito experiencia en montaña?','Do I need mountain biking experience?','Si ya sabes andar en bicicleta, el tour de iniciación te permite practicar en senderos suaves con un guía. Para las salidas avanzadas necesitas experiencia en bajadas técnicas.','If you can ride a bike, our beginner tour is a great place to start, with easy trails and a guide. Advanced tours require experience riding technical descents.'],
['¿Qué incluye el tour?','What’s included?','Los tours diarios incluyen guía experto, e-bike, protecciones completas y asistencia mecánica y de primeros auxilios. Los traslados dependen de cada ruta. El programa de varios días incluye alojamiento, comidas y traslados de aeropuerto, con opción de arriendo de e-bike.','Daily tours include an expert guide, an e-bike, full protective gear, mechanical assistance and first-aid support. Transfers vary by ride. The multi-day package includes accommodation, meals and airport transfers, with an e-bike rental option.'],
['¿Dónde nos encontramos?','Where do we meet?','Nuestra tienda y taller están en la base del volcán Villarrica, en el km 8 del Camino al Volcán, Pucón. Es nuestro punto de encuentro y salida de los pedaleos. Revisa el mapa en Cómo llegar.','Meet us at our bike shop and repair workshop at the base of Villarrica Volcano, 8 km along Camino al Volcán in Pucón. All our rides start here. See the Directions section for a map.'],
['¿Cómo reservo y cuánto cuesta?','How do I book, and how much does it cost?','Toca «Reservar por WhatsApp» y cuéntale a Diego qué fecha tienes en mente y cuántas personas van. Él te confirma cupos y tarifa.','Tap “Book on WhatsApp” and let Diego know your preferred date and how many riders are in your group. He’ll confirm availability and pricing.']]
const opiniones=[['LKoppenol','2019','Destaca lo fácil que fue coordinar por WhatsApp y la calidad de las bicicletas durante la bajada desde el centro de ski hasta el lago.','Highlights easy booking on WhatsApp and the quality of the bikes on the descent from the ski area to the lake.'],['manolo_on_wheels','2017','Recomienda los senderos de enduro y descenso, y destaca el trabajo de los guías.','Recommends the enduro and downhill trails and praises the guides.']]
const googleReviews={
read:'https://www.google.com/maps/search/?api=1&query=Bike+Puc%C3%B3n+Tours%2C+Puc%C3%B3n&query_place_id=ChIJKcHkiR9_FJYRQUt7LkE4z1s',
write:'https://search.google.com/local/writereview?placeid=ChIJKcHkiR9_FJYRQUt7LkE4z1s',
score:['5,0 · 5 reseñas en Google','5.0 · 5 Google reviews'],
items:[
['Josefa Paulmann Vera','Destaca la calidad de las bicicletas eléctricas y el equipo que le facilitaron para el descenso, desde el casco integral hasta las rodilleras.','Highlights the quality of the e-bikes and the protective gear provided for her descent, from a full-face helmet to knee pads.'],
['Giovanni Basso Paredes','Recomienda recorrer el Villarrica con uno de los pioneros de los tours en el volcán.','Recommends exploring Villarrica with one of the pioneers of guided rides on the volcano.'],
['Kipp The Bulldog','Destaca a Diego como pionero del ciclismo local y a los guías por conocer tanto los senderos como los mejores lugares para comer en Pucón.','Praises Diego as a pioneer of local cycling and the guides for knowing both the trails and the best places to eat in Pucón.']]}
