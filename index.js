class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome
    this.idade = idade
    this.tipo = tipo
  }

  atacar() {
    let ataque

    if (this.tipo === "mago") {
      ataque = "magia"
    } else if (this.tipo === "guerreiro") {
      ataque = "espada"
    } else if (this.tipo === "monge") {
      ataque = "artes marciais"
    } else if (this.tipo === "ninja") {
      ataque = "shuriken"
    } else {
      ataque = "um ataque desconhecido"
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`)
  }
}


const herois = [
  new Heroi("Arthur", 20, "mago"),
  new Heroi("Leon", 30, "guerreiro"),
  new Heroi("Kai", 25, "monge"),
  new Heroi("Ryu", 22, "ninja")
]

for (let heroi of herois) {
  heroi.atacar()
}