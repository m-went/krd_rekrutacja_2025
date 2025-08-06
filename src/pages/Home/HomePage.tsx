import { useEffect, useState } from 'react';
import { getTopDebts } from '../../api/getTopDebts';
import DebtsTable from './components/DebtsTable/DebtsTable';
import type { Debt } from '../../interfaces';
import { getFilteredDebts } from '../../api/getFilteredDebts';
import DebtorFinder from './components/DebtorFinder/DebtorFinder';
import './HomePage.scss';

const HomePage = () => {
	const [debts, setDebts] = useState<Debt[]>([]);
	const [isLoading, setIsLoading] = useState(true);

	const findDebtor = async (phrase: string) => {
		setIsLoading(true);
		try {
			const result = await getFilteredDebts({ phrase });
			setDebts(result);
		} catch {
			console.log('wystapił błąd');
		} finally {
			setIsLoading(false);
		}
	};

	const loadTopDebts = async () => {
		const debts = await getTopDebts();
		setDebts(debts);
	};

	useEffect(() => {
		const load = async () => {
			setIsLoading(true);
			try {
				await loadTopDebts();
			} catch {
				console.log('Wystąpił błąd');
			} finally {
				setIsLoading(false);
			}
		};

		load();
	}, []);

	return (
		<div className='home-page'>
			<DebtorFinder findDebtor={findDebtor} isLoading={isLoading} loadTopDebts={loadTopDebts} />
			<DebtsTable debtsList={debts} isLoading={isLoading} />
		</div>
	);
};

export default HomePage;
