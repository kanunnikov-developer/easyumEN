import styles from './styles.module.css';

export default function Statistics() {
	return (
		<section className={styles.statistics}>
			<h2>
				What are <span className='accent'>EasyUM IT courses?</span>
			</h2>
			<div className={styles.statistics__grid}>
				<div className={styles.statistics__item}>
					<img src='/main/statistics/1.png' alt='9 years of experience' />
				</div>
				<div className={styles.statistics__item}>
					<img src='/main/statistics/2.png' alt='5-7 months of training' />
				</div>
				<div className={styles.statistics__item}>
					<img src='/main/statistics/3.png' alt='Groups of 12 people' />
				</div>
				<div className={styles.statistics__item}>
					<img src='/main/statistics/4.png' alt='Help with your first job' />
				</div>
				<div className={styles.statistics__item}>
					<img src='/main/statistics/5.png' alt='Ready portfolio' />
				</div>
				<div className={styles.statistics__item}>
					<img src='/main/statistics/6.png' alt='Over a thousand graduates' />
				</div>
				<div className={styles.statistics__item}>
					<img src='/main/statistics/7.png' alt='In 11 cities across Russia' />
				</div>
				<div className={styles.statistics__item}>
					<img src='/main/statistics/8.png' alt='80% practice' />
				</div>
			</div>
		</section>
	);
}
