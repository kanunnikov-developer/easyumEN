import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from './styles.module.css';
import TestForm from './ui/TestForm';
import SwiperBlock from './ui/swiper/swipre';
import cn from 'classnames';
import { Metadata } from 'next';
import getRegion from '@/lib/getRegion';
import { headers } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `English Proficiency Test from Digital School | EasyUM in ${city}`,
		description: `Modern school EasyUM in Moscow offers ✔ to take an English proficiency test for future programmers and IT specialists. Identify your weak points and overall level of English knowledge in ${city}!`,
		keywords: ['English proficiency tests', 'Online test to determine language level', 'English language test'],
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `English Proficiency Test from Digital School | EasyUM in ${city}`,
			description: `Modern school EasyUM in Moscow offers ✔ to take an English proficiency test for future programmers and IT specialists. Identify your weak points and overall level of English knowledge in ${city}!`,
			url: '/tests/english-level',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `English proficiency test in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/tests/english-level`,
		},
	};
}

export default function Page() {
	return (
		<div className={cn('container', styles.page)}>
			<div className={styles.header}>
				<Breadcrumbs />
				<h2>
					<span className='span-accent'>Test: </span>Determine English Language Level
				</h2>
				<div className={styles.form}>
					<TestForm />
				</div>
				<div className={styles.description}>
					<p>Sometimes we are asked: "Why learn English if I want to become a programmer?"</p>
					<br />
					<p>
						Indeed, large IT companies often have a whole staff of translators and project managers who speak English and conduct negotiations with clients from different countries. Why then should a programmer specifically learn English, since their main task is to write clean code and develop applications?
					</p>
					<br />
					<p>
						English is an international language. Not knowing English not only closes the doors of large European and American IT companies to you, but also forces you to mark time in a professional sense. It is no secret that most educational materials and ready-made solutions are written in English.
					</p>
					<br />
					<p>
						We won't even mention the number of opportunities in everyday life that open up for those who know English!
					</p>
					<br />
					<p>
						If you want to develop as a professional and plan to build a dizzying career in IT, you cannot do without knowing a foreign language. We suggest taking a quick test that will help determine your overall level of knowledge and weak points in the English language.
					</p>
				</div>
				<div className={styles.gallerry}>
					<h2>Other Tests</h2>
					<SwiperBlock />
				</div>
			</div>
		</div>
	);
}
