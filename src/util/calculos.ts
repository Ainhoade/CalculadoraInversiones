interface CalculoInput {
  inversionInicial: number;
  inversionAnual: number;
  interes: number;
  duracion: number;
}

export interface Resultado {
  year: number;
  investmentValue: number;
  interest: number;
  totalinterest: number;
  investmentCapital: number;
}

export function calculateInvestmentResults({
  inversionInicial,
  inversionAnual,
  interes,
  duracion,
}: CalculoInput): Resultado[] {
  const annualData: Resultado[] = [];

  let investmentValue = inversionInicial;
  let investmentCapital = inversionInicial;
  let totalInterest = 0;

  for (let i = 0; i < duracion; i++) {
    const interestEarnedInYear = investmentValue * (interes / 100);
    investmentValue += interestEarnedInYear + inversionAnual;
    totalInterest += interestEarnedInYear;
    investmentCapital += inversionAnual;

    annualData.push({
      year: i + 1,
      investmentValue,
      interest: interestEarnedInYear,
      totalinterest: totalInterest,
      investmentCapital,
    });
  }

  return annualData;
}

export const formatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
