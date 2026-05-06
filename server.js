const express = require("express")

const app = express()
const puerto = 3000

app.use(express.text())

app.get("/", (req, res) => {
  res.send("Bienvenida comunidad. Este servidor Express fue creado para compartir información clara y promover la participación digital responsable.")
})

app.get("/campania", (req, res) => {
  res.send("Campaña: usemos la tecnología para fortalecer la convivencia digital, verificar la información y evitar la desinformación.")
})

app.get("/avisos", (req, res) => {
  res.send("Avisos comunitarios: antes de compartir una publicación, revisa la fuente, el contexto y la intención del mensaje.")
})

app.post("/propuestas", (req, res) => {
  const propuesta = req.body

  console.log("Propuesta recibida:")
  console.log(propuesta)

  res.send("La propuesta fue recibida correctamente por el servidor comunitario: " + propuesta)
})

app.use((req, res) => {
  res.status(404).send("Ruta no encontrada. Revisa la dirección solicitada.")
})

app.listen(puerto, () => {
  console.log("Servidor Express funcionando en http://localhost:3000")
  console.log("Rutas disponibles:")
  console.log("GET  /")
  console.log("GET  /campania")
  console.log("GET  /avisos")
  console.log("POST /propuestas")
})
