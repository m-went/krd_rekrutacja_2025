import { describe, it, expect, vi, beforeEach, type Mock } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import HomePage from './HomePage';
import { getTopDebts } from '../../api/getTopDebts';
import type { Debt } from '../../interfaces';
import { getFilteredDebts } from '../../api/getFilteredDebts';
import userEvent from '@testing-library/user-event';
import { mockDebts } from '../../__mocks__/mockDebts';

vi.mock('../../api/getTopDebts');
vi.mock('../../api/getFilteredDebts');

describe('HomePage', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('loads top debts on mount', async () => {
		(getTopDebts as Mock).mockResolvedValue(mockDebts);

		render(<HomePage />);

		await waitFor(() => {
			expect(screen.getByText(/edward szulc \(test\)/i)).toBeInTheDocument();
			expect(screen.getByText(/grażyna mazur \(test\)/i)).toBeInTheDocument();
		});

		expect(getTopDebts).toHaveBeenCalledTimes(1);
	});

	it('shows loading modal when isLoading is true', async () => {
		let resolveFn: () => void;
		const promise = new Promise<Debt[]>((resolve) => {
			resolveFn = () => resolve(mockDebts);
		});
		(getTopDebts as Mock).mockReturnValue(promise);

		render(<HomePage />);

		expect(screen.getByText(/ładowanie wyników/i)).toBeInTheDocument();

		resolveFn!();

		await waitFor(() => {
			expect(screen.queryByText(/ładowanie wyników/i)).not.toBeInTheDocument();
		});
	});

	it('logs error message when getTopDebts throws error', async () => {
		const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
		(getTopDebts as Mock).mockRejectedValue(new Error('fail'));

		render(<HomePage />);

		await waitFor(() => {
			expect(consoleSpy).toHaveBeenCalledWith('Wystąpił błąd');
		});

		consoleSpy.mockRestore();
	});

	it('logs error message when getFilteredDebts throws error', async () => {
		const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
		(getTopDebts as Mock).mockResolvedValue(mockDebts);
		(getFilteredDebts as Mock).mockRejectedValue(new Error('fail'));

		render(<HomePage />);

		await waitFor(() => {
			expect(screen.queryByText(/ładowanie wyników/i)).not.toBeInTheDocument();
		});

		const input = screen.getByLabelText(/podaj nip lub nazwę dłużnika/i);
		await userEvent.type(input, 'Testowy Dłużnik');
		await userEvent.click(screen.getByRole('button', { name: /szukaj/i }));

		await waitFor(() => {
			expect(consoleSpy).toHaveBeenCalledWith('wystapił błąd');
		});

		consoleSpy.mockRestore();
	});

	it('calls findDebtor and updates debts on search', async () => {
		const filteredDebts = mockDebts;
		(getFilteredDebts as Mock).mockResolvedValue(filteredDebts);

		render(<HomePage />);

		await waitFor(() => {
			expect(screen.queryByText(/ładowanie wyników/i)).not.toBeInTheDocument();
		});

		const input = screen.getByLabelText(/podaj nip lub nazwę dłużnika/i);

		await userEvent.type(input, 'Edward Szulc (Test){enter}');
		await userEvent.click(screen.getByRole('button', { name: /szukaj/i }));

		expect(getFilteredDebts).toHaveBeenCalledWith({ phrase: 'Edward Szulc (Test)' });
	});
});
