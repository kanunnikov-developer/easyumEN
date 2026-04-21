import { headers } from 'next/headers';
import styles from './styles.module.css';
import getRegion from '@/lib/getRegion';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Trial lesson for the "Software Tester (Manual Testing)" course at EasyUM school in ${city}`,
		description: `Trial lesson for the Software Tester course. Let's talk about testing, tester competencies, and career prospects for a beginning tester.`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Trial lesson for the "Software Tester (Manual Testing)" course at EasyUM school in ${city}`,
			description: `Trial lesson for the Software Tester course. Let's talk about testing, tester competencies, and career prospects for a beginning tester.`,
			url: '/events/testirovanie-po-qa-2',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Trial lesson for the "Software Tester (Manual Testing)" course in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/events/testirovanie-po-qa-2`,
		},
	};
}

export default function Page() {
	return (
		<section className={styles.page}>
			<div className={styles.bg}></div>
			<div className={'container'}>
				<section className={styles.hero}>
					<div className={styles.header}>
						<div className={styles.header_left}>
							<h1>
								Free <br /> trial lesson
							</h1>
							<p>The following courses will be covered:</p>
							<div className={styles.courses}>
								<a href='/courses/testing/testing-qa' className={styles.courses__item}>
									Software Tester
								</a>
							</div>
						</div>
						<div className={styles.header_right}>
							<div className={styles.photo_wrapper}>
								<img src={`/bonus/events/photo5.svg`} alt='Teacher' className={styles.header_img} />
								<div className={styles.location_tag}>Moscow / online</div>
							</div>
						</div>
					</div>

					<div className={styles.info}>
						<div className={styles.info_item}>September 12</div>
						<div className={styles.info_item}>19:30 - 21:30</div>
						<div className={styles.info_item}>Offline / online</div>
						<div className={styles.info_item}>Free</div>
						<div className={styles.info_item}>Limited spots</div>
					</div>
				</section>

				<section className={styles.description}>
					<p>
						In the free trial lesson, you will dive into testing: look at its place in software development, evaluate the significance of bug hunting for the entire project, and understand the responsibility a tester bears. We will also talk about the skills and technologies that a QA Junior should master. In addition, we will discuss prospects, salary, and details when looking for your first job.
					</p>
					<br />
					<p>
						The lesson is led by a practicing tester. If you have any questions, feel free to ask. Who better to answer than a person working in this role?
					</p>
				</section>

				<section className={styles.learning}>
					<h3>
						<span className='accent'>What will be</span> at the lesson?
					</h3>
					<div className={styles.learning_content}>
						<div className={styles.learning_column}>
							<h4>We will discuss:</h4>
							<ul className={styles.list}>
								<li>Goals and tasks of testing in the software development chain</li>
								<li>Responsibilities and skills for working as a tester</li>
								<li>Review of key terms</li>
								<li>Types of software testing</li>
								<li>Labor market</li>
								<li>Career prospects for beginner testers</li>
								<li>What salary level we expect upon completion of training</li>
							</ul>
						</div>
						<div className={styles.learning_column}>
							<h4>Lesson format:</h4>
							<ul className={styles.list}>
								<li>The session takes place both offline and online.</li>
								<li>Online: broadcast takes place in the Telegram chat (link below)</li>
								<li>
									Be sure to join the Telegram chat. Here you will find all important information: address, link to the online broadcast, recording of the meeting, and communication with the lesson teacher.
								</li>
							</ul>
						</div>
					</div>
					<div className={styles.telegram_container}>
						<a href='https://t.me/+QgnDsdhKWFExMTY6' target='_blank' className={styles.telegram_button}>
							Join Telegram chat <img src='/bonus/events/icons/telegram.svg' alt='Telegram' />
						</a>
					</div>
				</section>
			</div>
		</section>
	);
}
