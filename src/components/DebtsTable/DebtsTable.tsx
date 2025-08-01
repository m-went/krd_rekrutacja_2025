import { useState } from 'react';
import type { Debt } from '../../interfaces';
import './DebtsTable.scss';

interface DebtsTableProps {
	debtsList: Debt[];
}

const DebtsTable: React.FC<DebtsTableProps> = ({ debtsList }) => {
	const [tableHeadersState, setTableHeadersState] = useState<
		{ name: string; isSorterActive: boolean; sorting: 'asc' | 'desc' }[]
	>([
		{ name: 'DŁUŻNIK', isSorterActive: true, sorting: 'asc' },
		{ name: 'NIP', isSorterActive: false, sorting: 'asc' },
		{ name: 'KWOTA ZADŁUŻENIA', isSorterActive: false, sorting: 'asc' },
		{ name: 'DATA POWSTANIA ZOBOWIĄZANIA', isSorterActive: false, sorting: 'asc' },
	]);
	return (
		<table className='debtsTable'>
			<thead>
				<tr>
					{tableHeadersState.map((header) => (
						<td key={header.name}>
							<button className='tableHeader'>{header.name}</button>
						</td>
					))}
				</tr>
			</thead>
			<tbody>
				{debtsList.map((debt) => (
					<tr>
						<td>{debt.Name}</td>
						<td>{debt.NIP}</td>
						<td>{debt.Value}</td>
						<td>{debt.Date}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
};

export default DebtsTable;
