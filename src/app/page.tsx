import getRegion from '@/lib/getRegion';
import Brends from './_components/Brends/Brends';
import Courses from './_components/Courses/Courses';
import Discount from './_components/Discount/Discount';
import Feedback from './_components/Feedback/Feedback';
import Hero from './_components/Hero/Hero';
import Reviews from './_components/Reviews/Reviews';
import Statistics from './_components/Statistics/Statistics';
import WhyEasyum from './_components/WhyEasyum/WhyEasyum';
import styles from './page.module.css';
import cn from 'classnames';
import { Metadata } from 'next';
import { headers } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.city || 'Moscow';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `EasyUM Programming School in ${city} - Online IT School for Everyone`,
		description: `EasyUM - educational platform, with the possibility of training under a hybrid system: in person in 77 cities of Russia, in an online group, or via a video course. Main educational areas: programming, web development, design, marketing, game development, management. `,
		keywords: [
			'programming courses',
			'IT courses',
			`IT courses in ${city}`,
			'online programming courses',
			'EasyUM',
			'programming school',
			'web development',
			'design courses',
			'marketing training',
		],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(`https://${currentHost}`),

		// Open Graph (то, что ты просил)
		openGraph: {
			title: `EasyUM Programming School in ${city} - Online IT School for Everyone`,
			description: `EasyUM - educational platform, with the possibility of training under a hybrid system: in person in 77 cities of Russia, in an online group, or via a video course. Main educational areas: programming, web development, design, marketing, game development, management.`,
			url: fullUrl, // og:url
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `EasyUM in ${city}`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: fullUrl,
		},
	};
}

export default function Home() {
	return (
		<main className={cn('container', styles.main)}>
			<Hero />
			<Discount />
			<WhyEasyum />
			<Courses />
			<Statistics />
			<Reviews />
			<Brends />
			<Feedback />
		</main>
	);
}
