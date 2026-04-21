import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import DefaultLayout from '../widgets/defaultLayout';
import { threedCourses } from '../lib/threedCourses';
import getRegion from '@/lib/getRegion';
import { headers } from 'next/headers';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.city || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `3D Modeling Courses in ${city}`,
		description: `3D modeling courses for beginners. Become a 3D modeler from scratch in 5 months with EasyUM in ${city}.`,
		keywords: ['Design and web design courses', 'Design and web design courses for beginners'],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `3D Modeling Courses in ${city}`,
			description: `3D modeling courses for beginners. Become a 3D modeler from scratch in 5 months with EasyUM in ${city}.`,
			url: '/courses/3d-modeling',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `3D modeling courses from scratch in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/courses/3d-modeling`,
		},
	};
}

export default function Page() {
	return (
		<div className='container'>
			<Breadcrumbs />
			<DefaultLayout span='Courses' title='in 3D Modeling' activeTab='threeD' coursesCard={threedCourses} />
		</div>
	);
}
