import type { Debt } from '../interfaces';

export const getTopDebts = async (): Promise<Debt[]> => {
	try {
		const response = await fetch(`https://rekrutacja-webhosting-it.krd.pl/api/Recruitment/GetTopDebts`);
		const debts = await response.json();

		return debts;
	} catch (error) {
		const errorMessage = error instanceof Error ? error.message : 'Wystąpił nieoczekiwany błąd!';

		throw new Error(`Błąd: ${errorMessage}`);
	}
};
