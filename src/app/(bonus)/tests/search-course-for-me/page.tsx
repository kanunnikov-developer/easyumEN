import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from '../english-level/styles.module.css';
import TestForm from './ui/TestForm';
import SwiperBlock from '../english-level/ui/swiper/swipre';
import cn from 'classnames';
import { Metadata } from 'next';
import getRegion from '@/lib/getRegion';
import { headers } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Which Course to Choose in IT School | EasyUM in ${city}`,
		description: `Modern programming school EasyUM will help you understand the variety of IT courses and select the course just for you! After taking the test, we will help you decide on a course that meets all your needs and capabilities!`,
		keywords: [
			'Which course to choose tests in IT school',
			'Online test Which course to choose in IT school',
			'Which course to choose in IT school test',
		],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Which Course to Choose in IT School | EasyUM in ${city}`,
			description: `Modern programming school EasyUM will help you understand the variety of IT courses and select the course just for you! After taking the test, we will help you decide on a course that meets all your needs and capabilities!`,
			url: '/tests/search-course-for-me',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Test Which course to choose in IT school in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/tests/search-course-for-me`,
		},
	};
}

export default function Page() {
	return (
		<div className={cn('container', styles.page)}>
			<div className={styles.header}>
				<Breadcrumbs />
				<h2>
					<span className='accent'>Test: </span>Help Me Choose a Course Based on My Needs
				</h2>
				<div className={styles.form}>
					<TestForm />
				</div>
				<div className={styles.description}>
					<p>
						Do you want to get a job in an international IT company or start your own business? Create a website or open an online store that you can fill and promote without spending money on specialists? Perhaps you need to learn how to layout websites or artistically design web projects, or create 3D graphics objects?
					</p>
					<br />
					<p>
						The EasyUM educational center will help you understand the variety of IT courses. We will select a course personally for you. Take the test – and you will find out which course meets your needs and capabilities.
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
