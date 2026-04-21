import getRegion from '@/lib/getRegion';
import styles from './styles.module.css';
import CertificateForm from '@/app/_form/CertificateForm/CertificateForm';
import { Suspense } from 'react';
import { headers } from 'next/headers';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
	const region = await getRegion();

	const city = region?.preposutional || 'Russia';
	const subdomain = region?.subdomain || 'it';
	const currentHost = (await headers()).get('host') || `${subdomain}.easyum.ru`;

	const fullUrl = `https://${currentHost}`;

	return {
		title: `Gift certificate for a course from EasyUM in ${city}`,
		description: `Give a loved one a Certificate for training at EasyUM. A great gift that will help you enter IT and find your dream job in 5-7 months in ${city}!`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Gift certificate for a course from EasyUM in ${city}`,
			description: `Give a loved one a Certificate for training at EasyUM. A great gift that will help you enter IT and find your dream job in 5-7 months in ${city}!`,
			url: '/gift-certificates',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Gift certificate in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/gift-certificates`,
		},
	};
}

export default function Page() {
	return (
		<div className={styles.page}>
			<div className={styles.bg}></div>
			<div className={'container'}>
				<section className={styles.header}>
					<h1>Gift Certificates</h1>
					<p>
						Give your loved ones, friends, and colleagues a chance to learn something new! We have over 24 courses to choose from — something interesting will be found for everyone.
					</p>
					<a href='#certificate-form'>Buy</a>
				</section>

				<section className={styles.gridDescription}>
					<div className={styles.cardDescription}>
						<img src='/bonus/certificates/icons/icon1.svg' alt='Picture' />
						<div className={styles.description}>
							<h6>Gifts in the form of knowledge</h6>
							<p>Giving knowledge is cool. And with our certificate, it's also easy!</p>
						</div>
					</div>
					<div className={styles.cardDescription}>
						<img src='/bonus/certificates/icons/icon2.svg' alt='Picture' />
						<div className={styles.description}>
							<h6>For a specific amount</h6>
							<p>It can be used to pay for part or the full cost of training.</p>
						</div>
					</div>
					<div className={styles.cardDescription}>
						<img src='/bonus/certificates/icons/icon3.svg' alt='Picture' />
						<div className={styles.description}>
							<h6>For a specific course</h6>
							<p>You can give any educational program from our catalog.</p>
						</div>
					</div>
				</section>

				<section className={styles.certificate}>
					<h2 className='accent'>How to ge a certificate</h2>
					<div className={styles.gridCertificate}>
						<div className={styles.cardCertificate}>
							<h6 className={styles.number}>01</h6>
							<div className={styles.text}>
								<p>
									<b>Leave a request</b>
								</p>
								<p>A manager will contact you and consult you on choosing a certificate or course</p>
							</div>
						</div>
						<div className={styles.cardCertificate}>
							<h6 className={styles.number}>02</h6>
							<div className={styles.text}>
								<p>
									<b>Pay for the certificate</b>
								</p>
								<p>We will send you a link to pay by credit card to your email</p>
							</div>
						</div>
						<div className={styles.cardCertificate}>
							<h6 className={styles.number}>03</h6>
							<div className={styles.text}>
								<p>
									<b>Give the gift of classes</b>
								</p>
								<p>We will send the certificate file to your email or issue it at the EasyUM office</p>
							</div>
						</div>
					</div>
				</section>

				<section className={styles.feedback} id='certificate-form'>
					<div className={styles.left}>
						<h2>Request a certificate</h2>
						<Suspense fallback={<CertificateForm city='New York City' />}>
							<Wrapper />
						</Suspense>
					</div>
					<img src='/bonus/certificates/girl.svg' alt='Picture' />
				</section>
			</div>
		</div>
	);
}

async function Wrapper() {
	const region = await getRegion();
	return <CertificateForm city={region?.city} />;
}
