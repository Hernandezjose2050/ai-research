const researchData = [
  {
    id: 1,
    title: "Redes Neuronales Transformer",
    summary: "Investigación sobre la arquitectura Transformer y su impacto en el procesamiento del lenguaje natural.",
    fullContent: `Las redes neuronales Transformer representan un avance revolutionary en el campo del procesamiento del lenguaje natural. Esta arquitectura, introducida en 2017 por Vaswani et al., ha demostrado capacidades extraordinarias en tareas como traducción automática, generación de texto y comprensión del lenguaje.

Los Transformers utilizan un mecanismo de atención llamado "self-attention" que permite al modelo pesar la relevancia de diferentes partes de la entrada simultáneamente, sin depender de secuencias recursivas.

## Aplicaciones Principales
- Modelos de lenguaje grande (GPT, BERT)
- Traducción automática neuronal
- Sistemas de recomendación
- Análisis de sentimiento

## Impacto en la Industria
Esta tecnología ha transformado radicalmente cómo las máquinas理解 y generan lenguaje humano, permitiendoChatbots más naturales y sistemas de búsqueda más sofisticados.`,
    author: "Dr. Ana García",
    date: "2024-03-10",
    category: "NLP",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
    readTime: "8 min"
  },
  {
    id: 2,
    title: "Aprendizaje por Refuerzo Profundo",
    summary: "Avances en Deep Q-Learning y su aplicación en sistemas autónomos.",
    fullContent: `El aprendizaje por refuerzo profundo combina redes neuronales profundas con algoritmos de aprendizaje por refuerzo, permitiendo a los agentes aprender decisiones óptimas en entornos complejos.

Deep Q-Network (DQN) fue un breakthrough que demostró que las redes neuronales pueden aprender a jugar videojuegos Atari a nivel humano, sin conocer las reglas del juego.

## Algoritmos Clave
- DQN (Deep Q-Network)
- Policy Gradient
- Actor-Critic
- PPO (Proximal Policy Optimization)

## Aplicaciones Robóticas
Los robots autónomos utilizan estas técnicas para aprender a navegar, manipular objetos y realizar tareas complejas en entornos no estructurados, desde almacenes hasta hogares.`,
    author: "Dr. Carlos Mendoza",
    date: "2024-02-28",
    category: "Reinforcement Learning",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800",
    readTime: "10 min"
  },
  {
    id: 3,
    title: "Visión por Computadora en Medicina",
    summary: "Aplicación de CNNs para el diagnóstico temprano de enfermedades.",
    fullContent: `Las redes neuronales convolucionales (CNN) están revolucionando el diagnóstico médico, permitiendo detectar enfermedades en etapas tempranas con precisión comparable o superior a la de especialistas humanos.

## Aplicaciones Clínicas
- Detección de cáncer en imágenes radiológicas
- Análisis de retinopatía diabética
- Identificación de enfermedades de piel
- Diagnóstico por tomografía computarizada

## Beneficios
La IA puede analizar miles de imágenes en segundos, reduciendo significativamente los tiempos de diagnóstico y permitiendo que los médicos se enfoquen en el tratamiento de pacientes.`,
    author: "Dra. María López",
    date: "2024-02-15",
    category: "Computer Vision",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
    readTime: "12 min"
  },
  {
    id: 4,
    title: "IA Generativa y Arte",
    summary: "Exploración de modelos generativos en la creación artística y diseño.",
    fullContent: `La IA generativa ha abierto nuevas fronteras en la creatividad artística, desde la generación de imágenes realistas hasta la composición musical y la escritura creativa.

## Tecnologías Clave
- GANs (Redes Adversarias Generativas)
- Modelos de difusión (Stable Diffusion, DALL-E)
- Modelos de lenguaje para escritura creativa

## El Futuro de la Creatividad
La IA no reemplaza a los artistas, sino que se convierte en una herramienta poderosa que amplifica la creatividad humana, permitiendo explorar nuevas formas de expresión artística.`,
    author: "Dr. Pablo Ruiz",
    date: "2024-01-20",
    category: "Generative AI",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
    readTime: "7 min"
  },
  {
    id: 5,
    title: "Ética en Inteligencia Artificial",
    summary: "Marco ético para el desarrollo responsable de sistemas de IA.",
    fullContent: `A medida que la IA se integra más en nuestra sociedad, surge la necesidad urgente de desarrollar marcos éticos robustos que guíen su desarrollo y despliegue.

## Principios Éticos Fundamentales
- **Fairness**: Sistemas libres de sesgos
- **Transparency**: Explicabilidad de decisiones
- **Privacy**: Protección de datos personales
- **Accountability**: Responsabilidad por errores

## Desafíos Actuales
Cómo garantizar que los sistemas de IA traten a todas las personas de manera justa, cómo proteger la privacidad en la era del big data, y cómo asignar responsabilidad cuando una IA comete un error son preguntas que la industria aún está resolviendo.`,
    author: "Dra. Elena Castro",
    date: "2024-01-05",
    category: "Ethics",
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800",
    readTime: "9 min"
  },
  {
    id: 6,
    title: "Robótica Cognitiva",
    summary: "Integración de IA en robots humanoides para tareas complejas.",
    fullContent: `La robótica cognitiva fusiona la inteligencia artificial con la robótica física, creando máquinas capaces de pensar, aprender y adaptarse a su entorno como los humanos.

## Avances Recientes
- Robots humanoides con equilibrio dinámico
- Manipulación fina de objetos
- Navegación en entornos complejos
- Interacción natural con humanos

## Aplicaciones Futuras
Desde asistentes domésticos hasta exploración espacial, los robots cognitivos prometen transformar múltiples industrias, trabajando junto a humanos en tareas peligrosas o repetitivas.`,
    author: "Dr. Juan Pérez",
    date: "2023-12-18",
    category: "Robotics",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800",
    readTime: "11 min"
  }
];

export default researchData;
