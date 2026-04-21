import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import { testingCourses } from '../lib/testingCourses';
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
		title: `Software Testing Courses with Job Placement | Online QA Engineer Training in ${city}`,
		description: `Enroll in QA tester courses from scratch and get a job in IT. Hurry while mega sale discounts apply! QA training with job placement, online format, and affordable prices in ${city}.`,
		keywords: ['Software testing courses with job placement', 'Software testing courses for beginners'],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Software Testing Courses with Job Placement | Online QA Engineer Training in ${city}`,
			description: `Enroll in QA tester courses from scratch and get a job in IT. Hurry while mega sale discounts apply! QA training with job placement, online format, and affordable prices in ${city}.`,
			url: '/courses/testing',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Software testing courses with job placement in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/courses/testing`,
		},
	};
}

export default function Page() {
	return (
		<div className='container'>
			<Breadcrumbs />
			<DefaultLayout span='Courses' title='in Testing (QA)' activeTab='testing' coursesCard={testingCourses} />
		</div>
	);
}
