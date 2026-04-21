import getRegion from '@/lib/getRegion';
import styles from './styles.module.css';
import Image from 'next/image';
import { Suspense } from 'react';

export default function FormatLearning() {
	return (
		<section className={styles.format}>
			<div className={styles.text}>
				<h2>
					Choose a <span className='accent'>{`\n`}Convenient Format</span>
				</h2>
				<p>
					You can study in an online group, take a video course with homework reviews, or study on-site in one of
					77 cities in Russia.
				</p>
			</div>
			<div className={styles.grid}>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/formatlearning/1.svg' alt='Format image' width={356} height={211} />
					</div>
					<div className={styles.card__text}>
						<p className={styles.card__title}>Online Group</p>
						<span>
							Online classes 2 times a week in the evening, on a set schedule, in a group of 12-20 people. Lifetime access to
							recordings.
						</span>
					</div>
				</div>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/formatlearning/2.svg' alt='Format image' width={356} height={211} />
					</div>
					<div className={styles.card__text}>
						<p className={styles.card__title}>Video Course</p>
						<span>
							Take the course at your own pace. Chat with a curator. Weekly online sessions to review practice and homework.
						</span>
					</div>
				</div>
				<div className={styles.card}>
					<div className={styles.image}>
						<Image src='/courses/ui/formatlearning/3.svg' alt='Format image' width={356} height={211} />
					</div>
					<div className={styles.card__text}>
						<div className={styles.card__city}>
							<p>On-site</p>
							<Suspense fallback={<span className={styles.city}>Moscow</span>}>
								<Wrapper />
							</Suspense>
						</div>
						<span>
							On-site classes 2 times a week in the evening, in a group of 6-12 people. Option to join classes online or
							watch the recording.
						</span>
					</div>
				</div>
			</div>
		</section>
	);
}

async function Wrapper() {
	const region = await getRegion();
	return <span className={styles.city}>{region?.city}</span>;
}
