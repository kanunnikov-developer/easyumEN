import styles from './styles.module.css';
import cn from 'classnames';

export default function WhyEasyum() {
	return (
		<section className={styles.section}>
			<div className={styles.section__row}>
				<h2>
					<span className='accent'>Why EasyUM</span> helps you learn a new profession and find that perfect job
				</h2>
				<div className={styles.stats}>
					<div className={styles.statsGrid}>
						<div className={styles.statItem}>
							<div className={styles.statNumber}>77</div>
							<div className={styles.statLabel}>cities for {`\n`} in-person learning</div>
						</div>

						<div className={cn(styles.statItem, styles.mobile)}>
							<div className={styles.statNumber}>05</div>
							<div className={styles.statLabel}>months average {`\n`} course duration</div>
						</div>

						<div className={styles.statItem}>
							<div className={styles.statNumber}>09</div>
							<div className={styles.statLabel}>years of experience {`\n`} in IT education</div>
						</div>

						<div className={cn(styles.statItem, styles.mobile)}>
							<div className={styles.statNumber}>26</div>
							<div className={styles.statLabel}>courses across {`\n`} all fields</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
