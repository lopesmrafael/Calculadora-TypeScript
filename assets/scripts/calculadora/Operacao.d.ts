interface OperacaoOpcoes {
    onCalculado: any;
}
export default class Operacao {
    private operacao;
    private onCalculado;
    constructor(opts: OperacaoOpcoes, operacao?: string[]);
    adicionar(valor: string): number;
    obterResultado(): string;
    calcular(): void;
    get ultimaPosicao(): string;
    set ultimaPosicao(valor: string);
    get length(): number;
}
export {};
//# sourceMappingURL=Operacao.d.ts.map