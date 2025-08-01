import { useEffect, useState } from 'react';
import { getTopDebts } from '../../api/getTopDebts';
import DebtsTable from '../../components/DebtsTable/DebtsTable';
import type { Debt } from '../../interfaces';
import DebtorFinder from '../../components/DebtorFinder/DebtorFinder';

const HomePage = () => {
	const [debts, setDebts] = useState<Debt[]>([]);

	useEffect(() => {
		const loadDebts = async () => {
			const debts = await getTopDebts();
			setDebts(debts);
		};

		loadDebts();
	}, []);

	return (
		<div>
			<DebtorFinder />
			<DebtsTable debtsList={debts} />
		</div>
	);
};

export default HomePage;
