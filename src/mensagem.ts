export default class Mensagens {
    manual() {
        console.log(`\nInsira os números seguidos da operação desejada`)
        console.log(`Exemplo: 10 3 Multiplicacao`)
        console.log(`Para encerrar digite Sair`)
    }

    listarOpcoes() {
        console.log(`\nOperações disponíveis:`)
        console.log(`Somar, Subtrair, Multiplicar, Dividir, Potenciacao e Radiciacao`)
    }

    mensagemInicial = () => {
        console.log(`Bem vindo a Calculadora`)
    }
}