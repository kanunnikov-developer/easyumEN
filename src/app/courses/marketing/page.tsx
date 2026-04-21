import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import DefaultLayout from '../widgets/defaultLayout';
import { marketingCourses } from '../lib/marketingCourses';
import { headers } from 'next/headers';
import { Metadata } from 'next';
import getRegion from '@/lib/getRegion';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.city || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Marketing Courses in ${city}`,
		description: `Marketing courses for beginners with a state-recognized certificate. Internet marketing training from scratch, copywriting training, and website promotion training in ${city}.`,
		keywords: ['Marketing courses', 'Marketing courses for beginners'],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Marketing Courses in ${city}`,
			description: `Marketing courses for beginners with a state-recognized certificate. Internet marketing training from scratch, copywriting training, and website promotion training in ${city}.`,
			url: '/courses/marketing',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Marketing courses from scratch in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/courses/marketing`,
		},
	};
}

export default function Page() {
	return (
		<div className='container'>
			<Breadcrumbs />
			<DefaultLayout span='Courses' title='in Marketing' activeTab='marketing' coursesCard={marketingCourses} />
		</div>
	);
}
