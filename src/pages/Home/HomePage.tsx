import { useEffect, useState } from 'react';
import { getTopDebts } from '../../api/getTopDebts';
import DebtsTable from '../../components/DebtsTable/DebtsTable';
import type { Debt } from '../../interfaces';
import DebtorFinder from '../../components/DebtorFinder/DebtorFinder';
import { getFilteredDebts } from '../../api/getFilteredDebts';

const HomePage = () => {
	const [debts, setDebts] = useState<Debt[]>([]);

	const findDebtor = async (phrase: string) => {
		const result = await getFilteredDebts({ phrase });
		setDebts(result);
		return result;
	};

	useEffect(() => {
		const loadDebts = async () => {
			const debts = await getTopDebts();
			setDebts(debts);
		};

		loadDebts();
	}, []);

	return (
		<div>
			<DebtorFinder findDebtor={findDebtor} />
			<DebtsTable debtsList={debts} />
		</div>
	);
};

export default HomePage;
