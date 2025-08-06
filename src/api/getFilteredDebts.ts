import type { Debt } from '../interfaces';

export const getFilteredDebts = async (data: {
	phrase: string;
}): Promise<{ debts: Debt[] | undefined; status: 200 | 405 }> => {
	const { phrase } = data;
	try {
		const response = await fetch(`https://rekrutacja-webhosting-it.krd.pl/api/Recruitment/GetFilteredDebts`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ phrase }),
		});

		if (response.status === 405) {
			return { debts: undefined, status: 405 };
		}

		const debts = await response.json();

		return { debts, status: 200 };
	} catch (error) {
		const errorMessage = error instanceof Error ? error.message : 'Wystąpił nieoczekiwany błąd!';

		throw new Error(`Błąd: ${errorMessage}`);
	}
};
