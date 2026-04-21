import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from './styles.module.css';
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
		title: `Success Stories of EasyUM Graduates in ${city}`,
		description: `Success stories of students who graduated from programming school EasyUM in areas such as design, programming, marketing, testing, game development, etc., in ${city}`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		openGraph: {
			title: `Success Stories of EasyUM Graduates in ${city}`,
			description: `Success stories of students who graduated from programming school EasyUM in areas such as design, programming, marketing, testing, game development, etc., in ${city}`,
			url: '/success-stories',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Success Stories of EasyUM Graduates in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/success-stories`,
		},
	};
}

const successText = [
	{
		bg: 'bg1.svg',
		img: 'img1.svg',
		name: 'Veronika',
		course: 'Course "Java Junior Programmer \n (web developer)"',
		description:
			'Came to IT from insurance. Right after training, got a job in an IT company as a QA Engineer remotely for 90,000 rubles.',
		date: 'September 2022',
	},
	{
		bg: 'bg2.svg',
		img: 'img2.svg',
		name: 'Kamilla',
		course: 'Course "Web Design (UI&UX)"',
		description:
			'Became a participant in an internship project from our partner "Wrike". Developed an application interface for ordering pharmacy products and received an offer from the company for the position of Junior Web Designer.',
		date: 'September 2022',
	},
	{
		bg: 'bg3.svg',
		img: 'img3.svg',
		name: 'Anastasia',
		course: 'Course "IT Project Management"',
		description:
			'A week after the course, got an internship at "Mango Telecom". 3 months later, became a manager with a salary of 75,000 rubles and is now engaged in IT project management.',
		date: 'September 2022',
	},
	{
		bg: 'bg1.svg',
		img: 'img4.svg',
		name: 'Maxim',
		course: 'Course "Fullstack Developer"',
		description:
			'Lost job during quarantine, came to EasyUM and learned JavaScript. Worked as a freelancer for a year, completed several large orders for agencies "GETUP" and "JetCom". Assembled a small team and creates custom websites.',
		date: 'August 2022',
	},
	{
		bg: 'bg2.svg',
		img: 'img5.svg',
		name: 'Artemiy',
		course: 'Course "Digital Marketing"',
		description:
			'A week after finishing the course, received a job offer at a large advertising agency. Now Artemiy is a sought-after digital marketing specialist. He works remotely and travels across Asia.',
		date: 'July 2022',
	},
	{
		bg: 'bg3.svg',
		img: 'img6.svg',
		name: 'Vitaliy',
		course: 'Course "Digital Marketing"',
		description:
			'Applied for vacancies from the 3rd month of study and by graduation got into the "Business Insight" agency as a marketing assistant. By the end of 2022, grew to head of the marketing department of a new branch.',
		date: 'April 2022',
	},
	{
		bg: 'bg1.svg',
		img: 'img7.svg',
		name: 'Milana',
		course: 'Course "C++ Developer"',
		description:
			'Finished the course and became a participant in a hackathon with a team of young developers. Developed an application for personal finance management. After winning the hackathon, was invited to a fintech startup.',
		date: 'January 2022',
	},
	{
		bg: 'bg2.svg',
		img: 'img8.svg',
		name: 'Matvey',
		course: 'Course "Web Design (UI&UX)"',
		description:
			'Completed our training with no experience in design and IT. A month later, received an offer for 55,000 rubles after doing a test task. Got a position as a Junior UX/UI Designer at "SkySoft".',
		date: 'September 2021',
	},
	{
		bg: 'bg3.svg',
		img: 'img9.svg',
		name: 'Sofya',
		course: 'Course "Python for Data Analysis"',
		description:
			'After finishing the courses, passed selection for a project from "Avito" and then got a job as a data analyst for 90,000 rubles. Engaged in automation and research in machine learning.',
		date: 'July 2021',
	},
];

export default function Page() {
	return (
		<div className={cn('container', styles.page)}>
			<Breadcrumbs />
			<section className={styles.header}>
				<h1>
					<span className='accent'>Success</span> Stories
				</h1>
				<p>
					Can you find a job after graduating from EasyUM courses? You bet! It\'s real to get employed after our courses!
					To make you feel confident in inevitable success, we present real success stories of our graduates.
					<br />
					<br />
					Who knows, maybe your story will one day appear on this page?
				</p>
			</section>

			<section className={styles.grid}>
				{successText.map((text) => (
					<Card
						key={text.img}
						bg={text.bg}
						img={text.img}
						name={text.name}
						course={text.course}
						description={text.description}
						date={text.date}
					/>
				))}
			</section>
		</div>
	);
}

interface Props {
	bg: string;
	img: string;
	name: string;
	course: string;
	description: string;
	date: string;
}

function Card({ bg, img, name, course, description, date }: Props) {
	return (
		<div className={styles.card}>
			<div className={styles.img}>
				<img src={`/about/stories/${bg}`} alt='Background' />
				<img src={`/about/stories/img/${img}`} alt='Photo' className={styles.photo} />
			</div>
			<div className={styles.name}>
				<span>{name}</span>
				<p>{course}</p>
				<div className={styles.description}>
					<p>{description}</p>
				</div>
			</div>
			<div className={styles.date}>
				<p>{date}</p>
			</div>
		</div>
	);
}
