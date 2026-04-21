import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from '../english-level/styles.module.css';
import TestForm from './ui/TestForm';
import SwiperBlock from '../english-level/ui/swiper/swipre';
import cn from 'classnames';
import getRegion from '@/lib/getRegion';
import { Metadata } from 'next';
import { headers } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Which IT Profession Suits Me? Test from School | EasyUM in ${city}`,
		description: `Modern digital school EasyUM has developed a test for you, with which you can understand which IT profession is most suitable for you, based on your character traits, desires and skills in ${city}!`,
		keywords: [
			'Which IT profession suits me tests',
			'Online test Which IT profession suits me',
			'Which IT profession suits me test',
		],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Which IT Profession Suits Me? Test from School | EasyUM in ${city}`,
			description: `Modern digital school EasyUM has developed a test for you, with which you can understand which IT profession is most suitable for you, based on your character traits, desires and skills in ${city}!`,
			url: '/tests/it-professiay',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Test Which IT profession suits me in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/tests/it-professiay`,
		},
	};
}

export default function Page() {
	return (
		<div className={cn('container', styles.page)}>
			<div className={styles.header}>
				<Breadcrumbs />
				<h2>
					<span className='accent'>Test: </span>Which IT Profession Suits Me?
				</h2>
				<div className={styles.form}>
					<TestForm />
				</div>
				<div className={styles.description}>
					<p>The IT industry is one of the most progressive and fast-growing sectors.</p>
					<br />
					<p>
						The world is changing, so it's time to change professions to something more modern, prestigious, and high-paying. But how can you figure out such an unknown field yourself and understand which IT profession is right for you?
					</p>
					<br />
					<p>
						To help you decide, we, a friendly team of IT specialists, have developed a test. With the help of the test, you will understand which IT profession is most suitable for you, based on your character traits, desires, and skills.
					</p>
					<br />
					<p>
						This test is not a definitive guide! If you eventually choose another IT profession, we are confident that you will achieve the highest results in it.
					</p>
				</div>
				<div className={styles.gallerry}>
					<h2>Other Tests</h2>
					<SwiperBlock />
				</div>
			</div>
		</div>
	);
}
