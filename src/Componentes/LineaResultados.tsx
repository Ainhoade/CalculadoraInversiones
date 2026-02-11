interface Resultado {
    year: number;
    investmentValue: number;
    interest: number;
    totalinterest: number;
    investmentCapital: number;
}

interface LineaResultadosProps {
    dato: Resultado;
}

export default function LineaResultados({ dato }: LineaResultadosProps) {
    return (
        <tr>
            <td>{dato.year}</td>
            <td>{dato.investmentValue}</td>
            <td>{dato.interest}</td>
            <td>{dato.totalinterest}</td>
            <td>{dato.investmentCapital}</td>
        </tr>
    );
}
