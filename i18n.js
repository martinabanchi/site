(function () {
  const KEY = "site-lang";
  const originals = new WeakMap();

  const titles = {
    en: {
      home: "Martina Banchi",
      research: "Research · Martina Banchi",
      skiing: "Skiing · Martina Banchi",
      lessons: "Private Ski Instructor in Vialattea · Martina Banchi"
    },
    it: {
      home: "Martina Banchi",
      research: "Ricerca · Martina Banchi",
      skiing: "Sci · Martina Banchi",
      lessons: "Maestra di sci privata in Vialattea · Martina Banchi"
    },
    es: {
      home: "Martina Banchi",
      research: "Investigación · Martina Banchi",
      skiing: "Esquí · Martina Banchi",
      lessons: "Profesora particular de esquí en Vialattea · Martina Banchi"
    }
  };

  const descriptions = {
    en: "Private ski lessons in Vialattea with Martina Banchi, qualified alpine ski instructor and former international alpine ski racer. Personalised lessons in Sauze d'Oulx, Sestriere, Sansicario, Claviere and Montgenèvre. Available in English, Spanish and Italian.",
    it: "Lezioni private di sci in Vialattea con Martina Banchi, maestra di sci alpino qualificata ed ex atleta internazionale di sci alpino. Lezioni personalizzate a Sauze d'Oulx, Sestriere, Sansicario, Claviere e Montgenèvre. Disponibili in inglese, spagnolo e italiano.",
    es: "Clases particulares de esquí en Vialattea con Martina Banchi, profesora titulada de esquí alpino y ex esquiadora alpina internacional. Clases personalizadas en Sauze d'Oulx, Sestriere, Sansicario, Claviere y Montgenèvre. Disponibles en inglés, español e italiano."
  };

  const whatsapp = {
    en: "Hi Martina! I would like to enquire about private ski lessons in Vialattea.",
    it: "Ciao Martina! Vorrei informazioni sulle lezioni private di sci in Vialattea.",
    es: "¡Hola Martina! Me gustaría información sobre clases particulares de esquí en Vialattea."
  };

  const dict = {
    it: {
      "nav.home": "Home",
      "nav.research": "Ricerca",
      "nav.skiing": "Sci",
      "nav.lessons": "Lezioni di sci",
      "home.subtitle": "Fisica nucleare · Sci",
      "home.aboutBtn": "Chi sono",
      "home.aboutTitle": "Chi sono",
      "home.about": "Studentessa di fisica nucleare iscritta al Joint Master Degree Erasmus Mundus NucPhys. Maestra di sci ed ex atleta di sci alpino. Lezioni private: <a class=\"text-link\" href=\"ski-instructor-vialattea.html\">maestra di sci in Vialattea</a>.",
      "research.title": "Ricerca e progetti",
      "research.lead": "Una selezione di progetti e lavori scientifici. Da questa pagina puoi aprire direttamente ogni PDF o repository.",
      "research.plasma": "Fisica del plasma",
      "research.aaltoMeta": "Tirocinio di ricerca · Aalto University · Borsa FuseNet",
      "research.aaltoTitle": "Fisica dello scrape-off layer e diagnostica sintetica Balmer-α",
      "research.aaltoText": "Ricerca sulla fisica dello scrape-off layer (SOL) nella fusione a confinamento magnetico, sotto la supervisione del Prof. Mathias Groth, con il sostegno di una borsa FuseNet. Ho usato simulazioni SOLPS-ITER e sviluppato una diagnostica sintetica in Python per calcolare l’emissività Balmer-α del deuterio a partire dai coefficienti di emissività fotonica KT2, con integrazione lungo la linea di vista per l’emissione sul lato a basso campo (LFS), validata rispetto al Plasma Edge Synthetic Diagnostic Toolkit (PESDT).",
      "research.openPdf": "Apri PDF",
      "research.quantum": "Calcolo quantistico",
      "research.githubMeta": "Repository GitHub",
      "research.quboTitle": "Mappatura di circuiti quantistici su architetture modulari con QUBO",
      "research.quboText": "Implementazione computazionale di una formulazione Quadratic Unconstrained Binary Optimization (QUBO) per mappare circuiti quantistici su architetture quantistiche modulari. Usa il graph partitioning per dividere i circuiti in sottografi e ottimizzare l’assegnazione dei qubit tra i core di elaborazione, riducendo al minimo le costose comunicazioni tra core.",
      "research.openGithub": "Apri su GitHub",
      "research.pplnMeta": "Progetto · UPV · Valencia",
      "research.pplnTitle": "Progetto PPLN",
      "research.pplnText": "Progetto svolto durante il mio soggiorno all’Universitat Politècnica de València (UPV).",
      "research.nano": "Nanomateriali",
      "research.mcmMeta": "Articolo · UPV · Valencia",
      "research.mcmTitle": "Sintesi e caratterizzazione della silice mesoporosa MCM-41",
      "research.mcmText": "Sintesi della silice mesoporosa MCM-41 tramite idrolisi del TEOS in condizioni alcaline, con CTAB come agente strutturante, seguita da caratterizzazione strutturale e superficiale (XRD, adsorbimento di N<sub>2</sub>, TGA, HR-TEM/STEM, EDXS, FT-IR e potenziale &zeta;).",
      "research.experimental": "Fisica nucleare sperimentale",
      "research.anMeta": "Laboratorio avanzato · Laboratori Nazionali di Legnaro",
      "research.anTitle": "Calibrazione AN2000",
      "research.anText": "Calibrazione in energia dell’acceleratore AN2000 presso i Laboratori Nazionali di Legnaro tramite la reazione <sup>27</sup>Al(p, &gamma;)<sup>28</sup>Si.",
      "research.computational": "Metodi computazionali",
      "research.duffingMeta": "Progetto di metodi computazionali",
      "research.duffingTitle": "Modellizzazione di uno sciatore con l’oscillatore di Duffing",
      "research.duffingText": "Progetto computazionale in cui uno sciatore è modellizzato con l’oscillatore di Duffing, un sistema dinamico non lineare, per studiare il moto e la risposta del modello in condizioni diverse.",
      "research.beal": "Basic Experimental and Applied Laboratory",
      "research.labReport": "Relazione di laboratorio",
      "research.gamma": "Spettroscopia gamma",
      "research.alpha": "Spettroscopia alfa",
      "research.beta": "Spettroscopia della radiazione beta",
      "research.chain": "Calibrazione della catena elettronica nucleare",
      "research.compass": "Spettroscopia gamma con Compass",
      "research.detectors": "Segnale dei rivelatori nucleari",
      "skiing.title": "Sci",
      "skiing.lead": "Alcuni video di me sugli sci :)",
      "skiing.results": "Risultati da atleta",
      "skiing.r1": "183ª nel ranking mondiale di slalom (1ª lista punti FIS 2024/2025).",
      "skiing.r2": "Quattro partenze in Coppa Europa di slalom.",
      "skiing.r3": "1° posto ai Campionati Nazionali Universitari, gennaio 2024. <a class=\"text-link\" href=\"https://www.custorino.it/comunicati-stampa/martina-banchi-cus-torino-ingegneria-fisica-polito-e-oro-ai-63imi-campionati-nazionali-universitari-invernali-2024-a-bardonecchia/\" target=\"_blank\" rel=\"noopener\">Link</a>",
      "skiing.r4": "Membro del gruppo “Osservati” della squadra nazionale, stagioni 2020/2021 e 2023/2024.",
      "skiing.r5": "Membro della squadra regionale, stagioni 2020/2021, 2021/2022, 2022/2023 e 2023/2024.",
      "skiing.r6": "Membro della squadra di sci alpino alle FISU World University Games, gennaio 2025: 5° posto nel parallelo a squadre. <a class=\"text-link\" href=\"https://comitati.fisi.org/alpi-occidentali/blog/2025/01/20/universiadi-litalia-con-margherita-cecere-e-martina-banchi-fuori-ai-quarti-nel-parallelo-a-squadre-vinto-dalla-svezia/\" target=\"_blank\" rel=\"noopener\">Link</a>",
      "skiing.videoFallback": "Il browser non supporta il video.",
      "skiing.slalom": "Slalom",
      "skiing.giant": "Slalom gigante",
      "skiing.free": "Sci libero",
      "lessons.h1": "Maestra di sci privata in Vialattea",
      "lessons.lead": "Lezioni private personalizzate di sci, maestra di sci alpino qualificata ed ex atleta di sci alpino.",
      "lessons.intro": "Migliora la tua tecnica, acquisisci sicurezza e scopri il comprensorio sciistico della Vialattea con lezioni adattate al tuo livello individuale, ai tuoi obiettivi e alle tue preferenze.",
      "lessons.summary": "Tutti i livelli di sci · Lezioni a ore, mezza giornata e giornata intera · Inglese, spagnolo e italiano",
      "lessons.bookWa": "Prenota la tua lezione privata di sci su WhatsApp",
      "lessons.levelsTitle": "Lezioni di sci personalizzate per tutti i livelli",
      "lessons.levels1": "Che tu stia mettendo gli sci per la prima volta, voglia migliorare la tecnica o perfezionare le tue capacità di sci avanzato, adatto ogni lezione alle tue capacità individuali, ai tuoi obiettivi e al tuo ritmo di apprendimento.",
      "lessons.levels2": "Il mio approccio di insegnamento unisce le conoscenze tecniche acquisite durante la carriera agonistica di sci, la formazione professionale da maestra di sci, un feedback chiaro ed esercizi personalizzati.",
      "lessons.beginners": "<strong>Principianti:</strong> impara i fondamenti dello sci, sviluppa equilibrio e controllo e acquisisci sicurezza sulle piste.",
      "lessons.intermediate": "<strong>Sciatori intermedi:</strong> migliora le curve parallele, la tecnica di sci e la sicurezza su diversi tipi di terreno.",
      "lessons.advanced": "<strong>Sciatori avanzati:</strong> affina carving, precisione, equilibrio e rendimento complessivo nello sci.",
      "lessons.coaching": "<strong>Coaching tecnico:</strong> sviluppa le tue capacità con esercizi mirati e un feedback personalizzato ispirato alla mia esperienza agonistica.",
      "lessons.goal": "Il mio obiettivo è aiutarti a diventare uno sciatore più sicuro, capace e autonomo, rendendo piacevole il tempo in montagna.",
      "lessons.resortTitle": "Scegli la località sciistica",
      "lessons.resort1": "Offro lezioni private di sci in tutta la Vialattea, un comprensorio sciistico internazionale che collega località in Italia e in Francia.",
      "lessons.resort2": "Puoi scegliere la località che preferisci in base a dove alloggi, al tuo livello di sci e ai tuoi programmi di vacanza.",
      "lessons.france": "(Francia)",
      "lessons.meeting": "Possiamo fissare un punto d’incontro comodo nella località scelta. Nelle lezioni più lunghe possiamo anche esplorare diverse parti del comprensorio della Vialattea, in base al tuo livello di sci, alle condizioni della neve e alla disponibilità degli impianti.",
      "lessons.durationTitle": "Durata flessibile delle lezioni",
      "lessons.durationIntro": "Scegli la durata della lezione più adatta ai tuoi obiettivi, alle tue preferenze e al programma della vacanza.",
      "lessons.hourly": "<strong>Lezioni a ore:</strong> coaching personalizzato incentrato sullo sviluppo delle tue capacità e sul miglioramento di aspetti specifici della tecnica di sci.",
      "lessons.half": "<strong>Lezioni di mezza giornata:</strong> più tempo per esercitarsi, sviluppare la tecnica ed esplorare piste diverse al proprio ritmo.",
      "lessons.full": "<strong>Lezioni di giornata intera:</strong> trascorri un’intera giornata a sciare insieme, unendo coaching tecnico personalizzato e la possibilità di scoprire il comprensorio della Vialattea.",
      "lessons.multiday": "Puoi anche organizzare lezioni su più giorni, per un apprendimento più progressivo e costante durante tutta la vacanza sugli sci.",
      "lessons.tailored": "La durata della lezione e il programma della giornata possono essere adattati alle tue esigenze individuali.",
      "lessons.langTitle": "Lezioni in inglese, spagnolo e italiano",
      "lessons.langIntro": "Le lezioni private sono disponibili in:",
      "lessons.english": "Inglese",
      "lessons.spanish": "Spagnolo",
      "lessons.italian": "Italiano",
      "lessons.langNote": "Puoi scegliere la lingua di insegnamento che preferisci, per una comunicazione chiara, un feedback efficace e un apprendimento più comodo.",
      "lessons.aboutTitle": "Chi sono",
      "lessons.about1": "Sono Martina Banchi, maestra di sci alpino ed ex atleta internazionale.",
      "lessons.about2": "Ho completato la formazione professionale da maestra di sci alpino presso il <strong>Collegio Regionale Maestri di Sci del Veneto</strong>, in Italia.",
      "lessons.about3": "Durante tutta la mia carriera agonistica di sci, ho gareggiato a livello nazionale e internazionale, comprese le gare di Coppa Europa e i FISU World University Games.",
      "lessons.about4": "Ora porto questa esperienza nelle lezioni di sci, unendo il background agonistico a metodi di insegnamento professionali per aiutare sciatori di ogni livello a raggiungere i propri obiettivi personali.",
      "lessons.careerTitle": "Carriera agonistica di sci alpino e risultati",
      "lessons.c1": "<strong>183ª al mondo in slalom</strong> — prima lista punti FIS della stagione 2024/2025.",
      "lessons.c2": "<strong>Quattro partenze in Coppa Europa</strong> di slalom.",
      "lessons.c3": "<strong>1° posto ai Campionati Nazionali Universitari italiani</strong>, gennaio 2024. <a class=\"text-link\" href=\"https://www.custorino.it/comunicati-stampa/martina-banchi-cus-torino-ingegneria-fisica-polito-e-oro-ai-63imi-campionati-nazionali-universitari-invernali-2024-a-bardonecchia/\" target=\"_blank\" rel=\"noopener noreferrer\">Leggi l’articolo</a>.",
      "lessons.c4": "Membro del gruppo “Osservati” della squadra nazionale italiana nelle stagioni 2020/2021 e 2023/2024.",
      "lessons.c5": "Membro della squadra regionale di sci alpino dalla stagione 2020/2021 alla 2023/2024.",
      "lessons.c6": "<strong>5° posto nel parallelo a squadre alle FISU World University Games</strong>, gennaio 2025. <a class=\"text-link\" href=\"https://comitati.fisi.org/alpi-occidentali/blog/2025/01/20/universiadi-litalia-con-margherita-cecere-e-martina-banchi-fuori-ai-quarti-nel-parallelo-a-squadre-vinto-dalla-svezia/\" target=\"_blank\" rel=\"noopener noreferrer\">Leggi l’articolo</a>.",
      "lessons.moreSki": "Ecco alcuni video di me sugli sci",
      "lessons.bookTitle": "Disponibilità e prenotazione",
      "lessons.season": "Stagione invernale 2026/2027",
      "lessons.available": "Sono disponibile per lezioni private di sci nei seguenti periodi:",
      "lessons.period1": "27 dicembre 2026 – 12 gennaio 2027",
      "lessons.period2": "1 febbraio 2027 – 6 febbraio 2027",
      "lessons.contact": "Per prenotare una lezione o chiedere informazioni sulla disponibilità, contattami direttamente.",
      "lessons.tell": "Quando mi contatti, indicami:",
      "lessons.ask1": "La data o le date che preferisci",
      "lessons.ask2": "La località sciistica che preferisci",
      "lessons.ask3": "Il tuo livello attuale di sci",
      "lessons.ask4": "Il numero di partecipanti",
      "lessons.ask5": "La durata della lezione che preferisci",
      "lessons.ask6": "La lingua di insegnamento che preferisci",
      "lessons.arrange": "Potremo così organizzare una lezione adatta alle tue esigenze e ai tuoi obiettivi di sci.",
      "lessons.closing": "Ti aspetto sulle piste!"
    },
    es: {
      "nav.home": "Inicio",
      "nav.research": "Investigación",
      "nav.skiing": "Esquí",
      "nav.lessons": "Clases de esquí",
      "home.subtitle": "Física nuclear · Esquí",
      "home.aboutBtn": "Sobre mí",
      "home.aboutTitle": "Sobre mí",
      "home.about": "Estudiante de física nuclear inscrita en el Joint Master Degree Erasmus Mundus NucPhys. Profesora de esquí y ex esquiadora alpina. Clases particulares: <a class=\"text-link\" href=\"ski-instructor-vialattea.html\">profesora de esquí en Vialattea</a>.",
      "research.title": "Investigación y proyectos",
      "research.lead": "Una selección de proyectos y trabajos científicos. Desde esta página puedes abrir directamente cada PDF o repositorio.",
      "research.plasma": "Física del plasma",
      "research.aaltoMeta": "Prácticas de investigación · Aalto University · Beca FuseNet",
      "research.aaltoTitle": "Física del scrape-off layer y diagnóstico sintético Balmer-α",
      "research.aaltoText": "Investigación sobre la física del scrape-off layer (SOL) en la fusión por confinamiento magnético, bajo la supervisión del Prof. Mathias Groth y con el apoyo de una beca FuseNet. Utilicé simulaciones SOLPS-ITER y desarrollé un diagnóstico sintético en Python para calcular la emisividad Balmer-α del deuterio a partir de los coeficientes de emisividad fotónica KT2, con integración a lo largo de la línea de visión para la emisión en el lado de bajo campo (LFS), validada frente al Plasma Edge Synthetic Diagnostic Toolkit (PESDT).",
      "research.openPdf": "Abrir PDF",
      "research.quantum": "Computación cuántica",
      "research.githubMeta": "Repositorio de GitHub",
      "research.quboTitle": "Asignación de circuitos cuánticos a arquitecturas modulares con QUBO",
      "research.quboText": "Implementación computacional de una formulación Quadratic Unconstrained Binary Optimization (QUBO) para asignar circuitos cuánticos a arquitecturas cuánticas modulares. Utiliza partición de grafos para dividir los circuitos en subgrafos y optimizar la asignación de cúbits entre núcleos de procesamiento, minimizando las costosas comunicaciones entre núcleos.",
      "research.openGithub": "Abrir en GitHub",
      "research.pplnMeta": "Proyecto · UPV · Valencia",
      "research.pplnTitle": "Proyecto PPLN",
      "research.pplnText": "Proyecto realizado durante mi estancia en la Universitat Politècnica de València (UPV).",
      "research.nano": "Nanomateriales",
      "research.mcmMeta": "Artículo · UPV · Valencia",
      "research.mcmTitle": "Síntesis y caracterización de sílice mesoporosa MCM-41",
      "research.mcmText": "Síntesis de sílice mesoporosa MCM-41 mediante hidrólisis de TEOS en condiciones alcalinas, con CTAB como agente director de estructura, seguida de caracterización estructural y superficial (XRD, adsorción de N<sub>2</sub>, TGA, HR-TEM/STEM, EDXS, FT-IR y potencial &zeta;).",
      "research.experimental": "Física nuclear experimental",
      "research.anMeta": "Laboratorio avanzado · Laboratori Nazionali di Legnaro",
      "research.anTitle": "Calibración AN2000",
      "research.anText": "Calibración energética del acelerador AN2000 en los Laboratori Nazionali di Legnaro mediante la reacción <sup>27</sup>Al(p, &gamma;)<sup>28</sup>Si.",
      "research.computational": "Métodos computacionales",
      "research.duffingMeta": "Proyecto de métodos computacionales",
      "research.duffingTitle": "Modelización de un esquiador con el oscilador de Duffing",
      "research.duffingText": "Proyecto computacional en el que un esquiador se modeliza con el oscilador de Duffing, un sistema dinámico no lineal, para estudiar el movimiento y la respuesta del modelo en distintas condiciones.",
      "research.beal": "Basic Experimental and Applied Laboratory",
      "research.labReport": "Informe de laboratorio",
      "research.gamma": "Espectroscopía gamma",
      "research.alpha": "Espectroscopía alfa",
      "research.beta": "Espectroscopía de radiación beta",
      "research.chain": "Calibración de la cadena electrónica nuclear",
      "research.compass": "Espectroscopía gamma con Compass",
      "research.detectors": "Señal de detectores nucleares",
      "skiing.title": "Esquí",
      "skiing.lead": "Algunos vídeos míos esquiando :)",
      "skiing.results": "Resultados como atleta",
      "skiing.r1": "183.ª en el ranking mundial de eslalon (1.ª lista de puntos FIS 2024/2025).",
      "skiing.r2": "Cuatro salidas en Copa de Europa de eslalon.",
      "skiing.r3": "1.er puesto en los Campeonatos Nacionales Universitarios, enero de 2024. <a class=\"text-link\" href=\"https://www.custorino.it/comunicati-stampa/martina-banchi-cus-torino-ingegneria-fisica-polito-e-oro-ai-63imi-campionati-nazionali-universitari-invernali-2024-a-bardonecchia/\" target=\"_blank\" rel=\"noopener\">Enlace</a>",
      "skiing.r4": "Miembro del grupo “Osservati” del equipo nacional, temporadas 2020/2021 y 2023/2024.",
      "skiing.r5": "Miembro del equipo regional, temporadas 2020/2021, 2021/2022, 2022/2023 y 2023/2024.",
      "skiing.r6": "Miembro del equipo de esquí alpino en los FISU World University Games, enero de 2025: 5.º puesto en el paralelo por equipos. <a class=\"text-link\" href=\"https://comitati.fisi.org/alpi-occidentali/blog/2025/01/20/universiadi-litalia-con-margherita-cecere-e-martina-banchi-fuori-ai-quarti-nel-parallelo-a-squadre-vinto-dalla-svezia/\" target=\"_blank\" rel=\"noopener\">Enlace</a>",
      "skiing.videoFallback": "Tu navegador no admite el vídeo.",
      "skiing.slalom": "Eslalon",
      "skiing.giant": "Eslalon gigante",
      "skiing.free": "Esquí libre",
      "lessons.h1": "Profesora particular de esquí en Vialattea",
      "lessons.lead": "Clases particulares de esquí personalizadas, profesora titulada de esquí alpino y ex esquiadora alpina.",
      "lessons.intro": "Mejora tu técnica, gana confianza y descubre el dominio esquiable de Vialattea con clases adaptadas a tu nivel individual, tus objetivos y tus preferencias.",
      "lessons.summary": "Todos los niveles de esquí · Clases por horas, media jornada y jornada completa · Inglés, español e italiano",
      "lessons.bookWa": "Reserva tu clase particular de esquí por WhatsApp",
      "lessons.levelsTitle": "Clases de esquí personalizadas para todos los niveles",
      "lessons.levels1": "Tanto si te pones los esquís por primera vez como si quieres mejorar la técnica o perfeccionar tus habilidades de esquí avanzado, adapto cada clase a tu nivel individual, tus objetivos y tu ritmo de aprendizaje.",
      "lessons.levels2": "Mi enfoque de enseñanza combina los conocimientos técnicos adquiridos a lo largo de mi carrera de esquí de competición con la formación profesional como profesora de esquí, un feedback claro y ejercicios personalizados.",
      "lessons.beginners": "<strong>Principiantes:</strong> aprende los fundamentos del esquí, desarrolla el equilibrio y el control, y gana confianza en las pistas.",
      "lessons.intermediate": "<strong>Esquiadores intermedios:</strong> mejora los virajes en paralelo, la técnica de esquí y la confianza en distintos tipos de terreno.",
      "lessons.advanced": "<strong>Esquiadores avanzados:</strong> perfecciona el carving, la precisión, el equilibrio y el rendimiento general en el esquí.",
      "lessons.coaching": "<strong>Entrenamiento técnico:</strong> desarrolla tus habilidades con ejercicios específicos y un feedback personalizado inspirado en mi experiencia de competición.",
      "lessons.goal": "Mi objetivo es ayudarte a ser un esquiador más seguro, capaz e independiente, y a disfrutar del tiempo en la montaña.",
      "lessons.resortTitle": "Elige tu estación de esquí",
      "lessons.resort1": "Ofrezco clases particulares de esquí en toda Vialattea, un dominio esquiable internacional que conecta estaciones de Italia y Francia.",
      "lessons.resort2": "Puedes elegir el lugar que prefieras según dónde te alojes, tu nivel de esquí y tus planes de vacaciones.",
      "lessons.france": "(Francia)",
      "lessons.meeting": "Podemos quedar en un punto cómodo de la estación elegida. En las clases más largas también podemos explorar distintas partes del dominio esquiable de Vialattea, según tu nivel de esquí, las condiciones de la nieve y la disponibilidad de los remontes.",
      "lessons.durationTitle": "Duración flexible de las clases",
      "lessons.durationIntro": "Elige la duración de la clase que mejor se adapte a tus objetivos, tus preferencias y el programa de tus vacaciones.",
      "lessons.hourly": "<strong>Clases por horas:</strong> entrenamiento personalizado centrado en desarrollar tus habilidades y mejorar aspectos concretos de tu técnica de esquí.",
      "lessons.half": "<strong>Clases de media jornada:</strong> más tiempo para practicar, desarrollar la técnica y explorar distintas pistas a tu ritmo.",
      "lessons.full": "<strong>Clases de jornada completa:</strong> pasa un día entero esquiando juntos, combinando entrenamiento técnico personalizado con la oportunidad de descubrir el dominio esquiable de Vialattea.",
      "lessons.multiday": "También puedes organizar clases durante varios días, para un aprendizaje más progresivo y constante a lo largo de tus vacaciones de esquí.",
      "lessons.tailored": "La duración de la clase y el programa del día pueden adaptarse a tus necesidades individuales.",
      "lessons.langTitle": "Clases en inglés, español e italiano",
      "lessons.langIntro": "Las clases particulares están disponibles en:",
      "lessons.english": "Inglés",
      "lessons.spanish": "Español",
      "lessons.italian": "Italiano",
      "lessons.langNote": "Puedes elegir el idioma de enseñanza que prefieras para una comunicación clara, un feedback eficaz y un aprendizaje más cómodo.",
      "lessons.aboutTitle": "Sobre mí",
      "lessons.about1": "Soy Martina Banchi, profesora titulada de esquí alpino y ex esquiadora internacional.",
      "lessons.about2": "Completé mi formación profesional como profesora de esquí alpino en el <strong>Collegio Regionale Maestri di Sci del Veneto</strong>, en Italia.",
      "lessons.about3": "A lo largo de mi carrera de esquí de competición, participé a nivel nacional e internacional, incluidas las carreras de la Copa de Europa y los FISU World University Games.",
      "lessons.about4": "Ahora llevo esa experiencia a mis clases de esquí, combinando mi trayectoria de competición con métodos de enseñanza profesionales para ayudar a esquiadores de todos los niveles a alcanzar sus objetivos personales.",
      "lessons.careerTitle": "Carrera de competición de esquí alpino y resultados",
      "lessons.c1": "<strong>183.ª del mundo en eslalon</strong> — primera lista de puntos FIS de la temporada 2024/2025.",
      "lessons.c2": "<strong>Cuatro salidas en Copa de Europa</strong> de eslalon.",
      "lessons.c3": "<strong>1.er puesto en los Campeonatos Nacionales Universitarios italianos</strong>, enero de 2024. <a class=\"text-link\" href=\"https://www.custorino.it/comunicati-stampa/martina-banchi-cus-torino-ingegneria-fisica-polito-e-oro-ai-63imi-campionati-nazionali-universitari-invernali-2024-a-bardonecchia/\" target=\"_blank\" rel=\"noopener noreferrer\">Leer el artículo</a>.",
      "lessons.c4": "Miembro del grupo “Osservati” del equipo nacional italiano en las temporadas 2020/2021 y 2023/2024.",
      "lessons.c5": "Miembro del equipo regional de esquí alpino desde la temporada 2020/2021 hasta la 2023/2024.",
      "lessons.c6": "<strong>5.º puesto en el paralelo por equipos en los FISU World University Games</strong>, enero de 2025. <a class=\"text-link\" href=\"https://comitati.fisi.org/alpi-occidentali/blog/2025/01/20/universiadi-litalia-con-margherita-cecere-e-martina-banchi-fuori-ai-quarti-nel-parallelo-a-squadre-vinto-dalla-svezia/\" target=\"_blank\" rel=\"noopener noreferrer\">Leer el artículo</a>.",
      "lessons.moreSki": "Aquí hay algunos vídeos míos esquiando",
      "lessons.bookTitle": "Disponibilidad y reserva",
      "lessons.season": "Temporada de invierno 2026/2027",
      "lessons.available": "Estoy disponible para clases particulares de esquí en los siguientes periodos:",
      "lessons.period1": "27 de diciembre de 2026 – 12 de enero de 2027",
      "lessons.period2": "1 de febrero de 2027 – 6 de febrero de 2027",
      "lessons.contact": "Para reservar una clase o preguntar por disponibilidad, contáctame directamente.",
      "lessons.tell": "Cuando te pongas en contacto, indícame:",
      "lessons.ask1": "La fecha o las fechas que prefieres",
      "lessons.ask2": "La estación de esquí que prefieres",
      "lessons.ask3": "Tu nivel actual de esquí",
      "lessons.ask4": "El número de participantes",
      "lessons.ask5": "La duración de la clase que prefieres",
      "lessons.ask6": "El idioma de enseñanza que prefieres",
      "lessons.arrange": "Así podremos organizar una clase adaptada a tus necesidades y a tus objetivos de esquí.",
      "lessons.closing": "¡Te espero en las pistas!"
    }
  };

  function remember(el) {
    if (!originals.has(el)) originals.set(el, el.innerHTML);
  }

  function apply(lang) {
    if (lang !== "it" && lang !== "es") lang = "en";
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      remember(el);
      const key = el.getAttribute("data-i18n");
      const translated = lang === "en" ? null : dict[lang] && dict[lang][key];
      if (!translated) {
        el.innerHTML = originals.get(el);
      } else if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = translated;
      } else {
        el.textContent = translated;
      }
    });

    const page = document.body.getAttribute("data-page");
    if (page && titles[lang] && titles[lang][page]) document.title = titles[lang][page];

    const description = document.querySelector('meta[name="description"]');
    if (description && page === "lessons") description.setAttribute("content", descriptions[lang]);

    document.querySelectorAll(".lang-switch button").forEach(function (button) {
      const active = button.getAttribute("data-lang") === lang;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    ["whatsapp-book", "whatsapp-number"].forEach(function (id) {
      const link = document.getElementById(id);
      if (link) {
        link.href = "https://wa.me/393404203429?text=" + encodeURIComponent(whatsapp[lang]);
      }
    });

    try {
      localStorage.setItem(KEY, lang);
    } catch (error) {
      /* ignore private browsing restrictions */
    }
  }

  document.querySelectorAll(".lang-switch button").forEach(function (button) {
    button.addEventListener("click", function () {
      apply(button.getAttribute("data-lang"));
    });
  });

  let saved = "en";
  try {
    saved = localStorage.getItem(KEY) || "en";
  } catch (error) {
    saved = "en";
  }
  apply(saved);
})();
