import { headers } from 'next/headers';
import styles from './styles.module.css';
import { Metadata } from 'next';
import getRegion from '@/lib/getRegion';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Trial lesson for the "Front End Developer" and "Full Stack Developer" course at EasyUM programming school in ${city}`,
		description: `Free lesson for those who want to learn more about Web Development. We'll talk about the prospects of this area and the responsibilities of Front-end and Full-stack developers in ${city}`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Trial lesson for the "Front End Developer" and "Full Stack Developer" course at EasyUM programming school in ${city}`,
			description: `Free lesson for those who want to learn more about Web Development. We'll talk about the prospects of this area and the responsibilities of Front-end and Full-stack developers in ${city}`,
			url: '/events/probnoye-html-css-frontend-fullstack-2',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Trial lesson for the "Front End Developer" course at EasyUM in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/events/probnoye-html-css-frontend-fullstack-2`,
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
								<a href='/courses/web-development/javascript-front-end' className={styles.courses__item}>
									Front End
								</a>
								<a href='/courses/web-development/java-script-full-stack' className={styles.courses__item}>
									Full Stack
								</a>
								<a href='/courses/web-development/html-css-moskow' className={styles.courses__item}>
									HTML&CSS
								</a>
							</div>
						</div>
						<div className={styles.header_right}>
							<div className={styles.photo_wrapper}>
								<img src={`/bonus/events/photo4.svg`} alt='Teacher' className={styles.header_img} />
								<div className={styles.location_tag}>Moscow / online</div>
							</div>
						</div>
					</div>

					<div className={styles.info}>
						<div className={styles.info_item}>September 11</div>
						<div className={styles.info_item}>19:30 - 21:30</div>
						<div className={styles.info_item}>Offline / online</div>
						<div className={styles.info_item}>Free</div>
						<div className={styles.info_item}>Limited spots</div>
					</div>
				</section>

				<section className={styles.description}>
					<p>
						Website development is one of the most popular IT fields. By learning JavaScript and layout with HTML&CSS, you will definitely not be left without a job. Business is moving online en masse, and it desperately needs specialists.
					</p>
					<br />
					<p>
						If you can't decide whether to become a Front-end developer or a Full-Stack developer, attend a trial lesson. You'll find out what each of these specialists does, what skills are required, and how a beginner can conquer the profession in a short time.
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
								<li>Stages of web development</li>
								<li>Who is a Front-end and Full-Stack developer</li>
								<li>Main developer tools</li>
								<li>Key skills for creating a high-quality website</li>
								<li>Interaction with other specialists from the field</li>
								<li>What are the prospects for 2023-2024</li>
								<li>Where and how to find your first job</li>
								<li>Salary prospects</li>
							</ul>
						</div>
						<div className={styles.learning_column}>
							<h4>We will do:</h4>
							<ul className={styles.list}>
								<li>Consider the basic toolkit of web developers</li>
								<li>Go through the main tags and attributes</li>
								<li>Install all the necessary development programs on your laptop</li>
								<li>Practice and develop your first website page</li>
							</ul>
							<p className={styles.note}>
								*if possible, take your laptop to the class, as we will be practicing.
							</p>
						</div>
					</div>
					<div className={styles.telegram_container}>
						<a href='https://t.me/+6kxNGwgRLlxlYjky' target='_blank' className={styles.telegram_button}>
							Join Telegram chat <img src='/bonus/events/icons/telegram.svg' alt='Telegram' />
						</a>
					</div>
				</section>
			</div>
		</section>
	);
}
