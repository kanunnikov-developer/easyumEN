import getRegion from '@/lib/getRegion';
import styles from './styles.module.css';
import { Metadata } from 'next';
import { headers } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Trial lesson for the "Python Developer" course at EasyUM programming school in ${city}`,
		description: `Trial lesson in Python development at EasyUM programming school. In-person training in ${city} for Python for data analysis.`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Trial lesson for the "Python Developer" course at EasyUM programming school in ${city}`,
			description: `Trial lesson in Python development at EasyUM programming school. In-person training in ${city} for Python for data analysis.`,
			url: '/events/python',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Trial lesson for the "Python Developer" course in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/events/python`,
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
								<a href='/courses/programming/python-data-science' className={styles.courses__item}>
									Python <br /> (web developer)
								</a>
								<a href='/courses/programming/python-data-science' className={styles.courses__item}>
									Python Data Science <br /> (for analysis)
								</a>
							</div>
						</div>
						<div className={styles.header_right}>
							<div className={styles.photo_wrapper}>
								<img src={`/bonus/events/photo1.svg`} alt='Teacher' className={styles.header_img} />
								<div className={styles.location_tag}>Moscow / online</div>
							</div>
						</div>
					</div>

					<div className={styles.info}>
						<div className={styles.info_item}>September 5</div>
						<div className={styles.info_item}>19:30 - 21:30</div>
						<div className={styles.info_item}>Offline / online</div>
						<div className={styles.info_item}>Free</div>
						<div className={styles.info_item}>Limited spots</div>
					</div>
				</section>

				<section className={styles.description}>
					<p>
						Python is a young but very popular programming language. By mastering this language, you will be able to engage in both web development and the creation of serious programs for working with big data.
					</p>
					<br />
					<p>
						If you have many questions about Python development, you don't have to spend hours looking for answers on the internet. Come to a free trial lesson in Python development and hear the main information about this language, professions, and prospects from a practicing Python programmer.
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
								<li>Introduction to Python</li>
								<li>Problems that Python solves</li>
								<li>What is a compiler</li>
								<li>What is an interpreter</li>
								<li>Overview of the development environment for Python</li>
								<li>Prospects of the language and career growth in 2023</li>
								<li>Discussing how to find your first job in IT</li>
							</ul>
						</div>
						<div className={styles.learning_column}>
							<h4>We will do:</h4>
							<ul className={styles.list}>
								<li>Install all the necessary tooling for development on Python on your laptop</li>
								<li>Go through the basics of Python</li>
								<li>Create and launch your first program</li>
							</ul>
							<p className={styles.note}>
								*if possible, take your laptop to the class, as we will be practicing.
							</p>
						</div>
					</div>
					<div className={styles.telegram_container}>
						<a href='https://t.me/+mYTj4Sdff3U2ODM6' target='_blank' className={styles.telegram_button}>
							Join Telegram chat <img src='/bonus/events/icons/telegram.svg' alt='Telegram' />
						</a>
					</div>
				</section>
			</div>
		</section>
	);
}
