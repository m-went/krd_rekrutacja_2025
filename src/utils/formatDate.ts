export const formatDate = (isoDate: string): string => {
	//YYYY-MM-DD

	const date = new Date(isoDate);

	if (isNaN(date.getTime())) {
		return 'BRAK DANYCH';
	}

	const day = String(date.getDate()).padStart(2, '0');
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const year = date.getFullYear();

	const formatted = `${day}-${month}-${year}`;
	return formatted;
};
