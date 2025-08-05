import type { Debt } from '../interfaces';

export const getFilteredDebts = async (data: { phrase: string }): Promise<Debt[]> => {
	const { phrase } = data;

	try {
		const response = await fetch(`https://rekrutacja-webhosting-it.krd.pl/api/Recruitment/GetFilteredDebts`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ phrase }),
		});

		if (!response.ok) {
			return [];
		}

		const debts = await response.json();

		return debts;
	} catch (error) {
		const errorMessage = error instanceof Error ? error.message : 'Wystąpił nieoczekiwany błąd!';

		throw new Error(`Błąd: ${errorMessage}`);
	}
};
