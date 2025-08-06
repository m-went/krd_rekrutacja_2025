import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getTopDebts } from './getTopDebts';
import { mockDebts } from '../__mocks__/mockDebtsResponses';

describe('getTopDebts', () => {
	beforeEach(() => {
		vi.restoreAllMocks();
	});

	it('returns debts on success', async () => {
		const mockFetch = vi.fn().mockResolvedValue({
			json: vi.fn().mockResolvedValue(mockDebts),
		});
		global.fetch = mockFetch;

		const result = await getTopDebts();

		expect(result).toEqual(mockDebts);
		expect(mockFetch).toHaveBeenCalledWith('https://rekrutacja-webhosting-it.krd.pl/api/Recruitment/GetTopDebts');
	});

	it('throws formatted error when fetch fails with an Error object', async () => {
		const fetchError = new Error('Network error');
		global.fetch = vi.fn().mockRejectedValue(fetchError);

		await expect(getTopDebts()).rejects.toThrow('Błąd: Network error');
	});

	it('throws default message when fetch fails with non-Error', async () => {
		global.fetch = vi.fn().mockRejectedValue('unexpected string');

		await expect(getTopDebts()).rejects.toThrow('Błąd: Wystąpił nieoczekiwany błąd!');
	});
});
