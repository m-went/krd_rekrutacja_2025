import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getFilteredDebts } from './getFilteredDebts';
import { mockDebts } from '../__mocks__/mockDebts';

describe('getFilteredDebts', () => {
	beforeEach(() => {
		vi.restoreAllMocks();
	});

	it('returns debts when fetch succeeds with ok response', async () => {
		const mockFetch = vi.fn().mockResolvedValue({
			ok: true,
			json: vi.fn().mockResolvedValue(mockDebts),
		});
		global.fetch = mockFetch;

		const phrase = 'Anna';
		const result = await getFilteredDebts({ phrase });

		expect(result).toEqual(mockDebts);
		expect(mockFetch).toHaveBeenCalledWith('https://rekrutacja-webhosting-it.krd.pl/api/Recruitment/GetFilteredDebts', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ phrase }),
		});
	});

	it('returns empty array when fetch responds with not ok', async () => {
		const mockFetch = vi.fn().mockResolvedValue({
			ok: false,
			json: vi.fn(),
		});
		global.fetch = mockFetch;

		const result = await getFilteredDebts({ phrase: 'anything' });

		expect(result).toEqual([]);
	});

	it('throws formatted error when fetch throws Error', async () => {
		const fetchError = new Error('Network error');
		global.fetch = vi.fn().mockRejectedValue(fetchError);

		await expect(getFilteredDebts({ phrase: 'test' })).rejects.toThrow('Błąd: Network error');
	});

	it('throws default message when fetch throws non-Error', async () => {
		global.fetch = vi.fn().mockRejectedValue('some random string');

		await expect(getFilteredDebts({ phrase: 'test' })).rejects.toThrow('Błąd: Wystąpił nieoczekiwany błąd!');
	});
});
