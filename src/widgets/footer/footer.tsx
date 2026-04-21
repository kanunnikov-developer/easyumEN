import styles from './styles.module.css';
import Link from 'next/link';
import { Suspense } from 'react';
import getRegion from '@/lib/getRegion';
import MobileFooter from './ui/MobileFooter';

export default function Footer() {
	return (
		<>
			<div className={styles.footer}>
				<div className='container'>
					<a href='/'>
						<img src='/icons/LogoWhite.svg' alt='White logo' />
					</a>

					<div className={styles.content}>
						<div className={styles.info}>
							<div className={styles.social}>
								<a href='https://vk.com/easyumru' target='_blank'>
									<img src='/icons/vk_white.svg' alt='Vkontakte' />
								</a>
								<a href='https://t.me/easyumru' target='_blank'>
									<img src='/icons/telegram_white.svg' alt='Telegram' />
								</a>
								<a href='https://wa.me/+79163101105' target='_blank'>
									<img src='/icons/whatsapp_white.svg' alt='WhatsApp' />
								</a>
								<a href='https://max.ru/u/f9LHodD0cOIpx7XKrzCEXWMbty7_d7Rnr0Etp7xK0aBhFHO-kiRFqXbgL3s' target='_blank'>
									<img src='/icons/max-white.svg' alt='Max' />
								</a>
							</div>
							<div className={styles.contact}>
								<p>Contact Center</p>
								<a href='tel:+79669990685'>+7 (966) 999-06-85</a>
							</div>
							<Suspense fallback={<p className={styles.adress}>Loading data...</p>}>
								<WrapperAdress />
							</Suspense>

							<div className={styles.politico}>
								<p className={styles.year}>2017-2026 All rights reserved</p>
								<Link href='/docs'>Privacy Policy</Link>
								<Link href='/docs'>Public Contract (Offer)</Link>
							</div>
						</div>
						<div className={styles.popular}>
							<h4 className={styles.title}>Popular Courses</h4>
							<div className={styles.navigation_popular}>
								<div className={styles.navigation}>
									<Link href='/courses/programming/java-pro'>Java Developer PRO</Link>
									<Link href='/courses/testing/testing-qa'>Software Testing</Link>
									<Link href='/courses/web-development/java-script-full-stack'>Full Stack Developer</Link>
									<Link href='/courses/design/graphic-designer'>Graphic Design</Link>
									<Link href='/courses/design/web-design-ui-ux'>Web Design</Link>
									<Link href='/courses/marketing/smm'>SMM Specialist</Link>
									<Link href='/courses/web-development/javascript-front-end'>Front-end Developer</Link>
									<Link href='/courses/3d-modeling/3d-max'>3D Modeling</Link>
								</div>
								<div className={styles.navigation}>
									<Link href='/courses/programming/c-plus-plus'>С++ Developer</Link>
									<Link href='/courses/marketing/internet-marketing'>Internet Marketing</Link>
									<Link href='/courses/programming/python-data-science'>Python Developer</Link>
									<Link href='/courses/programming/python-web-development'>Python (Web Developer)</Link>
									<Link href='/courses/mobile-development/java-android'>Android Developer</Link>
									<Link href='/courses/mobile-development/mobiledev-ios'>iOS Developer</Link>
									<Link href='/courses/testing/qa-avtomation'>Java Automation Testing</Link>
									<Link href='/courses/programming/java-middle-spring-hibernate'>Java Middle (Spring)</Link>
								</div>
							</div>
						</div>
						<div className={styles.about}>
							<h4 className={styles.title}>About Us</h4>
							<div className={styles.navigation}>
								<Link href='/success-stories'>Success Stories</Link>
								<Link href='/employment'>Employment</Link>
								<Link href='/reviews'>Reviews</Link>
								<Link href='/payment'>Payment & Refunds</Link>
								<Link href='/docs'>Legal Documents</Link>
								<Link href='/contact'>Contacts</Link>
								<Link href='/blog'>Blog</Link>
							</div>
						</div>
						<div className={styles.bonus}>
							<h4 className={styles.title}>Bonuses / Company</h4>
							<div className={styles.navigation}>
								<Link href='/events'>Trial Lessons</Link>
								<Link href='/discounts'>Discounts</Link>
								<Link href='/gift-certificates'>Gift Certificates</Link>
								<Link href='/corporate-training'>Corporate Training</Link>
								<Link href='/applications'>Graduate Hiring Request</Link>
								<Link href='/student-projects'>Student Projects</Link>
								<Link href='/tests'>Tests</Link>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className={styles.Mobilefooter}>
				<Suspense>
					<WrapperMobile />
				</Suspense>
			</div>
		</>
	);
}

async function WrapperAdress() {
	const region = await getRegion();
	return <p className={styles.adress}>{region?.address}</p>;
}

async function WrapperMobile() {
	const region = await getRegion();
	return <MobileFooter address={region?.address} />;
}
