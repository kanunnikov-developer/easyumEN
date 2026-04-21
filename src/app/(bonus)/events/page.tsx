import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from './styles.module.css';
import cn from 'classnames';
import Link from 'next/link';
import PhotosComponent from '@/components/photos/photosComponent';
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
		title: `Trial lessons and free webinars based on the IT school in ${city}`,
		description: `EasyUM programming school in ${city} invites you to master classes, seminars, trial lessons for courses held at our school for free. Sign up and come!`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Trial lessons and free webinars based on the IT school EasyUM in ${city}`,
			description: `EasyUM programming school in ${city} invites you to master classes, seminars, trial lessons for courses held at our school for free. Sign up and come!`,
			url: '/events',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Trial lessons and free webinars EasyUM in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/events`,
		},
	};
}

const eventsText = [
	{
		img: 'photo1.svg',
		course: 'Courses "Python (web development)" and "Python (for data analysis)"',
		name: 'Maxim Troshin',
		date: 'September 5 at 19:30',
		chat: '/',
		link: '/events/python',
	},
	{
		img: 'photo2.svg',
		course: 'Course "C++ Developer"',
		name: 'Arseniy Rozhkov',
		date: 'September 5 at 19:30',
		chat: '/',
		link: '/events/c_plus_plus',
	},
	{
		img: 'photo3.svg',
		course: 'Courses "Design Fundamentals", "Graphic Design", "UX&UI Web Design"',
		name: 'Olga Kozyakova',
		date: 'September 7 at 13:00',
		chat: '/',
		link: '/events/2023-design-2',
	},
	{
		img: 'photo4.svg',
		course: 'Courses "Full Stack Developer", "Front End Developer", "Web Layout"',
		name: 'Arseniy Rozhkov',
		date: 'September 11 at 19:30',
		chat: '/',
		link: '/events/probnoye-html-css-frontend-fullstack-2',
	},
	{
		img: 'photo5.svg',
		course: 'Course "Software Tester (Manual Testing)"',
		name: 'Yaroslav Garastyuk',
		date: 'September 12 at 19:30',
		chat: '/',
		link: '/events/testirovanie-po-qa-2',
	},
	{
		img: 'photo6.svg',
		course: 'Course "SMM. Promotion in social networks"',
		name: 'Kristina Sutupova',
		date: 'September 13 at 19:30',
		chat: '/',
		link: '/events/internet-marketing-smm',
	},
];

export default function Page() {
	return (
		<div className={cn('container', styles.page)}>
			<Breadcrumbs />
			<h1>
				<span className='accent'>Trial</span> lessons
			</h1>
			<section className={styles.elements}>
				<div className={styles.element}>
					{/*First element*/}
					<div className={styles.element__image}>
						<img src='/bonus/events/icons/icons1.svg' alt='Picture' />
					</div>
					<p>Group session lasts 2 hours (120 minutes)</p>
				</div>
				{/*Second element*/}
				<div className={styles.element}>
					<div className={styles.element__image}>
						<img src='/bonus/events/icons/icons2.svg' alt='Picture' />
					</div>
					<p>Participate in the lesson, ask questions aloud or in the chat</p>
				</div>
				{/*Third element*/}
				<div className={styles.element}>
					<div className={styles.element__image}>
						<img src='/bonus/events/icons/icons3.svg' alt='Picture' />
					</div>
					<p>Secret discounts for participants {`\n`} for courses are prepared.</p>
				</div>
			</section>
			<section className={styles.events}>
				{eventsText.map((text, index) => (
					<Card key={index} {...text} />
				))}
			</section>

			<section className={styles.about}>
				<h2>
					<span className='accent'>How</span> does it work?
				</h2>
				<p>
					You can attend the class in person in your city, or connect to the session via telegram broadcast in a group or watch a recording of the trial lesson.
				</p>
				<h3>
					Photos of our in-person classes <span className='accent'>{`\n`}at the EasyUM school</span>
				</h3>
			</section>

			<section>
				<PhotosComponent />
			</section>
		</div>
	);
}

interface Props {
	img: string;
	course: string;
	name: string;
	date: string;
	chat: string;
	link: string;
}

function Card({ img, course, name, date, chat, link }: Props) {
	return (
		<div className={styles.card}>
			<div className={styles.card__image}>
				<img src={`/bonus/events/${img}`} alt='Teacher photo' />
			</div>
			<div className={styles.text}>
				<span>Trial lesson</span>
				<h3 className='accent'>{course}</h3>
				<div className={styles.bottom}>
					<div className={styles.bottomLeft}>
						<div className={styles.bottomDesc}>
							<img src='/bonus/events/icons/iconsCard1.svg' alt='Icon' />
							<p>{name}</p>
						</div>
						<div className={styles.bottomDesc}>
							<img src='/bonus/events/icons/iconsCard2.svg' alt='Icon' />
							<p>Free</p>
						</div>
						<div className={styles.bottomDesc}>
							<img src='/bonus/events/icons/iconsCard3.svg' alt='Icon' />
							<p>
								<b>{date}</b>
							</p>
						</div>
					</div>
					<div className={styles.bottomRigth}>
						<a href={chat} className={styles.active}>
							Join Telegram chat <img src='/bonus/events/icons/telegram.svg' alt='Telegram icon' />
						</a>
						<Link href={link} className={styles.button}>
							More info
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
