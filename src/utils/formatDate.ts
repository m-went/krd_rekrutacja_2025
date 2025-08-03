export const formatDate = (isoDate: string) => {
	//YYYY-MM-DD

	const date = new Date(isoDate);

	const day = String(date.getDate()).padStart(2, '0');
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const year = date.getFullYear();

	const formatted = `${day}-${month}-${year}`;
	return formatted;
};
