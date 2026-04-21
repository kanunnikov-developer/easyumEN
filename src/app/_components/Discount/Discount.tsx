import Image from 'next/image';
import styles from './styles.module.css';
import Link from 'next/link';
import Buttons from './ui/button';

export default function Discount() {
	return (
		<section className={styles.discount}>
			<div className={styles.image}>
				<Image src='/main/discount_2.svg' alt='Discount image' width={460} height={465} className={styles.img} />
			</div>
			<div className={styles.discount__text}>
				<p className={styles.discount__title}>
					Discount <span>-50%</span> {`\n`} on your second course!
				</p>
				<p className={styles.discount__description}>
					Buy any course and get 50% off a second one for yourself or a friend!
				</p>
				<div className={styles.buttons}>
					<Link href='/courses' className={styles.accent_button}>
						Choose a course
					</Link>
					<Buttons />
				</div>
			</div>
		</section>
	);
}
