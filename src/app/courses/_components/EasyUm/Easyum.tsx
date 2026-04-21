import Image from 'next/image';
import styles from './styles.module.css';

export default function EasyUm() {
	return (
		<section className={styles.easyum}>
			<h2>
				Classes at <span className='accent'>{`\n`}EasyUm are:</span>
			</h2>
			<div className={styles.grid}>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/easyum/1.svg' alt='Feature image' width={250} height={163} />
					</div>
					<div className={styles.text}>
						<span>Flexible Schedule</span>
						<p>
							Class schedules are always coordinated within each group individually (after the 1st lesson). This could be
							2 weekday evenings from 19:00 to 21:00, or one weekday evening and Saturday afternoon.
						</p>
					</div>
				</div>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/easyum/2.svg' alt='Feature image' width={250} height={163} />
					</div>
					<div className={styles.text}>
						<span>Fast Communication</span>
						<p>
							A Telegram chat is created for each group for communication between classes with the group and
							instructor. The average instructor response time is 1 hour.
						</p>
					</div>
				</div>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/easyum/3.svg' alt='Feature image' width={250} height={163} />
					</div>
					<div className={styles.text}>
						<span>Employment Assistance</span>
						<p>
							The course program is designed so that you master a new profession from scratch and are ready for
							interviews.
						</p>
					</div>
				</div>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/easyum/4.svg' alt='Feature image' width={250} height={163} />
					</div>
					<div className={styles.text}>
						<span>Small Groups</span>
						<p>Each of our groups consists of 4-8 students. This ensures the highest quality and comfort of learning.</p>
					</div>
				</div>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/easyum/5.svg' alt='Feature image' width={250} height={163} />
					</div>
					<div className={styles.text}>
						<span>Course Duration</span>
						<p>
							You won't have to study for a year or more to get a new IT career. We have developed special course
							programs that allow you to master a profession in the shortest time possible and find that dream job.
						</p>
					</div>
				</div>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/easyum/6.svg' alt='Feature image' width={250} height={163} />
					</div>
					<div className={styles.text}>
						<span>Clear Structure</span>
						<p>
							The course is divided into modules, and modules into lessons. Each lesson combines theory with practice,
							without long introductions or filler.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
