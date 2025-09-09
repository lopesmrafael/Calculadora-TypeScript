import DataHora from "./DataHora.js";
import Tela from "./tela.js";
import Operacao from "./Operacao.js";
export default class CalculadoraControle {
    constructor(tela = new Tela(), operacao = new Operacao({
        onCalculado: (resultado) => this.tela.conteudo = resultado
    })) {
        this.tela = tela;
        this.operacao = operacao;
        new DataHora();
        this.eventosBotoes();
    }
    eventosBotoes() {
        document.querySelectorAll('#teclado button').forEach(elemento => {
            elemento.addEventListener('click', (evento) => {
                const target = evento.target;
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
                        this.adicionarOperador(target.dataset.valor);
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
            });
        });
    }
    porcentagem() {
        if (this.operacao.length > 0 && !isNaN(Number(this.operacao.ultimaPosicao))) {
            let valor = (Number(this.operacao.ultimaPosicao) / 100).toString();
            this.operacao.ultimaPosicao = valor;
            this.tela.conteudo = valor;
        }
    }
    adicionarVirgula() {
        if (isNaN(Number(this.operacao.ultimaPosicao))) {
            this.adicionarOperacao('0.');
        }
        else if (this.operacao.ultimaPosicao.toString().indexOf('.') === -1) {
            this.operacao.ultimaPosicao = this.operacao.ultimaPosicao.toString() + '.';
        }
        this.tela.conteudo = this.operacao.ultimaPosicao.toString();
    }
    desfazer() {
        if (this.operacao.length > 0) {
            this.operacao.length === 1 ? this.limparTela() : this.operacao.ultimaPosicao = '0';
            this.tela.conteudo = this.operacao.ultimaPosicao;
        }
    }
    limparTela() {
        this.operacao = new Operacao({
            onCalculado: (resultado) => this.tela.conteudo = resultado
        });
        this.tela.conteudo = '0';
    }
    calcular() {
        this.operacao.calcular();
    }
    adicionarOperacao(valor) {
        this.operacao.adicionar(valor);
        console.log(this.operacao.length);
    }
    adicionarNumero(numero) {
        if (isNaN(Number(this.operacao.ultimaPosicao))) {
            this.adicionarOperacao(numero.toString());
        }
        else {
            numero = Number(this.operacao.ultimaPosicao.toString() + numero.toString());
            this.operacao.ultimaPosicao = numero.toString();
        }
        this.tela.conteudo = numero.toString();
    }
    adicionarOperador(operador) {
        if (isNaN(Number(this.operacao.ultimaPosicao))) {
            this.operacao.ultimaPosicao = operador;
        }
        else {
            if (this.operacao.length === 0) {
                this.adicionarOperacao("0");
            }
            this.adicionarOperacao(operador);
        }
    }
}
//# sourceMappingURL=cauculadoraControle.js.map