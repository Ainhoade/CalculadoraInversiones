interface DatosInversion {
    inversionInicial: number;
    inversionAnual: number;
    interes: number;
    duracion: number;
}

interface EntradaDatosProps {
    datos: DatosInversion;
    onCambioDatos: (dato: string, valor: number) => void;
}

import CuadroDatos from "./CuadroDatos";

export default function EntradaDatos({
    datos,
    onCambioDatos,
}: EntradaDatosProps) {
    return (
        <section id="user-input">
            <div className="input-group">
                <CuadroDatos
                    texto="Inversión inicial"
                    etiqueta="inversionInicial"
                    dato={datos.inversionInicial}
                    onDatoActualizado={onCambioDatos}
                />
                <CuadroDatos
                    texto="Inversión anual"
                    etiqueta="inversionAnual"
                    dato={datos.inversionAnual}
                    onDatoActualizado={onCambioDatos}
                />
            </div>

            <div className="input-group">
                <CuadroDatos
                    texto="Interés"
                    etiqueta="interes"
                    dato={datos.interes}
                    onDatoActualizado={onCambioDatos}
                />
                <CuadroDatos
                    texto="Duración"
                    etiqueta="duracion"
                    dato={datos.duracion}
                    onDatoActualizado={onCambioDatos}
                />
            </div>
        </section>
    );
}
