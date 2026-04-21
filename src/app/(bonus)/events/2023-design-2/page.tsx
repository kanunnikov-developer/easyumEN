import getRegion from '@/lib/getRegion';
import styles from './styles.module.css';
import { headers } from 'next/headers';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Trial lesson for the "Graphic Design" and "Web design (UI / UX)" course at EasyUM school in ${city}`,
		description: `Graphic Design training in ${city}. Attend a 2-hour free trial lesson and understand if the Web Designer profession is right for you!`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Trial lesson for the "Graphic Design" and "Web design (UI / UX)" course at EasyUM school in ${city}`,
			description: `Graphic Design training in ${city}. Attend a 2-hour free trial lesson and understand if the Web Designer profession is right for you!`,
			url: '/events/2023-design-2',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Trial lesson for the "Graphic Design" and "Web design (UI / UX)" course at EasyUM school in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/events/2023-design-2`,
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
								<a href='/courses/design/design-dlya-nachinayshih' className={styles.courses__item}>
									Web design
								</a>
								<a href='/courses/design/graphic-designer' className={styles.courses__item}>
									Graphic design
								</a>
								<a href='/courses/design/web-design-ui-ux' className={styles.courses__item}>
									UX&UI Web-design
								</a>
							</div>
						</div>
						<div className={styles.header_right}>
							<div className={styles.photo_wrapper}>
								<img src={`/bonus/events/photo3.svg`} alt='Teacher' className={styles.header_img} />
								<div className={styles.location_tag}>Moscow / online</div>
							</div>
						</div>
					</div>

					<div className={styles.info}>
						<div className={styles.info_item}>September 7</div>
						<div className={styles.info_item}>13:00 - 15:00</div>
						<div className={styles.info_item}>Offline / online</div>
						<div className={styles.info_item}>Free</div>
						<div className={styles.info_item}>Limited spots</div>
					</div>
				</section>

				<section className={styles.description}>
					<p>
						Designer is a creative and artistic profession, but with its own subtleties and rules. If you don't know whether to study graphic design or web design, or just want to understand if the profession you have chosen is right for you, welcome to a free trial lesson.
					</p>
					<br />
					<p>
						We will talk about the features of working as a designer, the pitfalls of the profession, skills, tools and, of course, prospects.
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
								<li>The designer and their responsibilities</li>
								<li>What problems graphic and web design solve</li>
								<li>Give an overview of the main graphic editors</li>
								<li>Trends in web design for 2023-2024</li>
								<li>Opportunities for professional development</li>
								<li>Whether such a profession is for you</li>
							</ul>
						</div>
						<div className={styles.learning_column}>
							<h4>We will do:</h4>
							<ul className={styles.list}>
								<li>Install Photoshop on your laptop</li>
								<li>Create the first design project</li>
								<li>Develop a business card for a company</li>
							</ul>
							<p className={styles.note}>
								*if possible, take your laptop to the class, as we will be practicing.
							</p>
						</div>
					</div>
					<div className={styles.telegram_container}>
						<a href='https://t.me/+76jmoSv6_eQ1MzIy' target='_blank' className={styles.telegram_button}>
							Join Telegram chat <img src='/bonus/events/icons/telegram.svg' alt='Telegram' />
						</a>
					</div>
				</section>
			</div>
		</section>
	);
}
