import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DebtorFinder from './DebtorFinder';
import type { SetStateAction } from 'react';

describe('DebtorFinder', () => {
	const setup = (overrides = {}) => {
		const findDebtor = vi.fn().mockResolvedValue(undefined);
		const loadTopDebts = vi.fn().mockResolvedValue(undefined);
		let inputValue = '';
		const setInputValue = vi.fn((val: SetStateAction<string>) => {
			inputValue = typeof val === 'function' ? val(inputValue) : val;
		});

		render(
			<DebtorFinder
				findDebtor={findDebtor}
				loadTopDebts={loadTopDebts}
				isLoading={false}
				inputValue={inputValue}
				setInputValue={setInputValue}
				{...overrides}
			/>
		);

		return { findDebtor, loadTopDebts };
	};

	it('renders input and button', () => {
		setup();
		expect(screen.getByLabelText(/podaj nip lub nazwę dłużnika/i)).toBeInTheDocument();
		expect(screen.getByRole('button', { name: /szukaj/i })).toBeInTheDocument();
	});

	it('calls loadTopDebts when inputValue is empty on submit', async () => {
		const findDebtor = vi.fn();
		const loadTopDebts = vi.fn();

		const setInputValue = vi.fn();

		render(
			<DebtorFinder
				findDebtor={findDebtor}
				loadTopDebts={loadTopDebts}
				isLoading={false}
				inputValue=''
				setInputValue={setInputValue}
			/>
		);

		const user = userEvent.setup();
		const button = screen.getByRole('button', { name: /szukaj/i });

		await user.click(button);

		expect(loadTopDebts).toHaveBeenCalled();
		expect(findDebtor).not.toHaveBeenCalled();
	});

	it('calls setInputValue("") and loadTopDebts when onClear is triggered', () => {
		const setInputValue = vi.fn();
		const loadTopDebts = vi.fn();
		const findDebtor = vi.fn();

		render(
			<DebtorFinder
				findDebtor={findDebtor}
				loadTopDebts={loadTopDebts}
				isLoading={false}
				inputValue='test'
				setInputValue={setInputValue}
			/>
		);

		const clearButton = screen.getByRole('button', { name: /clear input/i });

		fireEvent.click(clearButton);

		expect(setInputValue).toHaveBeenCalledWith('');
		expect(loadTopDebts).toHaveBeenCalled();
	});

	it('disables input and button when isLoading is true', () => {
		setup({ isLoading: true });

		const input = screen.getByLabelText(/podaj nip lub nazwę dłużnika/i);
		const button = screen.getByRole('button', { name: /szukaj/i });

		expect(input).toBeDisabled();
		expect(button).toBeDisabled();
	});
});
