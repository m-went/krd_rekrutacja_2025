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
							className={`debtsTable_tableHead ${
								header.name === activeSorter.name ? 'debtsTable_tableHead--active' : ''
							}`}
							onClick={() =>
								changeSorter(`${header.name}`, header.name === activeSorter.name ? !activeSorter.ascending : true)
							}
						>
							{header.translatedName}
							<span
								className={`debtsTable_arrowWrapper ${
									header.name !== activeSorter.name ? 'debtsTable_arrowWrapper--hidden' : ''
								}`}
							>
								<span
									className={`debtsTable_arrow ${
										!activeSorter.ascending && activeSorter.name === header.name ? 'debtsTable_arrow--rotated' : ''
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
