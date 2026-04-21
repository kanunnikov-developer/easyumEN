'use client';

import { useState } from 'react';
import styles from './styles.module.css';

export default function Buttons() {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<>
			<button className={styles.button} onClick={() => setIsOpen(true)}>
				Terms
			</button>
			{isOpen && <Modal onClose={() => setIsOpen(false)} />}
		</>
	);
}

export function Modal({ onClose }: { onClose: () => void }) {
	return (
		<div className={styles.overlay} onClick={onClose}>
			<div className={styles.modal} onClick={(e) => e.stopPropagation()}>
				<h2 className={styles.text}>Promotion Terms</h2>
				<p className={styles.description}>
					1. The offer is open to anyone who registers and pays the full course fee between January 1 and December 31, 2025.{' '}
					<br />
					2. Buy any course and get 50% off a second one for yourself or a friend! <br />
					3. The offer is only valid for the purchase of a second course within 3 days of paying for the first one <br />
					4. The 50% discount applies to a course of equal or shorter duration <br />
					5. If a course of longer duration is purchased, the discount applies to a number of months equal to the first course
				</p>
				<button onClick={onClose} className={styles.close}>
					Close
				</button>
			</div>
		</div>
	);
}
