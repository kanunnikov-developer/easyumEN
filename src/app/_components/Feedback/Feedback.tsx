import MainForm from '@/app/_form/MainForm/MainForm';
import styles from './styles.module.css';
import getRegion from '@/lib/getRegion';
import { Suspense } from 'react';

export default function Feedback() {
	return (
		<section className={styles.feedback}>
			<div className={styles.feedback__text}>
				<h2>Don't know which field to choose?</h2>
				<p>Leave a request for a free consultation {`\n`} and we will help you make the right choice</p>
				<img src='/main/formImage.svg' alt='Girl sitting on books reading' className={styles.image} />
			</div>
			<div className={styles.feedback__form}>
				<Suspense fallback={<MainForm city='Moscow' />}>
					<Wrapper />
				</Suspense>
			</div>
		</section>
	);
}

async function Wrapper() {
	const region = await getRegion();
	return <MainForm city={region?.city} />;
}
