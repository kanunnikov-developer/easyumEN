import getRegion from '@/lib/getRegion';
import styles from './styles.module.css';
import { Suspense } from 'react';
import cn from 'classnames';

interface Props {
	title: string;
	description_one: string;
	description_two: string;
	img: string;
	date: string;
	duration: string;
}

export default function Hero({ title, description_one, description_two, img, date, duration }: Props) {
	return (
		<section className={styles.hero}>
			<div className={styles.hero__row}>
				<div className={styles.hero__text}>
					<h1
						className={cn(
							title === 'QA Automation Testing (Java)' ||
								title === 'QA Automation Testing (Python)' ||
								title === 'Graphic Design' ||
								title === 'Social Media Promotion' ||
								title === 'Social Media Advertising'
								? styles.smallH1
								: '',
						)}
					>
						Course <span className='accent'>{title}</span>
					</h1>
					<p>
						{description_one} <br />
						<br />
						{description_two}
					</p>
				</div>

				<div className={styles.image}>
					<img src={`/courses/${img}`} alt='Main image' className={styles.img} />
				</div>

				<div className={styles.hero__information}>
					<div className={styles.hero__group_button}>
						<a href='#tariffs' className={cn(styles.hero__button, styles.hero__accent)}>
							Choose Plan
						</a>
						<a href='#program' className={styles.hero__button}>
							Course Program
						</a>
					</div>

					<div className={styles.hero__information_text}>
						<div className={styles.hero__date}>
							<p>Start Date</p>
							<span>{date}</span>
						</div>

						<div className={styles.hero__information_block}>
							<div className={styles.hero__duration}>
								<p>Duration</p>
								<span>{duration}</span>
							</div>

							<div className={styles.hero__city}>
								<p>City</p>
								<Suspense fallback={<span>Moscow</span>}>
									<WrapperCity />
								</Suspense>
							</div>
						</div>

						<div className={styles.hero__format}>
							<p>Format</p>
							<span>Online / Video Course / On-site</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

async function WrapperCity() {
	const region = await getRegion();
	return <span>{region?.city}</span>;
}
