import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from '../english-level/styles.module.css';
import TestForm from './ui/TestForm';
import SwiperBlock from '../english-level/ui/swiper/swipre';
import cn from 'classnames';
import getRegion from '@/lib/getRegion';
import { Metadata } from 'next';
import { headers } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Which Programming Language to Choose? Test from School | EasyUM in ${city}`,
		description: `Programming school EasyUM in ${city} has conducted ⚡ an analysis of the most popular modern programming languages and developed a unique test for you - "Which programming language to choose?"`,
		keywords: [
			'Which programming language to choose tests',
			'Online test Which programming language to choose',
			'Which programming language to choose test',
		],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Which Programming Language to Choose? Test from School | EasyUM in ${city}`,
			description: `Programming school EasyUM in ${city} has conducted ⚡ an analysis of the most popular modern programming languages and developed a unique test for you - "Which programming language to choose?"`,
			url: '/tests/programming-language',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Test Which programming language to choose in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/tests/programming-language`,
		},
	};
}

export default function Page() {
	return (
		<div className={cn('container', styles.page)}>
			<div className={styles.header}>
				<Breadcrumbs />
				<h2>
					<span className='span'>Test: </span>Which Programming Language to Choose?
				</h2>
				<div className={styles.form}>
					<TestForm />
				</div>
				<div className={styles.description}>
					<p>
						Choosing a programming language is a complex and responsible step, because your future work depends on it. Will you create interactive websites or develop web applications with complex logic? Will you become a freelancer or a full-time employee of a large IT company?
					</p>
					<br />
					<p>
						All beginners face the problem of choosing a suitable programming language. Some want to learn the most difficult and in-demand programming language and are ready to spend several years studying. Others want to get a tangible result in a short time.
					</p>
					<br />
					<p>
						We analyzed the most popular modern programming languages. Based on the results obtained, we developed a unique test – "Which programming language to choose?". With the help of the test, which analyzes your desires and skills, you will find out which language is right for you.
					</p>
					<br />
					<p>
						This test is not a direct guide! You can choose another language and become a high-level specialist in it.
					</p>
					<br />
				</div>
				<div className={styles.gallerry}>
					<h2>Other Tests</h2>
					<SwiperBlock />
				</div>
			</div>
		</div>
	);
}
