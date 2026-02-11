interface CuadroDatosProps {
    texto: string;
    etiqueta: string;
    dato: number;
    onDatoActualizado: (etiqueta: string, valor: number) => void;
}

export default function CuadroDatos({
    texto,
    etiqueta,
    dato,
    onDatoActualizado,
}: CuadroDatosProps) {
    return (
        <p>
            <label htmlFor={etiqueta}>{texto}</label>
            <input
                type="number"
                required
                id={etiqueta}
                value={dato}
                onChange={(e) =>
                    onDatoActualizado(etiqueta, Number(e.target.value))
                }
            />
        </p>
    );
}
