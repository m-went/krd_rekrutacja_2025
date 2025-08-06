import type { Debt } from '../interfaces';

export const mockDebts: Debt[] = [
	{
		Address: 'ul. POW 64 50-312 Wrocław',
		Date: '2017-04-15T00:00:00',
		DocumentType: 'Faktura VAT',
		Id: 10,
		NIP: '1112223310',
		Name: 'Edward Szulc (Test)',
		Number: 'DI/KOSZT/P/94911',
		Price: 12300,
		Value: 10000,
	},
	{
		Address: 'ul. Kolejowa 15 50-312 Wrocław',
		Date: '2017-05-12T00:00:00',
		DocumentType: 'Inne',
		Id: 8,
		NIP: '1112223308',
		Name: 'Grażyna Mazur (Test)',
		Number: 'DI/PLUS/P/33758',
		Price: 2241,
		Value: 2000,
	},
];

export const mockSuccessResponse = {
	status: 200,
	debts: mockDebts,
};

export const mockErrorResponse = {
	status: 405,
	debts: undefined,
};
