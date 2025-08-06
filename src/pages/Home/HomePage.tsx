import { useEffect, useState } from 'react';
import { getTopDebts } from '../../api/getTopDebts';
import DebtsTable from './components/DebtsTable/DebtsTable';
import type { Debt } from '../../interfaces';
import { getFilteredDebts } from '../../api/getFilteredDebts';
import DebtorFinder from './components/DebtorFinder/DebtorFinder';
import './HomePage.scss';

const HomePage = () => {
	const [debts, setDebts] = useState<Debt[] | undefined>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [inputValue, setInputValue] = useState('');

	const findDebtor = async (phrase: string) => {
		setIsLoading(true);
		try {
			const result = await getFilteredDebts({ phrase });
			setDebts(result.status === 405 ? undefined : result.debts);
			return result;
		} catch {
			console.log('Wystąpił błąd podczas pobierania danych');
		} finally {
			setIsLoading(false);
		}
	};

	const loadTopDebts = async () => {
		setIsLoading(true);
		try {
			const debts = await getTopDebts();
			setDebts(debts);
		} catch {
			console.log('Wystąpił błąd podczas pobierania danych');
		} finally {
			setIsLoading(false);
		}
	};

	useEffect(() => {
		loadTopDebts();
	}, []);

	return (
		<div className='home-page'>
			<DebtorFinder
				findDebtor={findDebtor}
				isLoading={isLoading}
				loadTopDebts={loadTopDebts}
				inputValue={inputValue}
				setInputValue={setInputValue}
			/>
			<DebtsTable debtsList={debts} isLoading={isLoading} setInputValue={setInputValue} loadTopDebts={loadTopDebts} />
		</div>
	);
};

export default HomePage;
