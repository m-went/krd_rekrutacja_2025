import { describe, expect, test } from 'vitest';
import { formatDate } from './formatDate';

describe('formatDate', () => {
	test('formats a valid ISO date string', () => {
		const result = formatDate('2025-08-06T00:00:00.000Z');
		expect(result).toBe('06-08-2025');
	});

	test('returns BRAK DANYCH  when passed an invalid date', () => {
		const result = formatDate('invalid-date');
		expect(result).toBe('BRAK DANYCH');
	});
});
