import type { PossibleSorter } from '../../../../../../interfaces';
import './TableHead.scss';

interface TableHeadProps {
	changeSorter: (newSorter: PossibleSorter, ascending: boolean) => void;
	activeSorter: {
		name: PossibleSorter;
		ascending: boolean;
	};
	tableHeaders: { translatedName: string; name: PossibleSorter }[];
}

const TableHead: React.FC<TableHeadProps> = ({ changeSorter, activeSorter, tableHeaders }) => {
	return (
		<thead>
			<tr>
				{tableHeaders.map((header) => (
					<th key={header.name}>
						<button
							className={`debts-table_table-head ${
								header.name === activeSorter.name ? 'debts-table_table-head--active' : ''
							}`}
							onClick={() =>
								changeSorter(`${header.name}`, header.name === activeSorter.name ? !activeSorter.ascending : true)
							}
						>
							{header.translatedName}
							<span
								className={`debts-table_arrow-wrapper ${
									header.name !== activeSorter.name ? 'debts-table_arrow-wrapper--hidden' : ''
								}`}
							>
								<span
									className={`debts-table_arrow ${
										!activeSorter.ascending && activeSorter.name === header.name ? 'debts-table_arrow--rotated' : ''
									}`}
								></span>
							</span>
						</button>
					</th>
				))}
			</tr>
		</thead>
	);
};

export default TableHead;
