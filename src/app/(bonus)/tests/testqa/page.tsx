import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from './styles.module.css';
import TestForm from './ui/TestForm';
import SwiperBlock from '../english-level/ui/swiper/swipre';
import { Suspense } from 'react';
import Image from 'next/image';
import getRegion from '@/lib/getRegion';
import cn from 'classnames';
import TestQAForm from '@/app/_form/TestQAForm/TestQAForm';
import { Metadata } from 'next';
import { headers } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Test for Obtaining a Certificate in the Software Testing Course in ${city}`,
		description: `Final test taken by students to receive an EasyUM Academy certificate`,
		keywords: [
			'Tests for obtaining a certificate in the Software Testing course',
			'Online test for obtaining a certificate in the Software Testing course',
			'obtaining a certificate in the Software Testing course test',
		],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Test for Obtaining a Certificate in the Software Testing Course in ${city}`,
			description: `Final test taken by students to receive an EasyUM Academy certificate`,
			url: '/tests/testqa',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Test for obtaining a certificate in the Software Testing course in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/tests/testqa`,
		},
	};
}

export default function Page() {
	return (
		<div className={cn('container', styles.page)}>
			<div className={styles.header}>
				<Breadcrumbs />
				<h2>
					<span className='span-accent'>Final Test </span> for receiving the "Software Testing" certificate
				</h2>
				<div className={styles.form}>
					<TestForm />
				</div>
				<div className={styles.description}>
					<p>
						This test is the final stage of the Software Testing course and is designed to assess the level of mastery of the key knowledge and skills acquired during the training process. To successfully pass the test and receive a certificate, you must score at least 50 points. The maximum number of points you can earn is 100. If the result does not reach the required threshold, you will have to retake the test to obtain the certificate.
					</p>
				</div>
				<div className={styles.sertificate}>
					<h2>
						Didn't study with us but <span className='accent'>want a certificate?</span>
					</h2>
					<p>
						Do you want to formally confirm your software testing skills? Take an independent certification exam at our licensed school and receive a personalized certificate.
					</p>
				</div>

				<div className={styles.cards}>
					<h3>Ideal for:</h3>
					<div className={styles.gridcard}>
						<div className={styles.card}>
							<img src='/bonus/tests/testqa/icon1.svg' alt='Picture' />
							<div className={styles.cardtext}>
								<b>{`Specialists \n with experience`}</b>
								<p>If you have experience but no supporting document</p>
							</div>
						</div>
						<div className={styles.card}>
							<img src='/bonus/tests/testqa/icon2.svg' alt='Picture' />
							<div className={styles.cardtext}>
								<b>{`Testers`}</b>
								<p>If you want to test or refresh your knowledge on the topic</p>
							</div>
						</div>
						<div className={styles.card}>
							<img src='/bonus/tests/testqa/icon3.svg' alt='Picture' />
							<div className={styles.cardtext}>
								<b>{`Everyone who wants a certificate`}</b>
								<p>Add the certificate to your portfolio or resume</p>
							</div>
						</div>
					</div>
				</div>

				<div className={styles.cards}>
					<h3>
						<span className='accent'>Conditions for Obtaining</span> a certificate
					</h3>
					<div className={styles.gridcard}>
						<div className={styles.card2}>
							<h6>01</h6>
							<div className={styles.card2Text}>
								<h6>Submit an application</h6>
								<p>A manager will contact you to confirm the test</p>
							</div>
						</div>
						<div className={styles.card2}>
							<h6>02</h6>
							<div className={styles.card2}>
								<h6>Pay for the test</h6>
								<p>
									{`The cost of one test attempt is — \n`} <b>10,000 rubles</b>
								</p>
							</div>
						</div>
						<div className={styles.card2}>
							<h6>03</h6>
							<div className={styles.card2Text}>
								<h6>Receive the document</h6>
								<p>Subject to passing with a result of 70% correct answers or more</p>
							</div>
						</div>
					</div>
				</div>
				<div className={styles.form}>
					<div className={styles.formLeft}>
						<h3>Submit an application</h3>
						<Suspense fallback={<TestQAForm city='Moscow' />}>
							<Wrapper />
						</Suspense>
					</div>
					<Image src='/bonus/tests/testqa/form.svg' alt='Picture' width={396} height={396} />
				</div>

				<div className={styles.gallerry}>
					<h2>Other Tests</h2>
					<SwiperBlock />
				</div>
			</div>
		</div>
	);
}

async function Wrapper() {
	const region = await getRegion();
	return <TestQAForm city={region?.city} />;
}
