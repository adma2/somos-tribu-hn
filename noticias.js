// ESTE ES EL ÚNICO ARCHIVO QUE NECESITAN EDITAR.
//
// Dentro de "texto" pueden usar estas marcas, cada una en su propia línea:
//   ## Subtítulo
//   [foto imagenes/archivo.jpg | Pie de foto]   (varias seguidas forman una galería)
//   - Elemento de una lista
//   | Columna 1 | Columna 2 |                  (filas de una tabla; la primera es el encabezado)
// Dejen una línea en blanco entre párrafos. Los enlaces https:// se activan solos.
//
// Orden de las cajas: las noticias 1 y 2 son las grandes, de la 3 a la 6 van al lado,
// y de la 7 en adelante van abajo de 3 en 3.

const BLOG = {
  nombre: "Pueblos originarios de Honduras",
  descripcion: "Historia, cultura y defensa de los pueblos que habitan Honduras desde antes de la Colonia.",
  integrantes: [
    "Ángel Daniel Munguía Andino",
    "Cinthia Gabriela Carrera",
    "Diana María Fuentes Villeda",
    "Jeriel Alexandra Rodriguez Maradiaga",
    "Karla Gabriela Martienz Fuentes",
    "Keren Noemy Henrriquez Castro",
    "Mayel Valentina Rodríguez Sarmiento",
    "Melvin Alexander Valle Rivera",
    "Sahid Quevedo",
  ],
  pie: "Clase EG011-1200, grupo de Blog Informativo.",
};

// Se abre al hacer clic en cualquier parte del mapa.
const GENERALIDAD = {
  titulo: "Pueblos originarios y deuda institucional",
  categoria: "Generalidad",
  autor: "Melvin Alexander Valle Rivera",
  imagen: "imagenes/generalidad-pueblos.jpg",
  descripcionImagen: "Collage de los pueblos originarios de Honduras",
  texto: `Los pueblos originarios son las sociedades que ya habitaban este territorio antes de la llegada de los europeos y cuya historia, cultura y presencia continúan hoy en día. En Honduras este mapa abarca a los lencas, chortí (y descendientes mayas), tolupanes, pech, tawahkas y miskitos, cada uno con su propia historia, lengua y relación con su territorio.

Aclarar este punto también marca una diferencia histórica clara: la población afrodescendiente no es un pueblo originario, ya que su llegada a América y a la región ocurrió de manera posterior al contacto europeo, vinculada a procesos coloniales, de esclavitud y dinámicas caribeñas posteriores al siglo XV, pero hablaremos de ellos por su aporte a la cultura nacional.

A pesar de la riqueza cultural e histórica de estos pueblos, su resguardo enfrenta la negligencia de la Secretaría de Cultura y la debilidad de políticas públicas sostenidas para proteger sus idiomas, comunidades y territorios. Esa desatención frente a la tierra, los bienes naturales y la memoria se conecta con las luchas y riesgos enfrentados por figuras como Berta Cáceres, Blanca Jeannette Kawas y Juan López, cuyas trayectorias evidencian los costos de defender el entorno y la vida cuando falla la respuesta institucional.

## Datos breves por grupo originario

- Lencas: Uno de los pueblos originarios más numerosos del país, con presencia histórica en el occidente y centro (como Intibucá, Lempira y La Paz), conocido por su organización comunitaria, alfarería tradicional y memoria de resistencia.
- Chortí (y descendientes mayas): Pueblo de raíz maya asentado principalmente en el occidente hondureño (zonas de Copán y Ocotepeque), vinculado a la herencia cultural maya y a luchas históricas por la recuperación y tenencia de tierras comunitarias.
- Tolupanes: Pueblo originario asociado a zonas montañosas y boscosas (como la Montaña de la Flor y áreas de Yoro), con lengua propia (tol) y fuerte vínculo con el cuidado del bosque y sus recursos.
- Pech: Pueblo con presencia histórica en regiones como Olancho, Colón y Gracias a Dios, cuya lengua (pech) enfrenta un alto riesgo de pérdida generacional, lo que hace urgente su transmisión y revitalización.
- Tawahkas: Pueblo asentado tradicionalmente en la cuenca del río Patuca dentro de La Mosquitia, con idioma propio (tawahka) y una relación cotidiana estrecha con los ríos, canoas y ecosistemas selváticos.
- Miskitos: Pueblo con fuerte arraigo en la región de La Mosquitia y el litoral caribeño, caracterizado por su idioma (miskitu), su organización comunal y una historia marcada por el contacto temprano con potencias europeas y la defensa territorial.
- Garífuna (afrodescendientes): Con mayor presencia en el Caribe hondureño, traídos por los españoles como mano de obra esclava desde África y las islas caribeñas, su aporte gastronómico y folklórico les ha hecho ganarse a pulso un lugar en la Honduras moderna: de los barcos negreros y el maltrato, a los escenarios del entretenimiento y la política.`,
  fuentes: [
    "Corte Interamericana de Derechos Humanos (Corte IDH). Caso Kawas Fernández vs. Honduras. Fondo, Reparaciones y Costas. Sentencia de 3 de abril de 2009.",
    "Corte Interamericana de Derechos Humanos (Corte IDH). Caso López Lone y otros vs. Honduras y medidas/resoluciones vinculadas a personas defensoras de derechos humanos y medio ambiente en Honduras.",
    "Comisión Interamericana de Derechos Humanos (CIDH). Informes y comunicados sobre personas defensoras del medio ambiente, el territorio y los pueblos indígenas en Honduras (incluyendo los casos de Berta Cáceres y Juan López).",
    "Naciones Unidas / Organización Internacional del Trabajo (OIT). Convenio núm. 169 sobre pueblos indígenas y tribales en países independientes y Declaración de las Naciones Unidas sobre los Derechos de los Pueblos Indígenas (UNDRIP).",
    "Rivas, Ramón D. Pueblos indígenas y garífunas de Honduras (una caracterización). Editorial Guaymuras.",
    "UNESCO. Atlas de las lenguas del mundo en peligro / documentación sobre vitalidad lingüística en Centroamérica.",
  ],
};

// Puntos del mapa. Se muestra uno cada 8 segundos, en este orden.
// lon y lat son la ubicación (longitud y latitud).
// "abre" puede ser el número de una noticia (1, 2, 3...) o el texto de una ficha corta.
const MAPA = [
  { nombre: "Lencas", lugar: "Intibucá, Lempira y La Paz", lon: -88.55, lat: 14.35,
    breve: "El pueblo de Lempira, el «Señor de la Sierra».", abre: 8 },
  { nombre: "Ciudad del Jaguar", lugar: "La Mosquitia", lon: -85.15, lat: 15.35,
    breve: "Una ciudad antigua escondida bajo la selva.", abre: 1 },
  { nombre: "Maya-Chortí", lugar: "Copán y Ocotepeque", lon: -88.85, lat: 14.55,
    breve: "Descendientes directos de la civilización maya.", abre: 5 },
  { nombre: "Garífunas", lugar: "Costa caribeña", lon: -86.8, lat: 15.74,
    breve: "Cuatro sentencias a su favor y ninguna cumplida.", abre: 6 },
  { nombre: "Tolupanes", lugar: "Yoro y Montaña de la Flor", lon: -87.25, lat: 15.05,
    breve: "Guardianes del bosque, con su propia lengua, el tol.", abre: 9 },
  { nombre: "Copán Ruinas", lugar: "Parque Arqueológico Copán", lon: -89.14, lat: 14.84,
    breve: "Japón busca tumbas reales con rayos cósmicos.", abre: 2 },
  { nombre: "Pech", lugar: "Olancho, Colón y Gracias a Dios", lon: -85.6, lat: 15.05,
    breve: "Una lengua en riesgo que urge transmitir.", abre: 3 },
  { nombre: "Río Gualcarque", lugar: "Intibucá y Santa Bárbara", lon: -88.1, lat: 14.75,
    breve: "Berta Cáceres y la defensa del río sagrado lenca.", abre: 4 },
  { nombre: "Tawahkas", lugar: "Río Patuca, La Mosquitia", lon: -84.85, lat: 14.9,
    breve: "La vida junto al río, entre canoas y selva.",
    abre: "Pueblo asentado tradicionalmente en la cuenca del río Patuca dentro de La Mosquitia, con idioma propio (tawahka) y una relación cotidiana estrecha con los ríos, canoas y ecosistemas selváticos." },
  { nombre: "Miskitos", lugar: "La Mosquitia y litoral caribeño", lon: -83.8, lat: 15.3,
    breve: "Organización comunal y defensa del territorio.",
    abre: "Pueblo con fuerte arraigo en la región de La Mosquitia y el litoral caribeño, caracterizado por su idioma (miskitu), su organización comunal y una historia marcada por el contacto temprano con potencias europeas y la defensa territorial." },
];

const NOTICIAS = [
  {
    titulo: "¿Descubrimos la “Ciudad Blanca”?",
    fecha: "",
    categoria: "Arqueología",
    autor: "Ángel Daniel Munguía Andino",
    imagen: "imagenes/ciudad-blanca-lidar.jpg",
    descripcionImagen: "Avión con tecnología LiDAR dibujando el relieve de la selva",
    resumen: "Una leyenda de La Mosquitia, un avión con LiDAR y una ciudad escondida bajo la selva.",
    texto: `Durante muchos siglos, en lo más profundo de La Mosquitia se hablaba de una ciudad perdida, escondida en la selva, a la que nadie lograba llegar. La llamaban la “Ciudad Blanca”. Para los pueblos originarios se mantenía como un lugar sagrado y misterioso. Para los exploradores y aventureros representaba un tesoro que aún no era hallado, sin embargo, a pesar de los esfuerzos, nadie pudo demostrar que existiera y quedó como una leyenda.

Esa situación cambió en 2012, cuando un grupo de investigadores sobrevoló una zona remota de La Mosquitia con un avión con tecnología LiDAR, un sistema avanzado para dibujar el relieve del suelo.

Gracias a este sistema, los científicos observaron algo sorprendente: bajo la espesa selva se escondían plazas, montículos de tierra, terrazas y canales que solo pudo haber construido una sociedad en el pasado.

Con esas imágenes, en 2015 un equipo de arqueólogos hondureños y extranjeros se aventuró a aquella locación descubierta. Al llegar al lugar encontraron varios objetos de piedra que habían permanecido intactas durante siglos, entre ellos vasijas, utensilios decorados y figuras de animales. La más llamativa era una cabeza que combinaba rasgos humanos y de jaguar, y por esa escultura el sitio comenzó a conocerse como la "Ciudad del Jaguar".

[foto imagenes/ciudad-blanca-jaguar.jpg | Escultura con rasgos humanos y de jaguar hallada en el sitio.]

Según los investigadores, perteneció a una cultura que floreció aproximadamente entre los años 1000 y 1500 d. C., distinta de la maya y aún poco estudiada.

A pesar de la emoción, los especialistas aclaran que este sitio no es necesariamente la Ciudad Blanca de la leyenda. Lo más probable es que ese relato sea el recuerdo de varias ciudades antiguas que existieron en la región, y que la Ciudad del Jaguar sea solo una de ellas. Aun así, el descubrimiento demostró que La Mosquitia no fue solitaria, sino el hogar de pueblos complejos mucho antes de la llegada de los españoles.`,
    fuentes: [
      "https://acicorporation.com/espanol/comprendiendo-lidar-una-explicacion-sencilla-para-principiantes-introduccion/",
      "https://www.nationalgeographic.com.es/mundo-ng/grandes-reportajes/en-busca-de-la-ciudad-blanca_10092",
    ],
  },
  {
    titulo: "Investigaciones de Japón en las ruinas de Copán",
    fecha: "",
    categoria: "Ciencia",
    autor: "Cinthia Gabriela Carrera",
    imagen: "imagenes/copan-excavacion-ia.jpg",
    descripcionImagen: "Arqueólogos de Japón y Honduras trabajando juntos en una excavación (imagen generada con IA)",
    resumen: "Más de 40 años de cooperación entre Japón y Honduras, y ahora rayos cósmicos para buscar tumbas reales.",
    texto: `Copán Ruinas, en el occidente de Honduras, fue una de las ciudades más importantes de la civilización maya. Fue gobernada por una dinastía de 16 reyes y es famosa por su Escalinata de los Jeroglíficos, su acrópolis, su campo de pelota y sus estelas. En 1980 fue declarada Patrimonio de la Humanidad por la UNESCO.

Japón empezó a trabajar oficialmente en Honduras en 1983, a través de la Agencia de Cooperación Internacional del Japón (JICA), en cooperación con el Instituto Hondureño de Antropología e Historia (IHAH).

Ese año llegó al país el arqueólogo japonés Seiichi Nakamura, quien se convirtió en la figura más importante de esta historia. Él llegó como miembro de JICA y desde entonces lleva más de 40 años trabajando en Copán. En 1999 fue nombrado director del Programa Integral de Conservación del Parque Arqueológico Copán.

Japón no solo excavó, también ayudó a mostrar lo encontrado. En diciembre de 2015 se inauguró el Museo Digital de Copán, con apoyo financiero del Gobierno de Japón y ayuda técnica de las universidades de Kanazawa y Waseda.

Japón ha desarrollado durante décadas investigaciones arqueológicas, trabajos de conservación y proyectos tecnológicos en el Parque Arqueológico Copán, en Honduras, en colaboración con el Instituto Hondureño de Antropología e Historia (IHAH).

## Investigaciones y proyectos destacados

### Excavación y conservación de estructuras

Equipos japoneses, encabezados por el arqueólogo Seiichi Nakamura (vinculado a la investigación en Copán por décadas), han trabajado en excavaciones, estudios arqueológicos y restauración de estructuras como el Templo 7 (reabierto oficialmente en febrero de 2025).

[foto imagenes/copan-excavacion-ia.jpg | Arqueólogos de Japón y Honduras trabajando juntos en una excavación (imagen generada con IA).]

### Búsqueda de tumbas con rayos cósmicos

Científicos de la Universidad de Nagoya instalaron detectores de muones generados por rayos cósmicos para explorar el interior de estructuras de la acrópolis y buscar tumbas de gobernantes mayas, aplicando una tecnología similar a la utilizada en Egipto.

Con esta tecnología, la tomografía de muones, los físicos y arqueólogos esperan identificar concretamente en qué parte del Templo 11 se encuentran las tumbas reales.

[foto imagenes/copan-acropolis-detectores.jpg | Trabajos dentro de la acrópolis de Copán y detectores instalados en el interior.]

El físico Morishima, de la Universidad de Nagoya, Japón, ha instalado detectores de muones generados por rayos cósmicos en dos importantes templos mayas de la acrópolis de Copán para confirmar la existencia de tumbas reales en el interior de estas estructuras precolombinas.

En una conferencia ante investigadores, guías del parque y empleados del Instituto Hondureño de Antropología e Historia (IHAH), realizada en esta ciudad durante la semana, Morishima explicó que desarrollan la investigación en las ruinas arqueológicas mediante muografía, una técnica no destructiva que utiliza los muones producidos dentro de las lluvias de rayos cósmicos.

«Utilizamos placas de emulsión nuclear como detectores de muones. Estas no dependen de energía eléctrica, son fáciles de usar, las instalamos dentro de cavidades pequeñas y nos servirán para detectar los muones generados por rayos cósmicos», dice Morishima.

Este grupo de científicos, con colegas de diferentes países, integra desde 2016 la misión ScanPyramids, que investiga el interior de las pirámides egipcias. En este proyecto, coordinado por el Ministerio de Antigüedades y dirigido por la Facultad de Ingeniería de la Universidad de El Cairo, participan expertos de la Organización de Investigación de Aceleradores de Alta Energía (Japón), la Comisión Francesa de Energía Atómica (Francia) y la Universidad Laval (Canadá).

En Egipto estos mismos científicos obtuvieron imágenes de espacios detectados dentro de la Gran Pirámide de Guiza (pirámide de Keops) y de la pirámide de Kefrén. Esta tecnología, según Morishima, ha sido utilizada también en ruinas subterráneas de Nápoles, Italia.

[foto imagenes/copan-templo11-ia.jpg | Instalación de detectores de muones en el Templo 11 (imagen generada con IA).]

[foto imagenes/copan-cooperacion-ia.jpg | Cooperación entre Japón y Honduras en sitios mayas (imagen generada con IA).]

[foto imagenes/copan-parque-1.jpg | Parque Arqueológico Copán.]

[foto imagenes/copan-dron-ia.jpg | Escaneo de la selva y los templos con un dron (imagen generada con IA).]

[foto imagenes/copan-parque-2.jpg | Visita al Parque Arqueológico Copán.]

La historia de Japón en Copán demuestra que cuidar el pasado también es un trabajo en equipo. Desde 1983, arqueólogos japoneses y hondureños han excavado, restaurado y compartido lo que guardan estas ruinas. Hoy, con tecnologías como los rayos cósmicos, buscan las tumbas de los reyes mayas sin dañar los templos. Gracias a esta cooperación, Copán sigue contándole al mundo la historia de los mayas y de Honduras.`,
    fuentes: [
      "La Prensa. https://www.laprensa.hn",
      "La Tribuna. https://www.latribuna.hn",
      "Embajada del Japón en Honduras. https://www.hn.emb-japan.go.jp",
      "Imágenes generadas con IA.",
      "Imágenes compartidas por un compañero.",
    ],
  },
  {
    titulo: "Los Pech: la lengua que guarda la Ciudad Blanca",
    fecha: "",
    categoria: "Pueblos",
    autor: "Diana María Fuentes Villeda",
    imagen: "imagenes/pech-anciana-guitarra.jpg",
    descripcionImagen: "Mujer anciana tocando la guitarra",
    resumen: "La leyenda de la Ciudad Blanca nació en pech, una lengua que está a punto de apagarse.",
    texto: `La Ciudad Blanca no nació en los cuadernos de los exploradores. Nació en la memoria de los ancianos pech, que durante siglos contaron que sus antepasados nacieron y crecieron en una ciudad labrada en piedras blancas. Ellos la llamaban Kaha Kamasa, “Casa Blanca”, y de ahí, repetida de boca en boca y después traducida al español, salió la leyenda que más tarde persiguieron aventureros, arqueólogos y cámaras de National Geographic.

En ese relato la ciudad fue levantada por los dioses, que convirtieron piedras enormes en figuras, en animales y en piedras de moler. Los pech tuvieron que abandonarla cuando un indígena tawahka, al que habían rechazado, lanzó un maleficio sobre el lugar y comenzaron las plagas y las calamidades. La historia es tan nuestra que el propio Estado bautizó con ella una ruta turística, la Ruta Kao Kamasa, que atraviesa las aldeas pech de Olancho. Lo que casi nadie dice es que la lengua en la que existe ese relato está a punto de apagarse.

Los Pech viven en el oriente del país, repartidos en Olancho, Colón y Gracias a Dios. Se llaman a sí mismos Pech, que en su propia lengua significa “gente”, y rechazan el nombre de “payas” con el que se les nombró durante siglos porque carga un sentido despectivo. Su idioma pertenece a la familia chibcha —la misma del kuna de Panamá y del bribri de Costa Rica— y es el único de esa familia que sobrevive en territorio hondureño. Antes de la colonización ocupaban desde el río Aguán hasta el río Patuca; hoy quedan menos de una docena de comunidades.

[foto imagenes/pech-mujer.jpg]

La UNESCO clasifica el pech como una lengua en peligro severo de extinción. Los conteos más conservadores la sitúan por debajo de los 400 hablantes y ni los más optimistas superan los 600, pero el dato que de verdad pesa no es el total, sino la edad: alrededor del 80 % de quienes la hablan tiene más de 60 años. La lingüista francesa Claudine Chamoreau, que ha trabajado años con estas comunidades, calcula que podría desaparecer en tres o cuatro generaciones. Un estudio de la UNAH encontró que, en el núcleo indígena que analizó, solo el 4.19 % de los 2,122 habitantes hablaba la lengua; en Vallecito se estima que apenas un 10 % de la población la conserva.

Eso significa que el pech se está quedando sin niños, y no por casualidad. Omar Acosta, docente pech de Vallecito, lo explica sin rodeos: “Desde la colonización se ha menospreciado nuestra lengua”. Él no la aprendió de sus padres, sino de sus abuelos, porque en muchas casas ya dejó de enseñarse. En Santa María del Carbón, la cacique María Mercedes cuenta que ella sí la aprendió, pero por una razón muy concreta: varias de sus vecinas no hablan español. El 53 % de la población pech es menor de 19 años; la lengua, en cambio, vive casi toda del lado de los ancianos.

[foto imagenes/pech-nina.jpg]

Hay algo que suele olvidarse en esta conversación: una lengua no se pierde sola, se pierde junto con el territorio donde se habla. Santa María del Carbón tiene un título ancestral de 4,300 hectáreas y ha perdido cerca de 650 por invasiones de terceros, que entran con armas y motosierras. La Reserva Antropológica y Forestal Pech de la Montaña El Carbón, de 34,000 hectáreas, sufre ganadería ilegal, y en 2024 el Instituto de Conservación Forestal tuvo que intervenir ahí. Más al norte, la Biosfera del Río Plátano está en la lista de Patrimonio Mundial en Peligro de la UNESCO desde 2011 y perdió el 18 % de su cobertura arbórea entre 2001 y 2021. Defender esa tierra cuesta caro: el profesor pech Blas López Catalán fue asesinado en enero de 2010 por hacerlo. Y cuando el territorio se achica, la gente se va: de una sola escuela de Vallecito emigraron veinte alumnos en tres años.

Aun así, los Pech no se han quedado callados. Chamoreau trabajó con hablantes de las distintas variantes para construir la primera gramática de una lengua que hasta entonces no tenía ninguna escrita; en 2017 se publicaron los primeros libros en pesh y los niños de La Laguna pudieron leer su propio idioma impreso por primera vez. En octubre de 2020, en plena pandemia, se inauguró un curso de pesh completamente en línea junto a la Subdirección de Educación Intercultural Bilingüe. Y la Federación de Tribus Pech de Honduras (FETRIPH), que impulsa la formación de maestros pech y la defensa del territorio, recibió en 2017 el Premio Ecuatorial del PNUD.

[foto imagenes/pech-anciana-guitarra.jpg]

Escribo esto como hondureña y con una incomodidad que no se me quita. Nos emocionamos cuando un avión con tecnología LiDAR encuentra terrazas y plazas debajo de la selva, pero casi nunca nos preguntamos quién nos contó primero que ahí había algo. Esa pista no la dio un satélite: la dieron los abuelos pech, en pech, durante siglos.

Cuando una lengua muere no se pierde solamente una lista de palabras. Se pierden los nombres de las plantas que curan, las historias que explican de dónde viene un río y la forma particular en que un pueblo entendió el mundo. Los Pech no están pidiendo ser pieza de museo ni postal turística: piden títulos sobre sus tierras, una educación intercultural bilingüe que funcione de verdad y que se les escuche cuando se decide sobre su territorio. Todavía hay personas que sueñan en pech. El día que no quede ninguna, la Ciudad Blanca va a seguir apareciendo en los titulares, pero ya no en la lengua que la nombró.`,
    fuentes: [
      "Criterio.hn (2022). Los pech: los eternos olvidados y resistentes. Especial “Pueblos Olvidados”. https://criterio.hn/especiales/pueblos-olvidados/los-pech-los-eternos-olvidados-y-resistentes/",
      "La Prensa (2015). Las leyendas que rondan la Ciudad Blanca. https://www.laprensa.hn/honduras/las-leyendas-que-rondan-la-ciudad-blanca-HVLP816724",
      "La Tribuna (2015). La “Ciudad Blanca” fue edificada por los dioses. https://a2.latribuna.hn/2015/03/03/la-ciudad-blanca-fue-edificada-por-los-dioses/",
      "La Prensa (2017). La supervivencia de la lengua pech: conferencia de la lingüista Claudine Chamoreau. https://www.laprensa.hn/honduras/supervivencia-lengua-pech-salio-nosotros-regreso-escrito-claudine-chamoreau-cemca-linguistica-AXLP1211670",
      "Chamoreau, C. (2021). Respuesta digital a la pandemia y a la desaparición de una lengua indígena: curso de pesh en línea en Honduras. CEMCA–CNRS. https://shs.hal.science/halshs-03409670",
      "CEMCA (s. f.). El pesh, una lengua de Honduras en peligro de desaparecer. https://desarrollo.cemca.org.mx/wp-content/uploads/Recurso-PESH.pdf",
      "Amador López, J. E. (2022). Caracterización del modelo de educación intercultural bilingüe de Honduras: el caso de la lengua pech. Revista Educación, 46(2). Universidad de Costa Rica. https://www.redalyc.org/journal/440/44070055018/44070055018.pdf",
      "Endangered Languages Project / UNESCO. Atlas de las lenguas del mundo en peligro: ficha de la lengua Pech (ISO 639-3: pay). https://www.endangeredlanguages.com/lang/4946",
      "Minority Rights Group International (2018). World Directory of Minorities and Indigenous Peoples – Honduras: Pech. https://minorityrights.org/communities/pech/",
      "Instituto de Conservación Forestal, ICF (2024). Operativo del ICF detiene deforestación en la Reserva Antropológica y Forestal Pech, Montaña El Carbón. https://icf.gob.hn/wp-content/uploads/2024/10/Operativo-del-ICF-detiene-deforestacion-en-la-Reserva-Antropologica-y-Forestal-Pech-Montana-El-Carbon.pdf",
      "Mongabay Latam (2023). Deforestación, ganadería, cultivos ilícitos y minería ilegal asfixian La Mosquitia hondureña. https://es.mongabay.com/2023/04/deforestacion-ganaderia-cultivos-ilicitos-mineria-ilegal-la-mosquitia-honduras/",
      "Foro Internacional de Pueblos Indígenas sobre Cambio Climático (IIPFCC). Blog: pueblos indígenas y conocimiento tradicional. https://www.iipfcc.org/blog/tag/pueblos+ind%C3%ADgenas",
    ],
  },
  {
    titulo: "Berta Cáceres y Jeanette Kawas: dieron la vida por defender la tierra",
    fecha: "",
    categoria: "Derechos humanos",
    autor: "Jeriel Alexandra Rodriguez Maradiaga",
    imagen: "imagenes/voces-berta-caceres.png",
    descripcionImagen: "Berta Cáceres, líder indígena lenca",
    resumen: "Berta Cáceres y Jeanette Kawas, dos rostros de nuestro tiempo en la defensa de la tierra.",
    texto: `Cuando hablamos de los pueblos originarios de Honduras, casi siempre pensamos en el pasado, en lo que había antes de la llegada de los españoles. Pero la lucha por la tierra, la cultura y la vida de estas comunidades no se quedó en los libros de historia. Tiene rostros de nuestro tiempo, personas que marcaron un antes y un después en el país. Berta Cáceres y Jeanette Kawas son dos de ellas, y su historia demuestra que la defensa indígena y ambiental sigue más viva que nunca.

## Berta Cáceres: la voz incansable del pueblo lenca

[foto imagenes/voces-berta-caceres.png | Berta Cáceres, líder indígena lenca y defensora ambiental.]

Berta Cáceres nació en 1971 y fue una líder indígena lenca, feminista y defensora del ambiente. Fue cofundadora del Consejo Cívico de Organizaciones Populares e Indígenas de Honduras (COPINH) y dedicó su vida a defender los derechos de su pueblo y los recursos naturales de su territorio.

Su lucha más conocida fue contra la represa hidroeléctrica Agua Zarca, que se quería construir en el río Gualcarque. Para el pueblo lenca ese río es sagrado, y Berta encabezó la resistencia para protegerlo. Con esa lucha dejó claro que los megaproyectos no solo afectan la tierra, también afectan la vida espiritual de las comunidades y su derecho a decidir sobre su propio territorio.

En 2015 recibió el Premio Medioambiental Goldman, el reconocimiento internacional más importante para quienes defienden el medio ambiente. Un año después, en 2016, fue asesinada por esa misma lucha. Aun así, su voz no se apagó. Su frase «¡Despertemos, humanidad! Ya no hay tiempo» sigue inspirando a movimientos sociales en todo el mundo.

## Jeanette Kawas: la protectora de los bosques y el mar

[foto imagenes/voces-jeanette-kawas.png | Blanca Jeanette Kawas Fernández, protectora de los ecosistemas costeros de Honduras.]

Blanca Jeanette Kawas Fernández nació en 1946 en una familia de ascendencia palestina, y dedicó su vida a defender el medio ambiente y a las comunidades garífunas y locales de la costa norte de Honduras. Fue fundadora de la Fundación para la Protección de Lancetilla, Punta Sal y Texiguat, conocida como PROLANSATE.

Se opuso con firmeza a los proyectos camaroneros y a la destrucción de los bosques nublados y los manglares de la península de Punta Sal. Fue asesinada en 1995, y su muerte dejó al descubierto lo peligroso que es defender el ambiente en Honduras.

Hoy esa zona lleva su nombre. El Parque Nacional Jeanette Kawas, antes conocido como Punta Sal, es una de las reservas más importantes del litoral atlántico hondureño, y cada vez que alguien lo nombra recuerda que cuidar la tierra también es defender la vida de los pueblos que la habitan.

Berta y Jeanette nos enseñan que la historia de los pueblos originarios y del territorio hondureño no solo se escribe en los libros de arqueología. También se escribe en las calles, en los ríos y en los bosques. Defender la naturaleza, como lo hicieron ellas, es defender la cultura, la identidad y el futuro de los pueblos de nuestro país.`,
    fuentes: [
      "Berta Cáceres (Premio Goldman): https://www.goldmanprize.org/recipient/berta-caceres/",
      "COPINH (Consejo Cívico de Organizaciones Populares e Indígenas de Honduras): https://copinh.org/",
      "Jeanette Kawas y la defensa ambiental: https://www.ecured.cu/Jeanette_Kawas",
      "Amnistía Internacional (Informes sobre Honduras): https://www.amnesty.org/",
    ],
  },
  {
    titulo: "Los Maya-Chortí: descendientes de la civilización maya en Honduras",
    fecha: "28 de noviembre de 2026",
    categoria: "Pueblos",
    autor: "Sahid Quevedo",
    imagen: "imagenes/maya-chorti.jpg",
    descripcionImagen: "Mujeres maya-chortí",
    resumen: "Un lazo directo entre la Honduras actual y la antigua civilización maya.",
    texto: `En el occidente de Honduras vive uno de los pueblos más ligados a la historia antigua de Centroamérica: los Chortís, también llamados Maya-Chortí. Son descendientes directos de los mayas, una de las civilizaciones más importantes de Mesoamérica, y su historia está unida a Copán, uno de los grandes centros políticos y culturales de ese mundo.

## Raíces mayas y herencia cultural

De la civilización maya salieron culturas como la de Copán, en Honduras, y Quiriguá, en Guatemala, junto con otras ciudades del sur del antiguo territorio maya. Los Chortís están muy relacionados con los mayas de Yucatán, Belice y Guatemala, y son el grupo que vive más al sur dentro de la familia maya.

Las investigaciones también muestran que tienen parentesco cultural y lingüístico con los chontales de Tabasco y los choles de Chiapas, en México. Eso confirma que forman parte de una red de pueblos que comparten un mismo origen.

## Población y territorio

Hoy los Chortís son unos 60,000 en total. Cerca de 8,000 viven en Honduras, en los departamentos de Copán, Ocotepeque, Cortés y Santa Bárbara. El resto vive en varios departamentos de Guatemala.

Antes de la llegada de los españoles se organizaban en una confederación llamada Señorío o Reino de Payaquí. Su territorio iba del suroeste de Honduras al oriente de Guatemala y llegaba hasta el río Lempa, en El Salvador.

## Un pueblo nacido de la unión de culturas

El pueblo Chortí se formó con la unión de varios pueblos. Uno de los más importantes fueron los pipiles, que tenían mucha influencia en la región porque introdujeron el comercio. Pipiles y Chortís convivieron durante siglos, hasta que terminaron integrados en la cultura maya.

## El idioma ch'orti'

El ch'orti' es una lengua maya que viene del chol. Hoy la hablan sobre todo los Chortís de Guatemala, que la conservan casi intacta, aunque han tomado muchas palabras del español.

En Honduras la situación es muy distinta, el idioma está en peligro de desaparecer y solo lo habla un grupo pequeño de personas. Por eso los esfuerzos para rescatarlo y enseñarlo son urgentes.

## La resistencia frente a la Conquista

Los Chortís sufrieron algunos de los abusos mas grandes de la Conquista española. Fueron perseguidos, capturados, esclavizados y despojados de sus tierras. También los obligaron a abandonar su cultura y a aceptar otra que no querían.

El pueblo resistió bajo el mando del cacique Copán Galel, pero la lucha duró poco. Copán Galel fue derrotado, capturado y obligado a convertirse al catolicismo. Con todo esto se perdió gran parte de sus costumbres, creencias e idioma.

## Religión

Durante la Conquista, los sacerdotes chortís fueron eliminados poco a poco, y con ellos se fue la mayor parte de su religión antigua. Aun así, los sobrevivientes mantuvieron vivas muchas de sus creencias y rituales, mezclados con el catolicismo que les fue impuesto.

La adaptación fue más fácil porque las dos religiones tenían cosas en común: el bautismo, las peregrinaciones, la confesión, el uso de incienso, la idea del sacrificio y la devoción a la Virgen María. Una diferencia importante es el matrimonio, que los Chortís no viven como lo hacen los católicos. Hoy cada comunidad chortí tiene su propio santo patrón, al que venera y rinde culto.

## El pueblo Maya-Chortí hoy en día

Han pasado por siglos de despojo y por la pérdida de buena parte de su herencia, pero los Maya-Chortí siguen guardando su identidad. Son una minoría, pero su pueblo y su cultura siguen vivos, son un lazo directo entre la cultura actual y la antigua civilización maya.

[foto imagenes/maya-chorti.jpg]`,
    fuentes: [
      "Xplor Honduras. (s.f.). Grupo indígena Maya Chortí de Honduras. Recuperado el 28 de noviembre de 2026, de https://www.xplorhonduras.com/grupo-indigena-maya-chorti-de-honduras/",
    ],
  },
  {
    titulo: "Resistencia ancestral y justicia pendiente: la lucha del pueblo garífuna en Honduras",
    fecha: "",
    categoria: "Derechos humanos",
    autor: "Keren Noemy Henrriquez Castro",
    imagen: "imagenes/garifunas-portada-pescador.png",
    descripcionImagen: "Hombre garífuna lanzando agua en la orilla del mar",
    resumen: "Cuatro sentencias de la Corte Interamericana a su favor y ninguna cumplida.",
    texto: `La Corte Interamericana de Derechos Humanos le ha dado la razón al pueblo garífuna cuatro veces. Y cuatro veces el Estado de Honduras ha dejado esas sentencias sin cumplir. Así lo ha documentado Radio Progreso en su cobertura sobre las comunidades de la costa norte.

Los garífunas viven en las costas del Caribe hondureño desde hace más de dos siglos, desde antes de que Honduras existiera como república. Ahí echaron raíces, trabajaron la tierra y el mar, y levantaron una cultura que hoy es parte de la identidad de todo el país.

Pero esa vida está en peligro. Les quitan sus tierras, los amenazan y casi nadie paga por ello. Aunque la justicia internacional está de su lado, las comunidades siguen esperando que el Estado haga lo que le ordenaron.

## Rostros y costas del pueblo garífuna

[foto imagenes/garifunas-musicos-playa.jpg | Músicos y bailarines garífunas en la playa. Imagen: Wikipedia.]
[foto imagenes/garifunas-san-juan.jpg | San Juan, tierra ancestral. Imagen: Desinformémonos.]
[foto imagenes/garifunas-canoas-triunfo.jpg | Canoas en Triunfo de la Cruz. Imagen: Visita Atlántida.]

[foto imagenes/garifunas-punta.jpg | La punta, danza tradicional garífuna. Imagen: Honduras.com.]
[foto imagenes/garifunas-tambores.jpg | Tambores y vida comunitaria. Imagen: Cocotours.]
[foto imagenes/garifunas-baile.jpg | Baile y música en la comunidad. Imagen: El Estornudo.]

## Las tierras que les están quitando

Según Radio Progreso, las tierras ancestrales garífunas están bajo presión todo el tiempo, y no por una sola razón.

Por un lado están los hoteles, los proyectos inmobiliarios, el crecimiento de las ciudades y hasta algunos parques nacionales, que se han levantado sin preguntarle antes a las comunidades, como lo exige la ley. Por otro lado están las concesiones mineras y los grandes monocultivos, que avanzan poco a poco sobre tierras que son de todos.

A eso se suma un problema de papeles. Muchas comunidades tienen títulos colectivos, pero esos títulos nunca se respetaron en la práctica, y eso ha facilitado que sus terrenos se vendan o se entreguen de forma ilegal a otras personas. Y quienes se atreven a denunciarlo, tanto lideresas como líderes, terminan señalados, desplazados o atacados.

La violencia se repite una y otra vez. En los últimos veinte años ha habido amenazas, despojos, desapariciones y más de 50 personas asesinadas en estas comunidades, y casi nadie ha sido condenado por esos crímenes.

## Cuatro sentencias que siguen sin cumplirse

Como las instituciones de Honduras no respondieron, la Organización Fraternal Negra de Honduras (OFRANEH) llevó los casos al Sistema Interamericano. La Corte Interamericana de Derechos Humanos falló a favor de las comunidades en cuatro ocasiones, y el Estado no ha cumplido ninguna.

[foto imagenes/garifunas-esquema-comunidades.png | Ubicación de Triunfo de la Cruz, San Juan, Cayos Cochinos y Punta Piedra en la costa caribeña. Esquema ilustrativo, no está a escala.]

### Triunfo de la Cruz · 2015

La Corte dijo que Honduras no le aseguró a la comunidad la titulación ni los límites de sus tierras tradicionales. Más de diez años después las amenazas siguen, y en 2020 desaparecieron cuatro líderes de la comunidad. Hasta hoy nadie sabe dónde están.

### Punta Piedra · 2015

La Corte ordenó que le devolvieran a la comunidad las tierras que le habían quitado. Eso todavía no ha pasado, y tampoco se han cancelado las concesiones que se dieron sin consultarle.

### San Juan, Tela · 2023

La Corte declaró responsable al Estado por no proteger el territorio ancestral de San Juan y por violar derechos como la propiedad, la participación y la integridad de las personas. Tres años después, la comunidad sigue denunciando amenazas.

### Cayos Cochinos · 2026

Esta vez la lucha por la tierra llegó al mar. Según Radio Progreso, la sentencia marca un antes y un después porque reconoce que el mar también es territorio de una comunidad que vive de la pesca, y que de él depende su derecho a alimentarse.

### Punta Piedra: lo que dice el título y lo que se usa

| Punta Piedra | Hectáreas |
| Reconocidas en el título | 2.013 |
| En la práctica | Alrededor de 800 |

En 2024 Honduras creó una comisión para que se cumplieran las sentencias internacionales. Pero los reportajes muestran que la falta de dinero, los trámites, los conflictos por la tierra y los intereses económicos han frenado las reparaciones.

## Cultura, fe y defensa de la vida

Para Radio Progreso, acompañar al pueblo garífuna no es solo un gesto de solidaridad, también es una forma de defender la justicia y la democracia. El medio aclara que buscó la versión del Estado y de los promotores turísticos, pero nunca le respondieron.

“La tierra es nuestra madre y el mar es nuestro padre”, dice un líder comunitario citado por Radio Progreso.

Al final, defender la tierra y la cultura garífuna es defender la memoria de toda Honduras, y recordarle al país la deuda que todavía tiene con la justicia.`,
    fuentes: [
      "Radio Progreso. Especial multimedia: Wuamua Le: una deuda ancestral de Honduras con el pueblo garífuna. https://garifunas.radioprogresohn.net/",
      "Radio Progreso. Editorial Nuestra Palabra: Garífunas. https://www.radioprogresohn.net/np/garifunas/",
      "Radio Progreso. Reportaje: Cuatro sentencias sin cumplir y una deuda ancestral de Honduras con el pueblo garífuna (12 de octubre de 2026). https://www.radioprogresohn.net/noticias-nacionales/cuatro-sentencias-sin-cumplir-y-una-deuda-ancestral-de-honduras-con-el-pueblo-garifuna/",
      "Radio Progreso. Reportaje: San Juan, una sentencia que no protege de la violencia y la usurpación de las tierras garífunas. https://www.radioprogresohn.net/aplicacion-movil/san-juan-una-sentencia-que-no-protege-de-la-violencia-y-la-usurpacion-de-las-tierras-garifunas/",
    ],
  },
  {
    titulo: "Punta garífuna: el ritmo que guarda la memoria de un pueblo",
    fecha: "",
    categoria: "Cultura",
    autor: "Karla Gabriela Martienz Fuentes",
    imagen: "imagenes/punta-bailarinas.jpg",
    descripcionImagen: "Bailarinas garífunas con vestidos verdes bailando punta",
    resumen: "Detrás de «Sopa de Caracol» está la historia de un pueblo que cruzó el mar y mantuvo viva su identidad.",
    texto: `Suena en septiembre, en las playas y en las fiestas. Pero «Sopa de Caracol» es mucho más que una canción para bailar. Detrás de ella está la historia de un pueblo que cruzó el mar, perdió su tierra y encontró en su cultura la forma de seguir siendo quien es.

Hay canciones que ya son parte de nuestra vida. Da igual si estamos en las fiestas patrias de septiembre, en una reunión familiar o caminando por alguna playa hondureña, tarde o temprano suenan los primeros acordes de «Sopa de Caracol». Basta con eso para que todos reconozcan el ritmo y se pongan a cantar ese estribillo que, aunque casi nadie entiende, hemos repetido mil veces.

Pero esta canción tiene una historia que va mucho más allá de lo famosa que es. Su ritmo nos lleva a la cultura garífuna, una tradición que ha sobrevivido por siglos y que guarda en sus cantos, sus danzas y su lengua la memoria de todo un pueblo.

## Un pueblo que llegó del mar

Para entender lo que significa la punta, primero hay que conocer un poco a quienes la mantienen viva. El pueblo garífuna nació de la mezcla entre poblaciones africanas y pueblos originarios del Caribe. Por generaciones vivieron en la isla de San Vicente, hasta que los ingleses los expulsaron a finales del siglo XVIII.

Después de eso llegaron a las costas de Centroamérica. En Honduras se recuerda cada 12 de abril, la fecha en que los primeros garífunas llegaron a Punta Gorda, en Roatán, en 1797. Por eso, con el Decreto Legislativo 330-2002, abril se reconoció oficialmente como el Mes de la Herencia Africana. En 2026 se cumplen 229 años de aquella llegada, y las comunidades garífunas lo celebran con fiestas, música y actividades que mantienen viva su historia.

En lugares como Puerto Cortés, La Ceiba y Roatán, esas celebraciones son una oportunidad para conocer sus tradiciones de cerca, con danzas, cantos de los ancestros y representaciones del desembarco. Más que recordar una fecha, es compartir una herencia que también es parte de lo que somos como hondureños.

[foto imagenes/punta-celebracion-orilla.jpg | Celebración garífuna en la orilla del mar.]

[foto imagenes/punta-recreacion-llegada.jpg | Recreación de la llegada del pueblo garífuna por mar. Imagen: La Prensa, 2021.]

[foto imagenes/punta-gorda-celebracion.jpg | Celebración de la llegada del pueblo garífuna en Punta Gorda, Roatán. Imagen: Roatan Exclusive Tours, 2026.]

## Mucho más que un baile

Si alguna vez intentaste bailar punta, ya sabes que seguir el ritmo no es tan fácil como parece. El movimiento de las caderas, la energía de quienes bailan y la fuerza de los tambores hacen casi imposible quedarse quieto. Pero si solo nos quedamos con los pasos, dejamos fuera gran parte de lo que significa.

La danza tradicional está ligada a la vida social y espiritual de los garífunas. Aparece en las fiestas de la comunidad y en ceremonias relacionadas con la vida y la muerte, donde la música y el baile también sirven para reunirse y recordar. Una de sus expresiones más conocidas es el banguidi, una palabra que se asocia con la danza y con celebrar la vida.

Su sonido es muy propio. Los tambores, sobre todo el garawoun, llevan buena parte del ritmo, acompañados de maracas y otros instrumentos tradicionales. En sus cantos, los garífunas hablan de la vida diaria, del amor, de su fe y de los problemas de su comunidad. También hay lugar para el humor y la crítica, porque la música no solo sirve para celebrar, también es una forma de decir lo que está pasando.

[foto imagenes/punta-tambores-tradicionales.jpg | Tambores tradicionales garífunas. Imagen: Centro de la Cultura Garífuna de Honduras, 2024.]

Además, la punta no es un espectáculo donde unos pocos bailan y los demás miran. El canto, los tambores y el baile se viven en grupo, y cada persona pone algo de su parte en esa conversación hecha música.

El mundo también lo ha reconocido. En 2001 la UNESCO declaró la lengua, la danza y la música garífunas Obra Maestra del Patrimonio Oral e Inmaterial de la Humanidad, y en 2008 las incluyó en la Lista Representativa del Patrimonio Cultural Inmaterial. Su valor está también en todo lo que se transmite de boca en boca, desde cómo sembrar y pescar hasta cómo construir y vivir en comunidad.

[foto imagenes/punta-bailarinas.jpg | Bailarinas ejecutando la danza punta. Imagen: Salsa Vida, 2026.]

[foto imagenes/punta-conmemoracion.png | Conmemoración de la llegada del pueblo garífuna a Honduras. Imagen: La Prensa, 2023.]

## La canción que llevó la punta al mundo

Con toda esa historia detrás, no es raro que la música garífuna haya encontrado la manera de llegar a más gente. Uno de los momentos más importantes fue en 1991, cuando la agrupación hondureña Banda Blanca hizo famosa «Sopa de Caracol», que terminó siendo un éxito internacional.

La canción mezclaba la música tradicional garífuna con un sonido más moderno y bailable, el punta rock. Entre el español y las frases en garífuna tenía algo muy suyo, y pronto se empezó a escuchar en varios países de América Latina.

Lo que no todos saben es que «Sopa de Caracol» no empezó con Banda Blanca. La canción nació de una composición del músico y escritor Hernán «Chico» Ramos, cuya nacionalidad cambia según la fuente que se lea. Después, Banda Blanca hizo su propia versión con nuevos arreglos, y la que se volvió famosa en todo el mundo quedó ligada a Juan Pompilio «Pilo» Tejeda y a la agrupación hondureña.

[foto imagenes/punta-banda-blanca-bbc.png | Banda Blanca llevó la punta más allá de las fronteras de Honduras en los años noventa. Imagen: BBC News Mundo, 2018.]

Y luego está ese estribillo que tantos hemos cantado sin pensar en lo que dice. No son palabras inventadas ni un inglés mal pronunciado, son frases en lengua garífuna. «Watanegui consup», «Luli ruami wanaga» y «Yupi pa ti, yupi pa mi» son parte de esa lengua que la canción llevó a otros rincones del mundo. Por lo general se interpretan como las ganas de compartir una sopa de caracol y seguir disfrutándola.

Así, millones de personas terminaron acercándose a una lengua y a una cultura gracias a una canción hecha para bailar.

## Una tradición que sigue encontrando su lugar

La punta no se quedó en el pasado. Con los años ha encontrado nuevas formas y ha tomado cosas del reggae, el hip hop y la música electrónica. Al mismo tiempo, muchas comunidades y artistas siguen trabajando para conservar la punta tradicional y enseñársela a los más jóvenes, en escuelas, festivales y celebraciones.

En 2025 la historia de «Sopa de Caracol» volvió a aparecer en los medios. Periódicos como El Tiempo y La Nación contaron otra vez el recorrido de la canción y entrevistaron a algunos de sus protagonistas. Después de tantos años, todavía hay historias que contar sobre ese éxito.

La próxima vez que suene «Sopa de Caracol», tal vez valga la pena pensarlo un momento antes de empezar a cantar. Detrás de ese ritmo hay una historia de destierro, resistencia y pertenencia. Es la historia de un pueblo que cruzó el mar y que, a pesar de todo, ha logrado conservar su lengua, sus costumbres y su identidad.

Así que sí, baila punta como quieras, disfruta la canción y déjate llevar por los tambores. Pero acuérdate también de dónde viene ese ritmo y de quienes lo han mantenido vivo, porque en cada canción va la memoria de todo un pueblo.`,
    fuentes: [
      "UNESCO. La lengua, la danza y la música de los garifunas. https://ich.unesco.org/es/RL/lengua-danza-y-musica-de-los-garifunas-00001",
      "UNESCO. Patrimonio vivo en América Latina y el Caribe. https://www.unesco.org/es/articles/patrimonio-vivo-en-america-latina-y-el-caribe-el-legado-cultural-de-nuestros-antepasados",
      "Honduras.com. ¿Cómo nació la punta hondureña? https://www.honduras.com/aprende/cultura/como-nacio-la-punta-hondurena-la-historia-del-ritmo-garifuna/",
      "BBC Mundo (2018). Qué significa realmente el estribillo de Sopa de Caracol. https://bbc.com/mundo/noticias-america-latina-44198683.lite",
      "La Prensa (2018). El verdadero origen de la canción hondureña Sopa de Caracol. https://www.laprensa.hn/espectaculos/cancion-sopa-caracol-banda-blanca-honduras-garifuna-pilo-tejeda-AELP1181089",
      "El Tiempo (2025). Creador de «Sopa de caracol» revela la verdad detrás de la letra. https://www.eltiempo.com/amp/cultura/gente/no-es-what-a-very-good-soup-creador-de-sopa-de-caracol-revela-la-verdad-detras-de-la-letra-3501687",
      "La Nación (2025). «Sopa de caracol»: luego de tres décadas, vocalista de Banda Blanca. https://www.nacion.com/viva/sopa-de-caracol-luego-de-tres-decadas-vocalista-de/JG4NRUZ4FBE6HJAFNV7WBS4MPM/story/",
      "El Heraldo (2014). Las recetas del éxito de «Sopa de caracol». https://www.elheraldo.hn/entretenimiento/las-recetas-del-exito-de-sopa-de-caracol-GKEH701351",
      "El Heraldo. 225 años cumple la etnia garífuna en Honduras. https://www.elheraldo.hn/honduras/225-etnia-garifuna-honduras-aniversario-HM7394018",
      "Tiempo.hn (2024). Garífunas realizan actividades por los 227 años de su llegada a Honduras. https://tiempo.hn/garifunas-actividades-227-anos-llegada-honduras",
      "Gladys Palmera. Sopa de caracol, Banda Blanca. https://gladyspalmera.com/coleccion/disco/26467/",
      "Wikipedia. Sopa de caracol. https://es.wikipedia.org/wiki/Sopa_de_caracol",
    ],
  },
  {
    titulo: "Lempira era lenca: las raíces del Señor de la Sierra",
    fecha: "",
    categoria: "Historia",
    autor: "Mayel Valentina Rodríguez Sarmiento",
    imagen: "imagenes/lempira-retrato.png",
    descripcionImagen: "Grabado del perfil de Lempira con una banda en la frente",
    resumen: "No era un indígena cualquiera. Era lenca, y eso cambia la forma en que recordamos su historia.",
    texto: `Casi todos crecimos escuchando que Lempira fue un cacique indígena que se enfrentó a los españoles. Lo vemos en el billete de un lempira y su nombre está en nuestra moneda y en un departamento. Pero pocas veces se dice algo clave para entenderlo: Lempira era lenca. No era un indígena cualquiera, pertenecía a un pueblo concreto, con su propia lengua, su territorio y su forma de ver el mundo. Y eso cambia la manera en que recordamos su historia.

## Un nombre que viene de la sierra

[foto imagenes/lempira-retrato.png | Retrato de Lempira, el «Señor de la Sierra». Imagen: Wikipedia.]

A principios del siglo XVI, los lencas eran el pueblo más grande del centro y el occidente de lo que hoy es Honduras. Vivían organizados en cacicazgos que se gobernaban por su cuenta, como Cerquín, Care, Potón y Guaquí, pero hablaban una misma lengua y compartían una forma de ver el mundo muy unida a las montañas.

Su propio nombre lo deja ver. En los documentos más antiguos aparece como «Elempira», y viene de dos palabras lencas: lempa, que quiere decir «señor», y era, que quiere decir «cerro» o «sierra». Así que Lempira era más que un nombre. Era un título, el «Señor de la Sierra».

## La guerra en los peñoles

Entre 1537 y 1538 la conquista avanzaba sobre el occidente, con Francisco de Montejo y Alonso de Cáceres al frente. Lempira logró algo que nadie había hecho antes. Unió a pueblos que por mucho tiempo habían sido rivales, como los cares y los cerquines, y juntó a cerca de treinta mil guerreros de unos doscientos pueblos lencas.

Para resistir se hicieron fuertes en los peñoles, cerros de roca volcánica muy difíciles de subir, como los de Cerquín, Congolón, Coyocutena y Piedra Parada. Desde ahí aguantaron más de seis meses de guerra, y pudieron hacerlo porque las comunidades de alrededor les mandaban comida de sus cosechas.

## Dos versiones de su muerte

Cómo terminó todo no está tan claro. Hay dos documentos de esa época que cuentan la historia de forma distinta.

| | Crónica de Antonio de Herrera (1601) | Probanza de Rodrigo Ruiz (1558) |
| Quién era | Cacique principal de la provincia de Cerquín. | Gran señor lenca, «Elempira», al mando de varios pueblos unidos. |
| Cómo murió | Lo mataron a traición con un arcabuz mientras negociaba. | Murió peleando cuerpo a cuerpo contra Rodrigo Ruiz. |
| Qué nos deja | Un símbolo de la resistencia frente a la traición de los españoles. | Un líder que peleó en primera fila y mantuvo unido a su pueblo. |

Sea cual sea la versión, las dos coinciden en lo más importante: Lempira fue un gran líder lenca que se enfrentó a la conquista.

## Los lencas siguen aquí

[foto imagenes/lempira-artesanas.webp | Artesanas con canastas y tejidos hechos a mano. Imagen: SDG Fund.]

Decir que Lempira era lenca también sirve para desmentir una idea que se repite mucho, la de que los pueblos indígenas de Honduras desaparecieron. No es así. Hoy los lencas son el pueblo originario más numeroso del país, y siguen guardando tradiciones como el Guancasco, un pacto de paz y amistad entre comunidades, la Compostura, sus rituales para pedir por la tierra y las cosechas, y la alfarería de las tierras altas.

Lempira no es solo una cara en un billete. Es parte de un pueblo que sigue vivo, y recordarlo como lenca también es reconocer a quienes todavía hoy llevan su herencia.`,
    fuentes: [
      "Chapman, A. (1985). Los hijos del copal y la candela: Ritos agrarios y tradición oral de los lencas de Honduras. UNAM.",
      "Herrera y Tordesillas, A. de (1601). Historia general de los hechos de los castellanos en las Islas y Tierra Firme del Mar Océano.",
      "Martínez Castillo, M. F. (1987). Los últimos días de Lempira y otros documentos. Editorial Universitaria (UNAH).",
      "Wikipedia. Lempira (Lenca ruler). Fuente de la imagen de Lempira. https://en.wikipedia.org/wiki/Lempira_%28Lenca_ruler%29",
      "SDG Fund. Fuente de la imagen de las artesanas. https://www.sdgfund.org/node/1466",
    ],
  },
  {
    titulo: "¿Cómo suena el tol? La lengua que se salvó en la Montaña de la Flor",
    fecha: "",
    categoria: "Pueblos",
    autor: "Ángel Daniel Munguía Andino",
    imagen: "imagenes/tolupan-hombre-grande.jpg",
    descripcionImagen: "Hombre tolupán con gorro rosado, apoyado en un bastón frente a una casa de techo de paja",
    resumen: "Seis vocales, sonidos que no existen en español y ningún pariente cercano. La lengua de los tolupanes sigue viva gracias a unas pocas familias que se escondieron en la montaña.",
    texto: `En las montañas de Francisco Morazán, lejos de las carreteras y del ruido de las ciudades, vive una comunidad que logró guardar algo que muchos pueblos ya perdieron: su idioma. Son los tolupanes, también llamados jicaques o xicaques, y su lengua se llama tol. Para quien la escucha por primera vez suena distinta a todo lo que conocemos, y para los lingüistas sigue siendo un misterio.

## Unas pocas familias que se fueron a la montaña

La mayoría de los tolupanes vive en el departamento de Yoro, pero ahí casi todos hablan solo español. La excepción es la Montaña de la Flor.

Su historia empezó a mediados del siglo XIX. Un pequeño grupo de familias dejó Yoro para escapar de los abusos y de la presión para que cambiaran sus costumbres. Según cuentan, eran apenas unas cuantas parejas. Se metieron en la montaña y se quedaron en un lugar tan apartado que casi nadie llegaba hasta ellos.

Ese aislamiento fue lo que salvó su lengua. Mientras en Yoro el tol se iba perdiendo, en la Montaña de la Flor los padres se lo siguieron enseñando a sus hijos, generación tras generación. Hoy cerca de 500 personas todavía lo hablan.

[foto imagenes/tolupan-hombre-grande.jpg | Hombre tolupán frente a su casa.]

Por esos mismos años, el padre Manuel de Jesús Subirana ayudó a los tolupanes de Yoro a conseguir, en 1864, títulos sobre sus tierras. Son papeles que todavía usan para defender su territorio.

## Así suena el tol

Escuchar el tol es muy distinto a escuchar el español. Lo primero que llama la atención son sus vocales. Nosotros tenemos cinco, pero el tol tiene seis. La sexta no existe en nuestro idioma: se dice con la lengua en medio de la boca, en un punto entre la «i» y la «u», como si la boca no terminara de decidirse por ninguna de las dos. Para escribirla usan la letra «ü».

Después están las consonantes. Algunas se parecen a las nuestras, pero salen con un pequeño soplo de aire, como cuando uno apaga una vela despacio. Para marcarlas se les agrega una «j», y así se escriben «pj» o «tj».

Otras se dicen cerrando la garganta por un instante, ese cortecito que hacemos sin darnos cuenta cuando decimos «oh, oh». Se marcan con un apóstrofo, como en «p'» o «t'». Por eso, una misma letra puede sonar de tres maneras distintas, y cada una cambia el sentido de lo que se dice.

Todo esto se puede leer porque en 1980 el Instituto Lingüístico de Verano organizó su alfabeto. Lo hicieron de forma fonética, es decir, cada letra representa un solo sonido. Si sabes cómo suena cada letra, puedes leer en voz alta cualquier palabra en tol aunque no entiendas lo que significa.

## Algunas palabras en tol

Para darse una idea de cómo suena, aquí van algunas palabras del día a día con su significado en español.

| Tol | Español |
| Nop | Maíz |
| Birichiczac | Culebra |
| Cabuyuc | Caballo |
| Juuchuy | Ardilla |
| Cocoy | Viejo |
| Torol | Mujer |
| Voypalvosis | Voy para la casa |
| Vicie | Carrizo |
| Junu | Ayote |
| Muchichic | Ratón |
| Shoyo | Perro |
| Mis | Gato |
| Huruve | Mapachín |
| Pus | Venado |
| Asumint | Que le vaya bien |
| Casimicacara | Tengo hambre |
| Chiricay | Arroz con frijoles |

## Una lengua sin parientes cercanos

Si el sonido del tol sorprende, su origen todavía más. No tiene nada que ver con el maya, el lenca ni con ninguna otra lengua de Honduras. Es la última que queda de una pequeña familia de lenguas llamada jicaque, que tuvo otra variante que ya desapareció.

Algunos lingüistas, como Joseph Greenberg y Morris Swadesh, pensaron que podría estar emparentado con lenguas de México y Estados Unidos, dentro de un grupo llamado hokano. Otros han visto posibles parecidos con el subtiaba de Nicaragua y el chontal de Oaxaca. Hasta hoy ninguna de esas ideas se ha podido comprobar.

## Lo que todavía falta por saber

Ha habido varios intentos por entender esta lengua. Se han descrito sus sonidos, se ha hecho un diccionario, se han escrito gramáticas y hasta se ha intentado reconstruir cómo se hablaba en sus inicios. La antropóloga Anne Chapman también recogió los mitos de los tolupanes y su forma de ver el mundo. Aun así, los especialistas reconocen que falta mucho por estudiar.

Defender su tierra y su lengua no ha sido fácil para los tolupanes, pero siguen organizados y orgullosos de quienes son. Su historia demuestra que a veces conservar un idioma también es conservar la memoria de todo un pueblo. Y en la Montaña de la Flor, esa memoria todavía suena en tol.`,
    fuentes: [
      "Xplor Honduras. Idioma tolupán. https://www.xplorhonduras.com/idioma-tolupan/",
      "Scribd. Informe de los tolupanes. https://www.scribd.com/doc/243610526/informe-de-los-tolupanes-docx",
      "Lenguas de Honduras. Pueblo tolupán. https://lenguasdehonduras.hn/pueblo-tolpan/",
    ],
  },
];
