import './LoadingModal.scss';

interface LoadingModalProps {
	visible: boolean;
}

const LoadingModal: React.FC<LoadingModalProps> = ({ visible }) => {
	return (
		<div className={`loadingModal ${visible ? 'loadingModal--visible' : ''}`}>
			<div className='loadingModal_textWrapper'>
				<p>Ładowanie wyników</p>
				<div className='loader-dots'>
					<span></span>
					<span></span>
					<span></span>
				</div>
			</div>
		</div>
	);
};

export default LoadingModal;
