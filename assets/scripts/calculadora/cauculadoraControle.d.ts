import Tela from "./tela.js";
import Operacao from "./Operacao.js";
export default class CalculadoraControle {
    private tela;
    private operacao;
    constructor(tela?: Tela, operacao?: Operacao);
    eventosBotoes(): void;
    porcentagem(): void;
    adicionarVirgula(): void;
    desfazer(): void;
    limparTela(): void;
    calcular(): void;
    adicionarOperacao(valor: string): void;
    adicionarNumero(numero: number): void;
    adicionarOperador(operador: string): void;
}
//# sourceMappingURL=cauculadoraControle.d.ts.map