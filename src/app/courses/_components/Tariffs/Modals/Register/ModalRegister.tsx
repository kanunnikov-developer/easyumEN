'use client';

import { useScrollLock } from '@/lib/hooks/useScrollLock';
import styles from './styles.module.css';
import RegisterForm from '@/app/_form/_ModalForm/Register/RegisterForm';

interface Props {
	onClose: () => void;
	city: string | undefined;
	course: string;
	tariff: string;
	price: string | undefined;
	onSuccess: () => void;
}

export default function ModalRegister({ onClose, city, course, tariff, price, onSuccess }: Props) {
	useScrollLock(true);
	return (
		<div className={styles.overlay} onClick={onClose}>
			<div className={styles.modal} onClick={(e) => e.stopPropagation()}>
				<div className={styles.exit}>
					<button onClick={onClose} className={styles.button_img}>
						<img src='/icons/exit.svg' alt='Close' />
					</button>
				</div>
				<div className={styles.modal_text}>
					<h3>
						Course Application <br />"{course}"
					</h3>
					<p>Format: {tariff}</p>
				</div>
				<div className={styles.form}>
					<RegisterForm
						city={city}
						course={course}
						tariff={tariff}
						price={price}
						onSuccess={onSuccess}
						onClose={onClose}
					/>
				</div>
			</div>
		</div>
	);
}
