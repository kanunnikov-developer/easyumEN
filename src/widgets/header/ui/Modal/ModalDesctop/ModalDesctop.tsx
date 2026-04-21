'use client';

import { useScrollLock } from '@/lib/hooks/useScrollLock';
import { cities } from '@/lib/cities';
import styles from './styles.module.css';
import { usePathname } from 'next/navigation';

interface Props {
	isOpen: boolean;
	onClose: () => void;
}

export default function ModalDesctop({ isOpen, onClose }: Props) {
	const pathname = usePathname(); // текущий путь
	useScrollLock(isOpen);
	if (!isOpen) return null;
	return (
		<div className={styles.overlay} onClick={onClose}>
			<div className={styles.modal} onClick={(e) => e.stopPropagation()}>
				<h2>Select a city:</h2>
				<div className={styles.gridCity}>
					<div className={styles.column}>
						<div className={styles.sumbolCity}>
							<p>N</p>
							<div className={styles.cities}>
								<a href={cities[0].href + `${pathname}`}>New York City</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
