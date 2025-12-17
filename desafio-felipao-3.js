class hero{
    constructor(nome, idade, tipo, ataque){
    this.nome = nome
    this.idade = idade
    this.tipo = tipo
    this.ataque = ataque

    }

    atacar(){
        console.log(`o ${this.tipo} atacou usando ${this.ataque}`)

    }

}

let heroMago = new hero("Mago Will", 23, "Mago", "Magia")
heroMago.atacar()

let heroGuerreiro = new hero("Guerreiro Mike", 24, "Guerreiro", "Espada")
heroGuerreiro.atacar()

let heroMonge = new hero("Monge Lucas", 25, "Monge", "Artes marciais")
heroMonge.atacar()

let heroNinja = new hero("Ninja Dustin", 26, "Ninja", "Shuriken")
heroNinja.atacar()


//se mago -> no ataque exibir (usou magia)
//se guerreiro -> no ataque exibir (usou espada)
//se monge -> no ataque exibir (usou artes marciais)
//se ninja -> no ataque exibir (usou shuriken)