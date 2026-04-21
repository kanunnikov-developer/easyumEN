import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import { allCourses } from './lib/allCourses';
import DefaultLayout from './widgets/defaultLayout';
import { headers } from 'next/headers';
import getRegion from '@/lib/getRegion';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Россия';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `IT and Digital Profession Courses in ${city} — EasyUM`,
		description: `Online courses in programming, web development, design, and marketing in ${city}. Training from scratch, certificates, and employment assistance. Choose your course on EasyUM.`,
		keywords: [
			'programming courses',
			`IT courses ${city}`,
			'online IT courses',
			'web development courses',
			'design courses',
			'marketing courses',
			'EasyUM',
			'digital profession training',
		],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `IT and Digital Profession Courses in ${city} — EasyUM`,
			description: `Online and hybrid IT training in ${city}. Certificates, practice, and employment assistance.`,
			url: '/courses',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `IT Courses in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/courses`,
		},
	};
}

export default function Page() {
	return (
		<section className='container'>
			<Breadcrumbs />
			<DefaultLayout span='All Courses' title='EasyUM' activeTab='all' coursesCard={allCourses} />
		</section>
	);
}
