import { useState } from "react";
import Header from "./Componentes/Header";
import EntradaDatos from "./Componentes/EntradaDatos";
import SalidaResultados from "./Componentes/SalidaResultados";

interface DatosInversion {
  inversionInicial: number;
  inversionAnual: number;
  interes: number;
  duracion: number;
}

function App() {
  const datosIniciales: DatosInversion = {
    inversionInicial: 10000,
    inversionAnual: 300,
    interes: 5.5,
    duracion: 10,
  };

  const [datos, setDatos] = useState<DatosInversion>(datosIniciales);

  const actualizarDatos = (dato: string, valor: number) => {
    setDatos((prev) => ({
      ...prev,
      [dato]: valor,
    }));
  };

  return (
    <>
      <Header />
      <EntradaDatos
        datos={datos}
        onCambioDatos={actualizarDatos}
      />
      {datos.duracion > 0 && (
        <SalidaResultados datos={datos} />
      )}
    </>
  );
}

export default App;

