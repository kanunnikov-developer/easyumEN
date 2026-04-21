'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './styles.module.css';
import { usePathname } from 'next/navigation';

export default function MobileFooter({ address }: { address: string | undefined }) {
	const [openAccordion, setOpenAccordion] = useState<string | null>('Courses');
	const pathname = usePathname();

	const toggleAccordion = (title: string) => {
		setOpenAccordion(openAccordion === title ? null : title);
	};
	return (
		<div className={styles.footer}>
			<div className='container'>
				<div className={styles.content}>
					<nav className={styles.nav}>
						<AccordionItem title='Courses' isOpen={openAccordion === 'Courses'} onToggle={() => toggleAccordion('Courses')}>
							<div className={styles.submenu}>
								<Link href='/courses/web-development/html-css-moskow' className={styles.link}>
									HTML&CSS Web Design
								</Link>
								<Link href='/courses/testing/qa-avtomation' className={styles.link}>
									QA Testing (Java)
								</Link>
								<Link href='/courses/design/web-design-ui-ux' className={styles.link}>
									UX/UI Web Design
								</Link>
								<Link href='/courses/marketing/internet-marketing' className={styles.link}>
									Internet Marketing
								</Link>
								<Link href='/courses/mobile-development/mobiledev-ios' className={styles.link}>
									iOS Developer
								</Link>

								<div className={styles.allCourses}>
									<Link href='/courses' className={styles.btnAll}>
										All Courses
									</Link>
								</div>
							</div>
						</AccordionItem>

						<AccordionItem title='About Us' isOpen={openAccordion === 'About Us'} onToggle={() => toggleAccordion('About Us')}>
							<div className={styles.submenu}>
								<Link href='/success-stories' className={styles.link}>
									Success Stories
								</Link>
								<Link href='/employment' className={styles.link}>
									Employment
								</Link>
								<Link href='/reviews' className={styles.link}>
									Reviews
								</Link>
								<Link href='/payment' className={styles.link}>
									Payment & Refunds
								</Link>
								<Link href='/docs' className={styles.link}>
									Documents
								</Link>
								<Link href='/blog' className={styles.link}>
									Blog
								</Link>
								<Link href='/contact' className={styles.link}>
									Contacts
								</Link>
							</div>
						</AccordionItem>

						<AccordionItem
							title='Bonuses'
							isOpen={openAccordion === 'Bonuses'}
							onToggle={() => toggleAccordion('Bonuses')}
						>
							<div className={styles.submenu}>
								<Link href='/events' className={styles.link}>
									Trial Lessons
								</Link>
								<Link href='/discounts' className={styles.link}>
									Discounts
								</Link>
								<Link href='/gift-certificates' className={styles.link}>
									Gift Certificates
								</Link>
								<Link href='/tests' className={styles.link}>
									Tests
								</Link>
							</div>
						</AccordionItem>

						<AccordionItem
							title='For Business'
							isOpen={openAccordion === 'For Business'}
							onToggle={() => toggleAccordion('For Business')}
						>
							<div className={styles.submenu}>
								<Link href='/corporate-training' className={styles.link}>
									Corporate Training
								</Link>
								<Link href='/applications' className={styles.link}>
									Hire Our Graduates
								</Link>
								<Link href='/student-projects' className={styles.link}>
									Student Projects
								</Link>
							</div>
						</AccordionItem>
					</nav>

					{/* Футер меню */}
					<section className={styles.footerMenu}>
						<div className={styles.footer__left}>
							<img src='/icons/footermobile.svg' alt='White logo' />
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
								<a href='tel:+79669990685'>+7 (966) 999-06-85</a>
								<p>Contact Center</p>
							</div>
						</div>
						<div className={styles.footer__rigth}>
							<p>{address}</p>
							<div className={styles.politico}>
								<p className={styles.year}>2017-2026 All rights reserved</p>
								<Link href='#'>Privacy Policy</Link>
								<Link href='#'>Public Contract (Offer)</Link>
							</div>
						</div>
					</section>
				</div>
			</div>
		</div>
	);
}

// Вынесенный компонент аккордеона
function AccordionItem({
	title,
	children,
	isOpen,
	onToggle,
}: {
	title: string;
	children: React.ReactNode;
	isOpen: boolean;
	onToggle: () => void;
}) {
	return (
		<div className={styles.accordionItem}>
			<button className={styles.accordionBtn} onClick={onToggle}>
				<span>{title}</span>
				<span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}>
					<img src='/icons/arrowMenuWhite.svg' alt='' />
				</span>
			</button>

			<div className={`${styles.accordionContent} ${isOpen ? styles.contentOpen : ''}`}>{children}</div>
		</div>
	);
}
