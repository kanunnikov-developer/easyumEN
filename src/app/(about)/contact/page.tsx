import Breadcrumbs from '@/widgets/breadcrumbs/breadcrumbs';
import styles from './styles.module.css';
import cn from 'classnames';
import getRegion from '@/lib/getRegion';
import { Suspense } from 'react';
import { Metadata } from 'next';
import { headers } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Contacts of Programming School in ${city}`,
		description: `EasyUM In-person Programming School is available in 77 cities for in-person training`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		openGraph: {
			title: `Contacts of Programming School in ${city}`,
			description: `EasyUM In-person Programming School is available in 77 cities for in-person training`,
			url: '/contact',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Contacts of Programming School in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/contact`,
		},
	};
}

export default function Page() {
	return (
		<div className={cn('container', styles.page)}>
			<Breadcrumbs />
			<section className={styles.contact}>
				<div className={styles.left}>
					<div className={styles.left__text}>
						<h1>Contacts</h1>
						<Suspense fallback={<p>Loading</p>}>
							<WrapperAdress />
						</Suspense>
					</div>
					<div className={styles.number}>
						<div className={styles.numberone}>
							<a href='tel:+79669990685'>+7 (966) 999-06-85</a>
							<img src='/icons/phone.svg' alt='Phone icon' />
						</div>
						<div className={styles.numbertwo}>
							<a href='tel:+79163101105'>+7 (916) 310-11-05</a>
							<img src='/icons/whatsApp.svg' alt='WhatsApp icon' />
							<img src='/icons/telegram.svg' alt='Telegram icon' />
						</div>
						<div className={styles.email}>
							<Suspense fallback={<a href='mailto:it@easyum.ru'>Loading</a>}>
								<WrapperEmail />
							</Suspense>
							<img src='/icons/email.svg' alt='Email icon' />
						</div>
					</div>
					<div className={styles.work}>
						<h6>Work Schedule</h6>
						<span>Consultations and enrollment {`\n`} by phone:</span>
						<p>Mon - Fri 09:00 - 22:00</p>
						<p>Sat - Sun 11:00 - 18:00</p>
					</div>
				</div>
				<div className={styles.right}>
					<div className={styles.mapContainer}>
						<Suspense fallback={<div>Loading map...</div>}>
							<WrapperYandex />
						</Suspense>
					</div>
					<div className={styles.description}>
						<p>
							Visiting EasyUM for the first time is possible only by appointment, as the administrator is not always
							present at the school
						</p>
					</div>
				</div>
			</section>

			<section className={styles.subscribe}>
				<h2>
					<span className='accent'>Follow</span> us on social media
				</h2>
				<p>
					Follow us on social media and always see the latest and most relevant: video reviews, promotions, and
					news from our academy!
				</p>
				<div className={styles.grid}>
					<a href='https://vk.com/easyumru'>
						<img src='/about/contacts/img1.svg' alt='VKontakte' />
					</a>
					<a href='https://t.me/easyumru'>
						<img src='/about/contacts/img2.svg' alt='Telegram' />
					</a>
				</div>
			</section>
		</div>
	);
}

async function WrapperAdress() {
	const region = await getRegion();
	return (
		<>
			<p>{region?.address}</p>
			<span>{region?.metro}</span>
		</>
	);
}

async function WrapperEmail() {
	const region = await getRegion();
	return <a href={`mailto:${region?.email}`}>{region?.email}</a>;
}

async function WrapperYandex() {
	const region = await getRegion();
	return (
		<iframe
			src={region?.map}
			width='100%' // adaptive width
			height='400'
			allowFullScreen
			loading='lazy'
			title='Yandex Map'
			className={styles.map}
		/>
	);
}
