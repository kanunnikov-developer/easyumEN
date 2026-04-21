import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import DefaultLayout from '../widgets/defaultLayout';
import { mobileCourses } from '../lib/mobileCourses';
import { Metadata } from 'next';
import getRegion from '@/lib/getRegion';
import { headers } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.city || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Mobile Development Courses in ${city}`,
		description: `Mobile development courses · Mobile application development for Android · Android application development in Kotlin in ${city}.`,
		keywords: ['Mobile development courses', 'Mobile development courses for beginners'],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Mobile Development Courses in ${city}`,
			description: `Mobile development courses · Mobile application development for Android · Android application development in Kotlin in ${city}.`,
			url: '/courses/mobile-development',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Mobile development courses from scratch in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/courses/mobile-development`,
		},
	};
}

export default function Page() {
	return (
		<div className='container'>
			<Breadcrumbs />
			<DefaultLayout span='Courses' title='in Mobile Development' activeTab='mobile' coursesCard={mobileCourses} />
		</div>
	);
}
