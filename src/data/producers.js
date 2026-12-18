// Productores de EJEMPLO. Los nombres y las historias son ficticios y sirven
// para mostrar el formato. En la versión real se reemplazan con las historias
// que el equipo de Ñukanchik ya cuenta a cada turista.

export const producers = [
  {
    id: 'morales-intag',
    initials: 'FM',
    tone: '#b8752f',
    name: 'Familia Morales',
    place: 'Intag, Imbabura',
    altitude: '1.600 m',
    crop: { es: 'Café', en: 'Coffee' },
    since: 1998,
    hectares: 4,
    title: { es: 'Café bajo sombra en el bosque nublado', en: 'Shade-grown coffee in the cloud forest' },
    quote: {
      es: '“Cuidamos el bosque porque el bosque cuida nuestro café.”',
      en: '“We look after the forest because the forest looks after our coffee.”',
    },
    story: {
      es: [
        'Don Segundo y su hija Lucía siembran café entre guabos y plátanos, en una finca de cuatro hectáreas del valle de Intag. Cosechan a mano solo las cerezas maduras, en varias pasadas entre mayo y septiembre.',
        'Desde hace tres años venden su café directamente a Ñukanchik. Al comprar sin intermediarios reciben un precio más alto y estable, y pueden invertir en secadores solares.',
        'Cada bolsa de café Intag que compras lleva el número de lote de su cosecha.',
      ],
      en: [
        'Don Segundo and his daughter Lucía grow coffee among guaba and banana trees on a four-hectare farm in the Intag valley. They hand-pick only ripe cherries, in several rounds between May and September.',
        'For three years they have sold their coffee directly to Ñukanchik. Selling without middlemen gives them a higher, steadier price, and lets them invest in solar dryers.',
        'Every bag of Intag coffee you buy carries the lot number of their harvest.',
      ],
    },
  },
  {
    id: 'warmi-tarpuy',
    initials: 'WT',
    tone: '#c9a227',
    name: 'Asociación Warmi Tarpuy',
    place: 'Palanda, Zamora Chinchipe',
    altitude: '1.750 m',
    crop: { es: 'Café', en: 'Coffee' },
    since: 2012,
    hectares: 30,
    title: { es: 'Mujeres que siembran', en: 'Women who sow' },
    quote: {
      es: '“Warmi Tarpuy quiere decir ‘mujeres que siembran’. Eso somos.”',
      en: '“Warmi Tarpuy means ‘women who sow’. That is who we are.”',
    },
    story: {
      es: [
        'Veintidós mujeres de Palanda se unieron para procesar y vender juntas su café. Antes cada una vendía en cereza al primer comprador que pasaba; ahora secan, seleccionan y catan su propio lote.',
        'Su café honey ganó un lugar en concursos nacionales y es uno de los favoritos de nuestra barra.',
        'Parte de cada venta vuelve a un fondo común para la educación de sus hijos.',
      ],
      en: [
        'Twenty-two women from Palanda joined forces to process and sell their coffee together. Each used to sell fresh cherries to the first buyer who came by; now they dry, sort and cup their own lot.',
        'Their honey coffee has placed in national competitions and is one of the favourites at our bar.',
        'Part of every sale goes back into a shared fund for their children\'s education.',
      ],
    },
  },
  {
    id: 'rio-verde',
    initials: 'RV',
    tone: '#6e1414',
    name: 'Cooperativa Río Verde',
    place: 'Quinindé, Esmeraldas',
    altitude: '120 m',
    crop: { es: 'Cacao fino de aroma', en: 'Fine-flavour cacao' },
    since: 2005,
    hectares: 85,
    title: { es: 'Cacao Nacional con precio justo', en: 'Nacional cacao at a fair price' },
    quote: {
      es: '“El cacao fino de Ecuador merece un precio que alcance para vivir.”',
      en: '“Ecuador\'s fine cacao deserves a price people can live on.”',
    },
    story: {
      es: [
        'Treinta familias de la costa cultivan cacao Nacional, la variedad aromática que hizo famoso a Ecuador. Fermentan el grano en cajones de madera durante seis días para desarrollar sus notas florales.',
        'Les compramos con prima de comercio justo: un pago por encima del precio de bolsa que se acuerda antes de la cosecha.',
      ],
      en: [
        'Thirty coastal families grow Nacional cacao, the aromatic variety that made Ecuador famous. They ferment the beans in wooden boxes for six days to develop their floral notes.',
        'We buy with a fair-trade premium: a payment above the market price agreed before the harvest.',
      ],
    },
  },
  {
    id: 'cachimuel-iluman',
    initials: 'FC',
    tone: '#d9c7a3',
    name: 'Familia Cachimuel',
    place: 'Ilumán, Otavalo',
    altitude: '2.600 m',
    crop: { es: 'Quinua y maíz', en: 'Quinoa and corn' },
    since: 1985,
    hectares: 2,
    title: { es: 'Granos de la chakra, a 15 minutos de la tienda', en: 'Grains from the chakra, 15 minutes from the shop' },
    quote: {
      es: '“En la chakra sembramos juntos maíz, fréjol y quinua, como nos enseñaron los abuelos.”',
      en: '“In the chakra we plant corn, beans and quinoa together, as our grandparents taught us.”',
    },
    story: {
      es: [
        'En Ilumán, la familia Cachimuel mantiene la chakra andina: un huerto donde conviven varios cultivos que se protegen entre sí, sin químicos.',
        'Sus granos llegan a nuestra tienda la misma semana de la cosecha. Son los productos que más preguntan los turistas cuando quieren llevarse un pedazo de Otavalo.',
      ],
      en: [
        'In Ilumán, the Cachimuel family keeps an Andean chakra: a plot where several crops grow together and protect each other, with no chemicals.',
        'Their grains reach our shop the same week they are harvested. Tourists ask about them most when they want to take a piece of Otavalo home.',
      ],
    },
  },
]

export const getProducer = (id) => producers.find((p) => p.id === id)
