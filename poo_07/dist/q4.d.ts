export declare class Clientes {
    private _id;
    private _nome;
    private _cpf;
    private _dataNascimento;
    private _contas;
    constructor(_id: number, _nome: string, _cpf: string, _dataNascimento: Date, _contas?: Conta[]);
    get nome(): string;
    get cpf(): string;
    get data_nasci(): Date;
    get contas(): Conta[];
}
export declare class Conta {
    dataAbertura: Date;
    private _id;
    private _numero;
    private _saldo;
    private _cliente;
    constructor(id: number, numero: string, saldo: number, dataAbertura: Date);
    get id(): number;
    get numero(): string;
    get saldo(): number;
    get cliente(): Clientes | null;
    set cliente(novo_cli: Clientes | null);
    depositar(valor: number): void;
    sacar(valor: number): void;
    transferir(contaDestino: Conta, valor: number): void;
    consultarSaldo(): number;
}
export declare class Contapoupanca extends Conta {
    dataAbertura: Date;
    private _taxaJuros;
    constructor(id: number, numero: string, saldo: number, dataAbertura: Date, taxa: number);
    get taxaJuros(): number;
    renderJuros(): void;
}
export declare class ContaImposto extends Conta {
    private _taxaimposto;
    constructor(id: number, numero: string, saldo: number, dataAbertura: Date, taxa: number);
    get taxaimposto(): number;
    sacar(valor: number): void;
}
export declare class Banco {
    private contas;
    clientes: Clientes[];
    constructor();
    get _contas(): Conta[];
    inserirContas(conta: Conta): void;
    consultar(numero: string): Conta | null;
    private consultarIndice;
    excluir(numero: string): void;
    depositar(numero: string, valor: number): void;
    sacar(id: string, valor: number): void;
    transferir(numOrigem: string, numDestino: string, valor: number): void;
    inserirCliente(cliente: Clientes): void;
    consultarPorcpf(cpf: string): Clientes | undefined;
    consultarPorNumero(numero: string): Conta | null;
    associarContaCliente(numeroConta: string, cpfCliente: string): void;
    atualizar(conta: Conta): void;
    trasferenciaMulti(numDestino: string[], valor: number, numOrigem: string): void;
    listarContasClientes(cpf: string): Conta[] | undefined;
    retornarQtdeContas(): number;
    retornarSaldo(): number;
    retornarMedia(): number;
    mudancaTitularidade(cpfNovoCliente: string, numeroConta: string): Conta | undefined;
    excluirCliente(numeroConta: string, cpf: string): Clientes[] | undefined;
    excluirConta(cpfCliente: string, numeroConta: string): Conta[] | undefined;
    listarSemCliente(): Conta[] | undefined;
    carregarDados(): void;
    renderJuros(numero: string): void;
    sacarImposto(numero: string, valor: number): void;
}
//# sourceMappingURL=q4.d.ts.map