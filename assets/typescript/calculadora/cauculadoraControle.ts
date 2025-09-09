import DataHora from "./DataHora.js";
import Tela from "./tela.js";
import Operacao from "./Operacao.js";

export default class CalculadoraControle {
    constructor(
        private tela: Tela = new Tela(),
        private operacao = new Operacao({
            onCalculado: (resultado: string) => this.tela.conteudo = resultado
        })
    ) {
        new DataHora();
        this.eventosBotoes();
    }

    eventosBotoes(): void {
        document.querySelectorAll('#teclado button').forEach(elemento => {

            elemento.addEventListener('click', (evento: Event) => {
                const target = evento.target as HTMLButtonElement;

                switch (target.id) {
                    case "zero":
                    case "um":
                    case "dois":
                    case "tres":
                    case "quatro":
                    case "cinco":
                    case "seis":
                    case "sete":
                    case "oito":
                    case "nove":
                        this.adicionarNumero(Number(target.dataset.valor));
                        break;

                    case "adicao":
                    case "subtracao":
                    case "divisao":
                    case "multiplicacao":
                        this.adicionarOperador(target.dataset.valor as string);
                        break;

                    case "ponto":
                        this.adicionarVirgula();
                        break;

                    case "limpar":
                        this.limparTela();
                        break;

                    case "desfazer":
                        this.desfazer();
                        break;

                    case "porcentagem":
                        this.porcentagem();
                        break;

                    case "igual":
                        this.calcular();
                        break;
                }
            })

        });
    }

    porcentagem(): void {
        if (this.operacao.length > 0 && !isNaN(Number(this.operacao.ultimaPosicao))) {
            let valor = (Number(this.operacao.ultimaPosicao) / 100).toString();
            this.operacao.ultimaPosicao = valor;
            this.tela.conteudo = valor;
        }
    }

    adicionarVirgula(): void {
        if (isNaN(Number(this.operacao.ultimaPosicao))) {
            this.adicionarOperacao('0.');
        } else if (this.operacao.ultimaPosicao.toString().indexOf('.') === -1) {
            this.operacao.ultimaPosicao = this.operacao.ultimaPosicao.toString() + '.';
        }
        this.tela.conteudo = this.operacao.ultimaPosicao.toString();
    }

    desfazer(): void {
        if (this.operacao.length > 0) {
            this.operacao.length === 1 ? this.limparTela() : this.operacao.ultimaPosicao = '0';
            this.tela.conteudo = this.operacao.ultimaPosicao;
        }
    }

    limparTela(): void {
        this.operacao = new Operacao({
            onCalculado: (resultado: string) => this.tela.conteudo = resultado
        });
        this.tela.conteudo = '0';
    }

    calcular(): void {
        this.operacao.calcular();
    }

    adicionarOperacao(valor: string): void {
        this.operacao.adicionar(valor);

        console.log(this.operacao.length);
    }

    adicionarNumero(numero: number): void {

        if (isNaN(Number(this.operacao.ultimaPosicao))) {
            this.adicionarOperacao(numero.toString());
        } else {
            numero = Number(this.operacao.ultimaPosicao.toString() + numero.toString());

            this.operacao.ultimaPosicao = numero.toString();
        }

        this.tela.conteudo = numero.toString();

    }

    adicionarOperador(operador: string): void {
        if (isNaN(Number(this.operacao.ultimaPosicao))) {
            this.operacao.ultimaPosicao = operador;
        } else {

            if (this.operacao.length === 0) {
                this.adicionarOperacao("0");
            }

            this.adicionarOperacao(operador);
        }
    }

}