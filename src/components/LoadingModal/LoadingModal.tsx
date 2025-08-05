import './LoadingModal.scss';

interface LoadingModalProps {
	visible: boolean;
}

const LoadingModal: React.FC<LoadingModalProps> = ({ visible }) => {
	return (
		<div className={`loading-modal ${visible ? 'loading-modal--visible' : ''}`}>
			<div className='loading-modal_text-wrapper'>
				<p>Ładowanie wyników</p>
				<div className='loading-modal_loader-dots'>
					<span></span>
					<span></span>
					<span></span>
				</div>
			</div>
		</div>
	);
};

export default LoadingModal;
