import LineaResultados from "./LineaResultados";
import { calculateInvestmentResults } from "../util/calculos";

interface DatosInversion {
    inversionInicial: number;
    inversionAnual: number;
    interes: number;
    duracion: number;
}

interface SalidaResultadosProps {
    datos: DatosInversion;
}

export default function SalidaResultados({
    datos,
}: SalidaResultadosProps) {
    const resultados = calculateInvestmentResults({ ...datos });

    return (
        <table id="result">
            <thead>
                <tr>
                    <th>Año</th>
                    <th>Total Invertido</th>
                    <th>Intereses anuales</th>
                    <th>Intereses Totales</th>
                    <th>Capital Invertido</th>
                </tr>
            </thead>
            <tbody>
                {resultados.map((resultado) => (
                    <LineaResultados
                        key={resultado.year}
                        dato={resultado}
                    />
                ))}
            </tbody>
        </table>
    );
}
