import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TableHead from './TableHead';
import type { PossibleSorter } from '../../../../../../interfaces';

const tableHeaders = [
	{ name: 'name' as PossibleSorter, translatedName: 'DŁUŻNIK' },
	{ name: 'value' as PossibleSorter, translatedName: 'KWOTA ZADŁUŻENIA' },
];

describe('TableHead', () => {
	it('renders all header buttons with translated names', () => {
		render(
			<table>
				<TableHead
					tableHeaders={tableHeaders}
					activeSorter={{ name: 'name', ascending: true }}
					changeSorter={vi.fn()}
				/>
			</table>
		);

		expect(screen.getByRole('button', { name: /dłużnik/i })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: /kwota zadłużenia/i })).toBeInTheDocument();
	});

	it('highlights the active sorter', () => {
		render(
			<table>
				<TableHead
					tableHeaders={tableHeaders}
					activeSorter={{ name: 'value', ascending: true }}
					changeSorter={vi.fn()}
				/>
			</table>
		);

		const activeButton = screen.getByRole('button', { name: /kwota zadłużenia/i });
		expect(activeButton.className).toMatch(/--active/);
	});

	it('toggle ascending to !ascending when clicking active sorter', () => {
		const changeSorter = vi.fn();
		const activeSorter = { name: 'name' as PossibleSorter, ascending: true };

		render(
			<table>
				<TableHead tableHeaders={tableHeaders} activeSorter={activeSorter} changeSorter={changeSorter} />
			</table>
		);

		const activeButton = screen.getByRole('button', { name: /dłużnik/i });
		fireEvent.click(activeButton);

		expect(changeSorter).toHaveBeenCalledWith('name', false);
	});

	it('sets ascending to true when clicking inactive sorter', () => {
		const changeSorter = vi.fn();
		const activeSorter = { name: 'name' as PossibleSorter, ascending: false };

		render(
			<table>
				<TableHead tableHeaders={tableHeaders} activeSorter={activeSorter} changeSorter={changeSorter} />
			</table>
		);

		const inactiveButton = screen.getByRole('button', { name: /kwota zadłużenia/i });
		fireEvent.click(inactiveButton);

		expect(changeSorter).toHaveBeenCalledWith('value', true);
	});
});
