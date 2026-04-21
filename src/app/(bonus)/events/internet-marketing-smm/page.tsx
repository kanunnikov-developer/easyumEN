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
		title: `Trial lesson for the "SMM Manager (Promotion in social networks)" course at EasyUM programming school in ${city}`,
		description: `Trial lesson for the SMM Manager course. In-person and online training in social media promotion. Vkontakte, Insta, Telegram. Everything in the course program in ${city}`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Trial lesson for the "SMM Manager (Promotion in social networks)" course at EasyUM programming school in ${city}`,
			description: `Trial lesson for the SMM Manager course. In-person and online training in social media promotion. Vkontakte, Insta, Telegram. Everything in the course program in ${city}`,
			url: '/events/internet-marketing-smm',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Trial lesson for the "SMM Manager (Promotion in social networks)" EasyUM in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/events/internet-marketing-smm`,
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
								<a href='/courses/marketing/smm' className={styles.courses__item}>
									SMM Manager
								</a>
							</div>
						</div>
						<div className={styles.header_right}>
							<div className={styles.photo_wrapper}>
								<img src={`/bonus/events/photo6.svg`} alt='Teacher' className={styles.header_img} />
								<div className={styles.location_tag}>Moscow / online</div>
							</div>
						</div>
					</div>

					<div className={styles.info}>
						<div className={styles.info_item}>September 13</div>
						<div className={styles.info_item}>19:30 - 21:30</div>
						<div className={styles.info_item}>Offline / online</div>
						<div className={styles.info_item}>Free</div>
						<div className={styles.info_item}>Limited spots</div>
					</div>
				</section>

				<section className={styles.description}>
					<p>An SMM manager is a specialist responsible for promotion in social networks.</p>
					<br />
					<p>
						In the trial lesson, you will learn the tasks, tools, and basic skills of a specialist. Consider popular online promotion channels and modern promotion methods.
					</p>
					<br />
					<p>
						The class is led by a practicing internet marketer and SMM specialist with over 8 years of experience. If you have any questions, be sure to ask, as only an experienced specialist can provide a reliable answer.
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
								<li>Tasks of an internet marketer and SMM manager</li>
								<li>Main features of an SMM specialist</li>
								<li>Review of key concepts</li>
								<li>How to create a brand persona on a social network</li>
								<li>Perspectives of professional development in the field</li>
								<li>Features of the Vkontakte and Telegram platforms</li>
							</ul>
						</div>
						<div className={styles.learning_column}>
							<h4>We will do:</h4>
							<ul className={styles.list}>
								<li>Review of competitor analysis</li>
								<li>We will analyze what is currently trendy and what is not</li>
								<li>We will create a description of our target client</li>
								<li>We will develop a promotion strategy on a social network</li>
							</ul>
							<p className={styles.note}>
								*if possible, take your laptop to the class, as we will be practicing.
							</p>
						</div>
					</div>
					<div className={styles.telegram_container}>
						<a href='https://t.me/+X5vP3Ukp7Pg0Y2Yy' target='_blank' className={styles.telegram_button}>
							Join Telegram chat <img src='/bonus/events/icons/telegram.svg' alt='Telegram' />
						</a>
					</div>
				</section>
			</div>
		</section>
	);
}
