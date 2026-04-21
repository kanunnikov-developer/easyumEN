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
		title: `Discounts and promotions of the EasyUM programming school up to 50% in ${city}`,
		description: `Discounts are available at the EasyUM school: 50% on a second course, 30% on the purchase of a second course within 3 days, 10% for yourself or a friend at any time as a graduate discount. Hurry up to take advantage in ${city}!`,
		authors: [{ name: 'EasyUM' }],
		creator: 'EasyUM',

		metadataBase: new URL(fullUrl),

		// Open Graph
		openGraph: {
			title: `Discounts and promotions of the EasyUM programming school up to 50% in ${city}`,
			description: `Discounts are available at the EasyUM school: 50% on a second course, 30% on the purchase of a second course within 3 days, 10% for yourself or a friend at any time as a graduate discount. Hurry up to take advantage in ${city}!`,
			url: '/discounts',
			type: 'website',
			images: [
				{
					url: 'https://static.tildacdn.com/tild3837-6534-4135-a432-613535343033/photo.jpg',
					width: 1200,
					height: 630,
					alt: `Discounts and promotions in ${city} — EasyUM`,
				},
			],
			locale: 'en_US',
			siteName: 'EasyUM',
		},

		alternates: {
			canonical: `/discounts`,
		},
	};
}

export default function Page() {
	return (
		<div className={cn('container', styles.page)}>
			<Breadcrumbs />
			<h1 className='accent'>EasyUM Discounts</h1>
			<section className={styles.discount__section}>
				<div className={styles.card_grid}>
					{/*First discount*/}
					<div className={styles.card_left}>
						<div className={styles.image}>
							<img src={`/bonus/discounts/img1.svg`} alt='Picture' />
						</div>
						<div className={styles.info}>
							<div className={styles.text}>
								<h2>SECOND COURSE DISCOUNT</h2>
								<p>{`If you have completed a course and feel \n that you did not fully understand it, you can \n take it again with a -50% discount!`}</p>
								<span>*Unlimited validity period</span>
							</div>
						</div>
					</div>

					{/*Second discount*/}
					<div className={styles.card_right}>
						<div className={styles.info}>
							<div className={styles.text}>
								<h2>NEXT COURSE DISCOUNT</h2>
								<p>{`Within 10 days after purchasing a course, \n get a 30% discount on the subsequent one as a gift!`}</p>
								<span>
									*A 30% discount applies to a course of equal or lesser duration. When purchasing a course of longer duration, the discount applies to the number of months equal to the first course
								</span>
							</div>
						</div>
						<div className={styles.image}>
							<img src={`/bonus/discounts/img2.svg`} alt='Picture' />
						</div>
					</div>

					{/*Third discount*/}
					<div className={styles.card_left}>
						<div className={styles.image}>
							<img src={`/bonus/discounts/img3.svg`} alt='Picture' />
						</div>
						<div className={styles.info}>
							<div className={styles.text}>
								<h2>DISCOUNT ON EVERYTHING</h2>
								<p>{`After purchasing any course, get -10% \n on all further purchases!`}</p>
								<span>*Discount applies to all courses, promotion period is not limited</span>
							</div>
						</div>
					</div>

					{/*Fourth discount*/}
					<div className={styles.card_right}>
						<div className={styles.info}>
							<div className={styles.text}>
								<h2>DISCOUNT FOR A FRIEND</h2>
								<p>{`For our clients, get -15% \n on all courses when signing up a friend!`}</p>
								<span>*Discount applies to all courses, promotion period is not limited</span>
							</div>
						</div>
						<div className={styles.image}>
							<img src={`/bonus/discounts/img4.svg`} alt='Picture' />
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
