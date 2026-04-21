import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from './styles.module.css';
import cn from 'classnames';
import Refand from './refand/refand';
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
		title: `Payment and Refund Terms at EasyUM Programming School in ${city}`,
		description: `Payment terms: on the website, payment by invoice, or through the fast payment system at the academy. Payment and refund terms at EasyUM Programming School in ${city}`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		openGraph: {
			title: `Payment and Refund Terms at EasyUM Programming School in ${city}`,
			description: `Payment terms: on the website, payment by invoice, or through the fast payment system at the academy. Payment and refund terms at EasyUM Programming School in ${city}`,
			url: '/payment',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Payment and Refund Terms in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/payment`,
		},
	};
}

const payment = [
	{
		position: 'left',
		title: 'Payment via Website',
		span: 'If you are from the Russian Federation and have a Russian card',
		text: 'In the course you selected, directly on the website, you can pay for the course by card or through FPS. Only cards issued in Russia are accepted.',
		number: '01',
		img: 'img1.svg',
	},
	{
		position: 'right',
		title: 'Payment via Payment Systems',
		span: 'If you are not from the Russian Federation and do not have a Russian card',
		text: 'This method is suitable for citizens not from Russia who want to take our courses online or in person. We work with systems: Korona, WebMoney, WesternUnion, MoneyGramm, etc. (by agreement with the client)',
		number: '02',
		img: 'img2.svg',
	},
	{
		position: 'left',
		title: 'Office Payment',
		span: 'Cash or Card',
		text: 'You can come to any of our training centers and sign up for a group on the spot and pay for the course in cash or by card. Even if you will be studying online.',
		number: '03',
		img: 'img3.svg',
	},
	{
		position: 'right',
		title: 'Payment to the Company\'s \n Settlement Account',
		text: 'Are you a legal entity? Or do you just want to pay through a bank by details? No problem! You can pay us via an invoice issued by us in advance.',
		number: '04',
		img: 'img4.svg',
	},
];

export default function Page() {
	return (
		<section className={cn('container', styles.page)}>
			<Breadcrumbs />
			<h1 className='accent'>Payment Types</h1>

			<section className={styles.cards}>
				{payment.map((block) => (
					<Card key={block.number} {...block} />
				))}
			</section>

			<Refand />

			<section className={styles.start}>
				<h2>
					Has the course <span className='accent'>already started?</span>
				</h2>
				<h3>If the first lesson has been held, a refund is not possible.</h3>
				<p>
					Refunds are possible only BEFORE the actual first lesson of your course has been held. After the first
					lesson has taken place, funds are not refundable.
					<br />
					<br />
					This is because we launch groups only in a MINI-FORMAT of 8-12 people (sometimes up to 15 people) for
					your learning comfort. Due to this, the start date is formed only after we have a minimum number of
					participants (6 people).
				</p>
			</section>
		</section>
	);
}

interface Props {
	position: string;
	title: string;
	span?: string;
	text: string;
	number: string;
	img: string;
}

function Card({ position, title, span, text, number, img }: Props) {
	return (
		<div className={styles.card}>
			{position === 'right' ? (
				<>
					<div className={styles.info}>
						<div className={styles.text}>
							<h2>{title}</h2>
							<span>{span}</span>
							<p>{text}</p>
						</div>
						<span className={styles.numberLeft}>{number}</span>
					</div>
					<img src={`/about/payment/${img}`} alt='Image' />
				</>
			) : (
				<>
					<img src={`/about/payment/${img}`} alt='Image' />
					<div className={styles.info}>
						<div className={styles.text}>
							<h2>{title}</h2>
							<span>{span}</span>
							<p>{text}</p>
						</div>
						<span className={styles.numberRigth}>{number}</span>
					</div>
				</>
			)}
		</div>
	);
}
