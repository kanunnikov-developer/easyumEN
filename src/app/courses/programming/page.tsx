import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import { programmingCourses } from '../lib/programmingCourses';
import DefaultLayout from '../widgets/defaultLayout';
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
		title: `Programming Courses from Scratch | Online Developer Training with Job Placement in ${city}`,
		description: `Enroll in programming courses from scratch and gain developer skills! Don't miss out while mega sale discounts apply! Online and in-person lessons, career assistance, and support for beginners in ${city}.`,
		keywords: ['Programming courses from scratch', 'Programming courses for beginners'],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Programming Courses from Scratch | Online Developer Training with Job Placement in ${city}`,
			description: `Enroll in programming courses from scratch and gain developer skills! Don't miss out while mega sale discounts apply! Online and in-person lessons, career assistance, and support for beginners in ${city}.`,
			url: '/courses/programming',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Programming courses from scratch in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/courses/programming`,
		},
	};
}

export default function Page() {
	return (
		<div className='container'>
			<Breadcrumbs />
			<DefaultLayout
				span='Courses'
				title='in Programming'
				activeTab='programming'
				coursesCard={programmingCourses}
			/>
		</div>
	);
}
