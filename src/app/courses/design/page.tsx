import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import DefaultLayout from '../widgets/defaultLayout';
import { designCourses } from '../lib/designCourses';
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
		title: `Design and Web Design Courses for Beginners | Online Training in ${city}`,
		description: `Enroll in design courses from scratch. Don't miss out while mega sale discounts apply! Web design training for beginners. Remote online courses that will help you become a professional in ${city}.`,
		keywords: ['Design and web design courses', 'Design and web design courses for beginners'],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Design and Web Design Courses for Beginners | Online Training in ${city}`,
			description: `Enroll in design courses from scratch. Don't miss out while mega sale discounts apply! Web design training for beginners. Remote online courses that will help you become a professional in ${city}.`,
			url: '/courses/design',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Design and web design courses from scratch in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/courses/design`,
		},
	};
}

export default function Page() {
	return (
		<div className='container'>
			<Breadcrumbs />
			<DefaultLayout span='Courses' title='in Design' activeTab='design' coursesCard={designCourses} />
		</div>
	);
}
