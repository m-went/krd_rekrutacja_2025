import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DebtorFinder from './DebtorFinder';

describe('DebtorFinder', () => {
	const setup = (overrides = {}) => {
		const findDebtor = vi.fn().mockResolvedValue(undefined);
		const loadTopDebts = vi.fn().mockResolvedValue(undefined);

		render(<DebtorFinder findDebtor={findDebtor} loadTopDebts={loadTopDebts} isLoading={false} {...overrides} />);

		return { findDebtor, loadTopDebts };
	};

	it('renders input and button', () => {
		setup();
		expect(screen.getByLabelText(/podaj nip lub nazwę dłużnika/i)).toBeInTheDocument();
		expect(screen.getByRole('button', { name: /szukaj/i })).toBeInTheDocument();
	});

	it('calls findDebtor with input value on submit', async () => {
		const user = userEvent.setup();
		const { findDebtor } = setup();

		const input = screen.getByLabelText(/podaj nip lub nazwę dłużnika/i);
		const button = screen.getByRole('button', { name: /szukaj/i });

		await user.type(input, 'Jan Kowalski');
		await user.click(button);

		expect(findDebtor).toHaveBeenCalledWith('Jan Kowalski');
	});

	it('calls loadTopDebts on submit when input is empty', async () => {
		const user = userEvent.setup();
		const { loadTopDebts } = setup();

		const button = screen.getByRole('button', { name: /szukaj/i });

		await user.click(button);

		expect(loadTopDebts).toHaveBeenCalled();
	});

	it('clears input and calls loadTopDebts when clear button is clicked', () => {
		const { loadTopDebts } = setup();

		const input = screen.getByLabelText(/podaj nip lub nazwę dłużnika/i) as HTMLInputElement;

		fireEvent.change(input, { target: { value: 'Test Debtor' } });
		expect(input.value).toBe('Test Debtor');

		const clearButton = screen.getByRole('button', { name: /clear input/i });
		fireEvent.click(clearButton);

		expect(loadTopDebts).toHaveBeenCalled();
		expect(input.value).toBe('');
	});

	it('disables input and button when isLoading is true', () => {
		setup({ isLoading: true });

		const input = screen.getByLabelText(/podaj nip lub nazwę dłużnika/i);
		const button = screen.getByRole('button', { name: /szukaj/i });

		expect(input).toBeDisabled();
		expect(button).toBeDisabled();
	});
});
