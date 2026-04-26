el proyecto actual usa Node.js para el backen y React para el fronted @README.md quiero habilitar test con jest en ambos proyectos; dime los pasos que edbe seguir

vamos a configurar el back siguiendo los pasos que me has indicado en el punto anterior; pideme confirmación a cada paso.

En lugar de actualizar el readme crea uno en especifico en la carpeta de test con la información imprescindible (solo el resumen con la información necesaria, no incluyas información superflua) El  objetivo es que un desarrollador nuevo tenga la visión general de lo que fue necesario para instalar y como se ejecutan. En este readme incluye: 1.- Pasos seguidos en la instalación (incluir fichero tal, actualizar entrada tal del ficher tal) 2.- pasos para lanzar los test. Si tienes alguna duda preguntame.

Actua como un programdor experto en Node.js y preparame un plan para la implementación de test unitarios en el proyecto backend; guiate para la funcionalidad en @README.md Por ahora solo vamos a abordar el backend. En el plan contempla las diversas funcionalidades del codigo ya implementado que se desea probar: servicios y capa de datos, validaciones de la información recibida, controladores y enrutadores. Dentro del plan también detalla las políticas de mock y fixtures que creas convenientes. Si tienes alguna duda preguntame

Contetación a las preguntas del modelo:

1.- en controladores por ahora vamos al enfoque API (más realista) 2.- para BD quieri un hibrido: unit con mock e integración con la BD existente; no es necesario crear una nueva BD con SQLLite ni otra de pruebas en Postgress; lo que si debe hacerse es dejar la base de datos como se encuantra al iniciar el test para que el test sea pepetible; ejemplo: alta de un registro con nombre Pepe; buscar a Pepe; eliminar a Pepe

Vamos a revisar los 4 puntos que has propuestos: Servicios, Subida de archivos, Modelos Prisma y Validaciones. Empezamos por los modelos prisma. Hya cuatro clases ts que podemos tratarla como un agregado; la entidad principal es Candidate. preparame una estrategia para generar los test de estas 4 clases; quiero el enfoque doble: test unitarios puros (con mock de entidades extarenas a la prueba) y un test que grabe en BD y que sea repetible

Vamos a implementar la suite 1: unit pusos empezando por Candidate.unit.test.ts. Usa jest para los test y crea el test en la carpeta src/tests/models implementa estos casos: save() sin id -> llama prisma.candidate.create con data correcto.
save() con id -> llama prisma.candidate.update con where.id.
Incluye arrays: mapea education -> educations.create, workExperience -> workExperiences.create, resumes -> resumes.create.
Omite campos undefined en candidateData.
Error P2025 en update -> mensaje de “registro no encontrado”.
Error de inicialización Prisma -> mensaje de conexión.
findOne(id) devuelve null si no existe y Candidate si existe.

quiero que cada test se pueda ejecutar con varios valores. Preparame en el caso de save sin id (alta) varios ejemplos además del existente@backend/src/tests/models/Candidate.unit.test.ts:28-55 y adapta la salida para que muestre el nombre del caso de test ejecutado. No modifiques otros it; solo este

vamos a limpiar el test; como podemos sacar los datos de prueba a un fisture o archivo de prueba para que el test siga siendo legible y no crezca con los datos de prueba


los siguientes pasosn son testear los dos servicios y el validdor. Empezamos por validador.ts crea una estructura para poder probar este componente; ten en cuenta que los casos de prueba deben poder extenderse facilmente para incluir nuevas validaciones tanto correctas como fallos con casos de error

