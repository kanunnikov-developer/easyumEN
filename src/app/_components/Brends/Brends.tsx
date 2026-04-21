import Image from 'next/image';
import styles from './styles.module.css';

export default function Brends() {
	return (
		<section className={styles.brends}>
			<div className={styles.brends__text}>
				<h2>
					Join the teams of <span className='accent'>famous IT brands</span>
				</h2>
				<p>
					EasyUM graduates secure positions in leading IT companies within an average of 2 months after graduation.
				</p>
			</div>

			<img src='/main/brends.png' alt='Brands' className={styles.img} />
		</section>
	);
}
