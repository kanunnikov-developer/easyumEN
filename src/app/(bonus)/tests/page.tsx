import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from './styles.module.css';
import TestsTabs from './ui/tabs';
import cn from 'classnames';
import { headers } from 'next/headers';
import getRegion from '@/lib/getRegion';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `IT Career Choice Tests | EasyUM in ${city}`,
		description: `Take the test and find out which IT profession suits you best. Tests from EasyUM will help you choose a programming language or a future IT specialty based on your character traits and personal skills in ${city}!`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `IT Career Choice Tests | EasyUM in ${city}`,
			description: `Take the test and find out which IT profession suits you best. Tests from EasyUM will help you choose a programming language or a future IT specialty based on your character traits and personal skills in ${city}!`,
			url: '/tests',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `IT career choice tests in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/tests`,
		},
	};
}

export default function Page() {
	return (
		<div className={cn('container', styles.page)}>
			<Breadcrumbs />
			<section className={styles.header}>
				<h1>
					<span className='accent'>All Tests</span> EasyUM Academy
				</h1>
				<p>
					Our specialists have developed tests to help you find your ideal IT profession. The tests will also determine the level of your knowledge in the chosen direction and point the way for improvement.
				</p>
				<p>Taking tests is quick and easy. Try it!</p>
			</section>

			<section className={styles.tabsTest}>
				<TestsTabs />
			</section>
		</div>
	);
}
