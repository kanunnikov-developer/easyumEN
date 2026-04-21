// components/Modal/MobileModal/MobileModal.tsx
'use client';

import { useState } from 'react';
import { useScrollLock } from '@/lib/hooks/useScrollLock';
import Link from 'next/link';
import Image from 'next/image';
import styles from './styles.module.css';
import { cities } from '@/lib/cities';
import { usePathname } from 'next/navigation';

type MobileModalProps = {
	isOpen: boolean;
	onClose: () => void;
};

export default function MobileModal({ isOpen, onClose }: MobileModalProps) {
	const [openAccordion, setOpenAccordion] = useState<string | null>('Courses');
	const pathname = usePathname(); // текущий путь // по умолчанию открыт "Курсы"

	useScrollLock(isOpen);

	if (!isOpen) return null;

	const toggleAccordion = (title: string) => {
		setOpenAccordion(openAccordion === title ? null : title);
	};

	return (
		<>
			{/* Затемнение */}
			<div className={styles.overlay} onClick={onClose} aria-hidden='true' />

			{/* Меню */}
			<div className={`${styles.menu} ${isOpen ? styles.menuOpen : ''}`}>
				{/* Шапка */}
				<div className={styles.header}>
					<div className={styles.title}>Menu</div>
					<button onClick={onClose} className={styles.closeBtn} aria-label='Close menu'>
						<Image src='/icons/closeAccent.svg' alt='Close' width={24} height={24} />
					</button>
				</div>

				{/* Контент */}
				<div className={styles.content}>
					<nav className={styles.nav}>
						<AccordionItem
							title='Cities'
							isOpen={openAccordion === 'Cities'}
							onToggle={() => toggleAccordion('Cities')}
						>
							<div className={styles.submenu}>
								<Link href={cities[0].href + `${pathname}`} className={styles.link}>
									New York City
								</Link>
							</div>
						</AccordionItem>

						<AccordionItem title='Courses' isOpen={openAccordion === 'Courses'} onToggle={() => toggleAccordion('Courses')}>
							<div className={styles.submenu}>
								<Link href='/courses/web-development/html-css-moskow' className={styles.link} onClick={onClose}>
									HTML&CSS Web Design
								</Link>
								<Link href='/courses/testing/qa-avtomation' className={styles.link} onClick={onClose}>
									QA Testing (Java)
								</Link>
								<Link href='/courses/design/web-design-ui-ux' className={styles.link} onClick={onClose}>
									UX/UI Web Design
								</Link>
								<Link href='/courses/marketing/internet-marketing' className={styles.link} onClick={onClose}>
									Internet Marketing
								</Link>
								<Link href='/courses/mobile-development/mobiledev-ios' className={styles.link} onClick={onClose}>
									iOS Developer
								</Link>

								<div className={styles.allCourses}>
									<Link href='/courses' className={styles.btnAll} onClick={onClose}>
										All Courses
									</Link>
								</div>
							</div>
						</AccordionItem>

						<AccordionItem title='About Us' isOpen={openAccordion === 'About Us'} onToggle={() => toggleAccordion('About Us')}>
							<div className={styles.submenu}>
								<Link href='/success-stories' className={styles.link} onClick={onClose}>
									Success Stories
								</Link>
								<Link href='/employment' className={styles.link} onClick={onClose}>
									Employment
								</Link>
								<Link href='/reviews' className={styles.link} onClick={onClose}>
									Reviews
								</Link>
								<Link href='/payment' className={styles.link} onClick={onClose}>
									Payment & Refunds
								</Link>
								<Link href='/docs' className={styles.link} onClick={onClose}>
									Legal Documents
								</Link>
								<Link href='/blog' className={styles.link} onClick={onClose}>
									Blog
								</Link>
								<Link href='/contact' className={styles.link} onClick={onClose}>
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
								<Link href='/events' className={styles.link} onClick={onClose}>
									Trial Lessons
								</Link>
								<Link href='/discounts' className={styles.link} onClick={onClose}>
									Discounts
								</Link>
								<Link href='/gift-certificates' className={styles.link} onClick={onClose}>
									Gift Certificates
								</Link>
								<Link href='/tests' className={styles.link} onClick={onClose}>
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
								<Link href='/corporate-training' className={styles.link} onClick={onClose}>
									Corporate Training
								</Link>
								<Link href='/applications' className={styles.link} onClick={onClose}>
									Hire Our Graduates
								</Link>
								<Link href='/student-projects' className={styles.link} onClick={onClose}>
									Student Projects
								</Link>
							</div>
						</AccordionItem>
					</nav>

					{/* Футер меню */}
					<div className={styles.footer}>
						<a href='tel:+79669990685' className={styles.phone}>
							+7 (966) 999-06-85
						</a>
						<p className={styles.schedule}>Mon–Fri 9:00 AM – 10:00 PM</p>
						<p className={styles.schedule}>Sat-Sun 11:00 AM – 6:00 PM</p>

						<div className={styles.socials}>
							<a href='https://t.me/+79262290485' target='_blank' rel='noopener noreferrer'>
								<Image src='/icons/headerTelegram.svg' alt='Telegram' width={32} height={32} />
							</a>
							<a href='https://wa.me/+79163101105' target='_blank' rel='noopener noreferrer'>
								<Image src='/icons/headerWhatsApp.svg' alt='WhatsApp' width={32} height={32} />
							</a>
						</div>
					</div>
				</div>
			</div>
		</>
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
					<img src='/icons/arrowMenu.svg' alt='' />
				</span>
			</button>

			<div className={`${styles.accordionContent} ${isOpen ? styles.contentOpen : ''}`}>{children}</div>
		</div>
	);
}
