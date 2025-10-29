class Game{
    #username;
    #vida;
    #energia;
    #ki;
    constructor(username){
        this.username = username;
        this.vida = 1000;
        this.energia = 1000;
        this.ki = 1000
        this.mostrar_stats();

    }
    mostrar_stats(){
        console.log(`vida: ${this.#vida}`);
    }

    decremento_vida(){
        this.#vida = this.#vida -175 >= 0 ? this.#vida -175 : 0;
        this.mostrar_stats();
    }
    decremento_vidaespecial(){
        this.#vida = this.#vida -350 >= 0 ? this.#vida -350 : 0;
        this.mostrar_stats();
    }
   
    atk_basico(player,player){
        this.#energia = this.#energia -150 >= 0 ? this.#energia - 150 >= 0 : 0;
        this.#ki = this.#ki -200 >= 0 ? this.#ki -200 : 0;
        player.decremento_vida(player2);
    }

    atk_especial(player,player){
        this.#energia = this.#energia -350 >= 0 ? this.#energia - 350 >= 0 : 0;
        this.#ki = this.#ki -350 >= 0 ? this.#ki -350 : 0;
        player.decremento_vida();
        this.mostrar_stats(player2);
    }
}

let player1 = new Game("Goku");
let player2 = new Game("Vegeta");
player1.mostrar_stats();
player1.atk_basico(player2);
player2.atk_basico(player1);
player2.mostrar_stats();
