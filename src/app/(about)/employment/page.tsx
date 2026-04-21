import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from './styles.module.css';
import cn from 'classnames';
import getRegion from '@/lib/getRegion';
import { headers } from 'next/headers';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Career Support from EasyUM Programming School in ${city}`,
		description: `Career guarantees with EasyUM: we will prepare your resume, build your portfolio, conduct career training, and analyze frequently asked questions in ${city}`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		openGraph: {
			title: `Career Support from EasyUM Programming School in ${city}`,
			description: `Career guarantees with EasyUM: we will prepare your resume, build your portfolio, conduct career training, and analyze frequently asked questions in ${city}`,
			url: '/employment',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Career Support in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/employment`,
		},
	};
}

const textBlock = [
	{
		position: 'right',
		title: 'Up-to-date programs and lots of practice',
		text: 'Our programs are updated every month. And we aim for the maximum amount of practice. So that you get the most skills for employment.',
		number: '01',
		img: 'img1.svg',
	},
	{
		position: 'left',
		title: 'Preparing a portfolio \n during the course',
		text: 'During the course you will work on your unique project, and step by step you will work out your new skills on it. Your own large project or case in your portfolio will set you apart from other beginners when applying for a job, and show what you are capable of.',
		number: '02',
		img: 'img2.svg',
	},
	{
		position: 'right',
		title: `Helping with \n resume preparation`,
		text: 'Upon completion of the course, an experienced recruiter from a top IT company in Moscow will work with you. Together with them, you will create an attractive, professional and informative resume so that it is easier to get an interview.',
		number: '03',
		img: 'img3.svg',
	},
	{
		position: 'left',
		title: 'Interview \n preparation',
		text: 'We will conduct a mock interview, where teachers will go through common questions and tasks from interviews with you, giving extensive feedback.',
		number: '04',
		img: 'img4.svg',
	},
	{
		position: 'right',
		title: 'Employment \n intensive',
		text: 'We will conduct an intensive on effective employment in the company, how to develop on freelance, and how to attract interviews to yourself as quickly as possible',
		number: '05',
		img: 'img5.svg',
	},
	{
		position: 'left',
		title: 'Sending \n resumes to companies',
		text: 'We send resumes of the best students to our partners. Thanks to high teaching standards, our students are always welcome in the best IT companies in Russia.',
		number: '06',
		img: 'img6.svg',
	},
];

export default function Page() {
	return (
		<div className={cn('container', styles.page)}>
			<Breadcrumbs />
			<section className={styles.header}>
				<h1 className='accent'>Employment</h1>
				<p>
					No educational institution can guarantee employment in your specialty. Success depends not only on the
					quality of classes, but also on the student themselves. Nevertheless, we have tried to simplify getting
					a position for students who really tried and studied on EasyUM courses.
				</p>
				<h2>
					What are we doing <span className='accent'>for your employment?</span>
				</h2>
			</section>

			<section className={styles.cards}>
				{textBlock.map((block) => (
					<Card key={block.number} {...block} />
				))}
			</section>

			<section className={styles.factors}>
				<h2>
					Factors <span className='accent'>affecting the result</span>
				</h2>
				<div className={styles.cardGridFactors}>
					<div className={styles.card__factors}>
						<div className={styles.text}>
							<h4>Time for homework</h4>
							<p>
								To master a new profession, it is necessary to devote at least 1-2 hours a day to doing homework.
								Otherwise, it will not be possible to achieve a good result.
							</p>
						</div>
						<img src={`/about/employment/icons1.svg`} alt='Icon' />
					</div>
					<div className={styles.card__factors}>
						<div className={styles.text}>
							<h4>Self-study</h4>
							<p>
								While studying on the course, it is important to independently study professional sources, for example
								articles and books. Any practice will push you forward.
							</p>
						</div>
						<img src={`/about/employment/icons2.svg`} alt='Icon' />
					</div>
					<div className={styles.card__factors}>
						<div className={styles.text}>
							<h4>{`Networking and communication \n with colleagues`}</h4>
							<p>
								The environment shapes your success. Communicate more with people from the new field and you will
								start to grow much faster.
							</p>
						</div>
						<img src={`/about/employment/icons3.svg`} alt='Icon' />
					</div>
					<div className={styles.card__factors}>
						<div className={styles.text}>
							<h4>Learning discipline</h4>
							<p>
								Do not miss more than 1 class per month. Otherwise, it will be harder for you to study and cope with
								homework, which will complicate mastering the profession.
							</p>
						</div>
						<img src={`/about/employment/icons4.svg`} alt='Icon' />
					</div>
				</div>
			</section>
		</div>
	);
}

interface Props {
	position: string;
	title: string;
	text: string;
	number: string;
	img: string;
}

function Card({ position, title, text, number, img }: Props) {
	return (
		<div className={styles.card}>
			{position === 'right' ? (
				<>
					<div className={styles.info}>
						<div className={styles.text}>
							<h2>{title}</h2>
							<p>{text}</p>
						</div>
						<span className={styles.numberLeft}>{number}</span>
					</div>
					<img src={`/about/employment/${img}`} alt='Image' />
				</>
			) : (
				<>
					<img src={`/about/employment/${img}`} alt='Image' />
					<div className={styles.info}>
						<div className={styles.text}>
							<h2>{title}</h2>
							<p>{text}</p>
						</div>
						<span className={styles.numberRigth}>{number}</span>
					</div>
				</>
			)}
		</div>
	);
}
