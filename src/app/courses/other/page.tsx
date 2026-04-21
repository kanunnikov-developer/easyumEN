import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import DefaultLayout from '../widgets/defaultLayout';
import { otherCourses } from '../lib/otherCourses';
import { headers } from 'next/headers';
import getRegion from '@/lib/getRegion';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.city || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Other EasyUM Academy Courses in ${city}`,
		description: `EasyUM Academy offers training in creative directions, such as 3D designer, IT project manager, etc., in ${city}.`,
		keywords: ['Programming courses from scratch', 'Programming courses for beginners'],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Other EasyUM Academy Courses in ${city}`,
			description: `EasyUM Academy offers training in creative directions, such as 3D designer, IT project manager, etc., in ${city}.`,
			url: '/courses/other',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Other EasyUM academy courses from scratch in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/courses/other`,
		},
	};
}

export default function Page() {
	return (
		<div className='container'>
			<Breadcrumbs />
			<DefaultLayout span='Other Courses' title='EasyUM' activeTab='other' coursesCard={otherCourses} />
		</div>
	);
}
