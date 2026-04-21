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
		title: `Trial lesson for the "C++ Developer" course at EasyUM programming school in ${city}`,
		description: `Trial lesson in C++ development at EasyUM programming school. In-person training in ${city} for C++ development.`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Trial lesson for the "C++ Developer" course at EasyUM programming school in ${city}`,
			description: `Trial lesson in C++ development at EasyUM programming school. In-person training in ${city} for C++ development.`,
			url: '/events/c_plus_plus',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Trial lesson for the "C++ Developer" course at EasyUM school in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/events/c_plus_plus`,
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
								<a href='/courses/programming/c-plus-plus' className={styles.courses__item}>
									C++ Developer
								</a>
							</div>
						</div>
						<div className={styles.header_right}>
							<div className={styles.photo_wrapper}>
								<img src={`/bonus/events/photo2.svg`} alt='Teacher' className={styles.header_img} />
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
						C++ is one of the most serious programming languages in the world. It is used to write operating systems, banking software, computer game engines, and much more. C++ will help you better understand the relationship between code and computer hardware.
					</p>
					<br />
					<p>
						Since this language is low-level, the difficulty of learning this language is significantly higher than that of high-level languages like Java and Python. And you need to be prepared for this. But nevertheless, this language will please you with the level of salaries from the start, as due to the complexity of entering the profession, C++ specialists are constantly in short supply in the labor market.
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
								<li>What problems C++ allows you to solve</li>
								<li>What can be written in C++</li>
								<li>Why it is worth choosing this particular language in 2023</li>
								<li>What you need to know for successful employment</li>
								<li>What salary level a beginner can expect</li>
								<li>What prospects a C++ Middle developer has</li>
							</ul>
						</div>
						<div className={styles.learning_column}>
							<h4>We will do:</h4>
							<ul className={styles.list}>
								<li>Install all the necessary tooling for development in C++ on your laptop</li>
								<li>Launch your first program in C++</li>
								<li>Learn the basic rules of writing code</li>
							</ul>
							<p className={styles.note}>
								*if possible, take your laptop to the class, as we will be practicing.
							</p>
						</div>
					</div>
					<div className={styles.telegram_container}>
						<a href='https://t.me/+_CMqbDvI4WtkMjli' target='_blank' className={styles.telegram_button}>
							Join Telegram chat <img src='/bonus/events/icons/telegram.svg' alt='Telegram' />
						</a>
					</div>
				</section>
			</div>
		</section>
	);
}
