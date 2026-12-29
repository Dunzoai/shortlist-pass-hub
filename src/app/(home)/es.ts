// Spanish for the home page ("/"): every English line on the page (text, placeholders, labels) mapped to its Spanish.
// Keys are the English exactly as it shows on the page (spaces collapsed, curly quotes kept), including the copy
// edits in page.tsx. A line missing here simply stays in English. The four hidden sections
// (boss, ctrl, build, keep) are not translated yet: add their lines here before turning them back on.
export const ES: Record<string, string> = {
  // Page
  "Shortlist Pass: hire Shorty, your digital coworker": "Shortlist Pass: contrata a Shorty, tu compañero de trabajo digital",

  // Hero
  "Sign in": "Entrar", // short on purpose: "Iniciar sesión" wraps the phone header
  "your digital coworker that": "tu compañero digital que",
  "answers 24/7": "contesta 24/7",
  "handles bookings": "maneja tus citas",
  "takes orders": "toma pedidos",
  "posts to your socials": "publica en tus redes",
  "texts your regulars": "les escribe a tus clientes",
  "sends financial reports": "manda reportes financieros",
  "writes blog posts": "escribe tu blog",
  "handles loyalty rewards": "maneja tus recompensas",
  "makes your life easier": "te hace la vida fácil",
  "Hire him free.": "Contrátalo gratis.",
  "What do you run?": "¿Qué negocio tienes?",
  "Business name": "Nombre del negocio",
  "Hire Shorty": "Contrata a Shorty",
  "See what he does ↓": "Mira lo que hace ↓",
  "Barbershop, food truck, salon...": "Barbería, food truck, salón...",

  // Video (hidden for now)
  "Built for the stuff you're too busy to do.": "Creado para lo que no te da tiempo de hacer.",
  "Hand Shorty a job and he handles the rest, from running your front desk and marketing your business to winning new customers and keeping your regulars coming back.":
    "Dale un trabajo a Shorty y él se encarga del resto, desde atender tu recepción y promocionar tu negocio hasta conseguir clientes nuevos y hacer que tus clientes fijos sigan volviendo.",
  "TIME CLOCK": "RELOJ DE ENTRADA",
  "Watch his first shift · 0:24": "Mira su primer turno · 0:24",
  "Shorty clocking in at a time clock": "Shorty marcando su entrada en el reloj",

  // App
  Prices: "Precios",
  Barbers: "Barberos",
  Cuts: "Cortes",
  Hours: "Horario",
  "EST. 2014 · CONWAY": "DESDE 2014 · CONWAY",
  "Hot towels. Straight razors.": "Toallas calientes. Navaja clásica.",
  Fade: "Degradado",
  "Beard trim": "Arreglo de barba",
  "Hot towel shave": "Afeitado con toalla caliente",
  "Book or order online": "Reserva o pide en línea",
  "Dre, Kai & Lou in today · till 7pm": "Dre, Kai y Lou hoy · hasta las 7pm",
  "Ask Shorty": "Pregúntale a Shorty",
  "for Inkwell Barbers": "de Inkwell Barbers",
  "Checking Dre's calendar...": "Revisando la agenda de Dre...",
  "When is Dre free for a cut?": "¿Cuándo tiene Dre tiempo para un corte?",
  "Dre's open today at 4:30 and 6:00. Want one?": "Dre tiene libre hoy a las 4:30 y a las 6:00. ¿Quieres una cita?",
  "Fade with Dre": "Degradado con Dre",
  "Today · 4:30 PM": "Hoy · 4:30 PM",
  "Book it": "Reservar",
  "Ask Shorty anything": "Pregúntale lo que sea",
  "Every business gets its own app, with Shorty built in.": "Cada negocio tiene su propia app, con Shorty adentro.",
  "It lives on your customers' phones and opens as a full website on desktop. Shorty answers anything about your business by chat, day or night, like":
    "Vive en los teléfonos de tus clientes y se abre como un sitio web completo en la computadora. Shorty contesta por chat cualquier pregunta sobre tu negocio, de día o de noche, como",
  "Is the pad thai nut-free?": "¿El pad thai es sin nueces?",
  or: "o",
  "He can book, take orders and check loyalty points right there in the chat.":
    "Puede agendar citas, tomar pedidos y revisar puntos de lealtad ahí mismo en el chat.",
  "Shorty, Posts": "Shorty, publicaciones",

  // Reach
  "Every customer is yours to bring back.": "Cada cliente es tuyo para hacerlo volver.",
  "Every order, booking and lead lands on your own text and email list, with their OK. Tell Shorty who to reach and he writes the message. You just hit send.":
    "Cada pedido, cita y contacto llega a tu propia lista de mensajes de texto y correo, con su permiso. Dile a Shorty a quién quieres llegar y él escribe el mensaje. Tú solo le das a enviar.",
  "Or try": "O prueba",
  "“Send my top 50 customers 15% off this weekend”": "“Mándales a mis 50 mejores clientes 15% de descuento este fin de semana”",
  "“Remind regulars who haven’t been back in 6 weeks”": "“Recuérdales a los clientes que no han vuelto en 6 semanas”",
  "Ordered at Jersey Gardens": "Pidió en Jersey Gardens",
  "and 209 more who ordered there": "y 209 más que pidieron ahí",
  "Tell everyone who’s ordered from us at Jersey Gardens we’ll be there tomorrow. Include my menu and turn preorders on.":
    "Avísales a todos los que nos han pedido en Jersey Gardens que mañana vamos a estar ahí. Incluye mi menú y activa los pedidos por adelantado.",
  "On it. Here’s the text. I’m adding everyone who ordered there.": "Listo. Aquí está el mensaje. Estoy agregando a todos los que pidieron ahí.",
  To: "Para",
  people: "personas",
  person: "persona",
  "Lemongrass Kitchen: We’re back at Jersey Gardens tomorrow, 11 to 3! See the menu and preorder: lemongrass.shortlistpass.com":
    "Lemongrass Kitchen: ¡Mañana volvemos a Jersey Gardens, de 11 a 3! Mira el menú y pide por adelantado: lemongrass.shortlistpass.com",
  "Menu attached": "Menú adjunto",
  "Preorders on": "Preventa activa",
  "Send to 212": "Enviar a 212",
  "Sent to 212": "Enviado a 212",
  Edit: "Editar",

  // ChatGPT and Claude
  Customers: "Los clientes",
  "find you": "te encuentran",
  in: "en",
  "ChatGPT and Claude": "ChatGPT y Claude",
  "too.": "también.",
  // The paragraph is two text nodes around the "Ask us" link (mailto), so each part has its own line.
  "When someone asks their AI for a fade near them or nut-free Thai food, it can find your business, with your real hours and prices. They tap through and book or order on your page, and it lands in your app like any other customer. Want to run your shop from ChatGPT or Claude?":
    "Cuando alguien le pide a su IA un degradado cerca o comida tailandesa sin nueces, puede encontrar tu negocio, con tu horario y tus precios reales. Tocan el enlace y agendan o piden en tu página, y llega a tu app como cualquier otro cliente. ¿Quieres manejar tu negocio desde ChatGPT o Claude?",
  "Ask us": "Pregúntanos",
  "People are asking": "La gente pregunta",
  "“Nut-free Thai near me?”": "“¿Comida tailandesa sin nueces cerca?”",
  "“Who’s open for brunch Sunday?”": "“¿Quién abre para brunch el domingo?”",
  "“Car detailing tomorrow?”": "“¿Detallado de auto para mañana?”",
  "ChatGPT or Claude": "ChatGPT o Claude",
  "Barber in Conway open around 4 today?": "¿Barbero en Conway abierto hoy como a las 4?",
  "Inkwell Barbers is open till 7 today. A fade is $35.": "Inkwell Barbers abre hoy hasta las 7. Un degradado cuesta $35.",
  "Conway · open till 7pm": "Conway · abierto hasta las 7pm",
  "Book on their page": "Agendar en su página",
  "via Shortlist Pass": "vía Shortlist Pass",
  "Ask anything": "Pregunta lo que sea",

  // Learns
  "He learns your business and speaks up.": "Aprende tu negocio y te avisa.",
  "Shorty watches what sells, who comes back and who's slipping away, then brings you ideas with the work already done. You just tap yes. Nothing goes out without your OK, unless you tell him it can.":
    "Shorty ve qué se vende, quién vuelve y quién se está alejando, y te trae ideas con el trabajo ya hecho. Tú solo dices que sí. Nada sale sin tu aprobación, a menos que le digas que puede.",
  "Your goals": "Tus metas",
  "This month": "Este mes",
  "Sell out Saturday's event": "Agotar todo en el evento del sábado",
  "Fill slow Tuesday afternoons": "Llenar las tardes flojas del martes",
  "Win back lapsed regulars": "Recuperar clientes que dejaron de venir",
  "Hit 100 reviews": "Llegar a 100 reseñas",
  "Ideas from Shorty": "Ideas de Shorty",
  "I can put the steak and cheese up top": "Puedo poner el steak and cheese hasta arriba",
  "It outsold the street corn 4 to 1 last time at Market Common. I'll move it to the top of Saturday's menu.":
    "La última vez en Market Common vendió 4 veces más que el elote. Lo pongo al principio del menú del sábado.",
  "I can fill Harbor Pointe tomorrow": "Puedo llenar Harbor Pointe mañana",
  "63 people have ordered from you there. I'll text them a 10% code and a preorder link.":
    "63 personas te han pedido ahí. Les mando por texto un código del 10% y un enlace para pedir por adelantado.",
  "I can bring John back in": "Puedo hacer que John vuelva",
  "He comes in every 4 weeks and it's been 5. I'll text him your open times.":
    "Viene cada 4 semanas y ya van 5. Le mando por texto tus horarios libres.",

  // Pricing + Hire Shorty
  "One flat price. No meter running.": "Un precio fijo. Sin taxímetro corriendo.",
  "Big-platform AI agents bill you by the message, so you find out what it cost when the bill shows up. Shorty is one flat monthly price, and you can start free.":
    "Los agentes de IA de las grandes plataformas te cobran por mensaje, así que te enteras de cuánto costó cuando llega la factura. Shorty es un solo precio fijo al mes, y puedes empezar gratis.",
  Free: "Gratis",
  "Start here": "Empieza aquí",
  "Shorty answers customers 24/7: menu, hours, location and questions":
    "Shorty atiende a tus clientes 24/7: menú, horario, ubicación y preguntas",
  "Your own app on their phones and a website on desktop": "Tu propia app en sus teléfonos y un sitio web en la computadora",
  "Customers can find you in ChatGPT and Claude": "Los clientes te encuentran en ChatGPT y Claude",
  Verified: "Verificado",
  "Run the business": "Maneja el negocio",
  "/month": "/mes",
  "Everything in Free": "Todo lo de Gratis",
  "Orders and preorders, paid to your own Stripe or Square": "Pedidos y preventas, pagados a tu propio Stripe o Square",
  "Booking on your calendar": "Citas en tu calendario",
  "Monthly reports on what's selling": "Reportes mensuales de lo que se vende",
  Communications: "Comunicaciones",
  "Bring them back": "Haz que vuelvan",
  "Social posts, scheduled or on autopilot": "Publicaciones en redes, programadas o en piloto automático",
  "DM and comment replies": "Respuestas a mensajes directos y comentarios",
  "Texts to the customers who matter": "Mensajes de texto a los clientes que importan",
  "Unlimited flyers": "Volantes ilimitados",
  "Cancel anytime. No contract. No setup fee.": "Cancela cuando quieras. Sin contrato. Sin costo de instalación.",
  "Fun fact:": "Dato curioso:",
  "ChatGPT and Claude already use Shortlist. They can find your business and start an order for your customer.":
    "ChatGPT y Claude ya usan Shortlist. Pueden encontrar tu negocio y empezar un pedido para tu cliente.",
  "Hire Shorty free.": "Contrata a Shorty gratis.",

  // Footer (added in page.tsx, not in the handoff)
  "For HOAs": "Para HOAs",
  "Food trucks": "Camiones de comida",
  "For brands": "Para marcas",
  Social: "Redes sociales",
  Digital: "Digital",
  Privacy: "Privacidad",
  Terms: "Términos",
  FAQ: "Preguntas",
  "© 2026 Shortlist Pass Company": "© 2026 Shortlist Pass Company",
};
