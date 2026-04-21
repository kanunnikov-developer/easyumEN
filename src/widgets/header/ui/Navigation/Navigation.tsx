import Link from 'next/link';
import styles from './styles.module.css';

export default function Navigation() {
	return (
		<nav>
			<ul className={styles.header__nav}>
				<li className={styles.nav__item}>
					<div className={styles.header__nav__item}>About Us</div>

					<ul className={styles.dropdown}>
						<li>
							<Link href='/success-stories'>Success Stories</Link>
						</li>
						<li>
							<Link href='/employment'>Employment</Link>
						</li>
						<li>
							<Link href='/reviews'>Reviews</Link>
						</li>
						<li>
							<Link href='/payment'>Payment & Refunds</Link>
						</li>
						<li>
							<Link href='/docs'>Legal Documents</Link>
						</li>
						<li>
							<Link href='/blog'>Blog</Link>
						</li>
						<li>
							<Link href='/contact'>Contacts</Link>
						</li>
					</ul>
				</li>

				<li className={styles.nav__item}>
					<div className={styles.header__nav__item}>Bonuses</div>

					<ul className={styles.dropdown}>
						<li>
							<Link href='/events'>Trial Lessons</Link>
						</li>
						<li>
							<Link href='/discounts'>Discounts</Link>
						</li>
						<li>
							<Link href='/gift-certificates'>Gift Certificates</Link>
						</li>
						<li>
							<Link href='/tests'>Tests</Link>
						</li>
					</ul>
				</li>

				<li className={styles.nav__item}>
					<div className={styles.header__nav__item}>For Business</div>

					<ul className={styles.dropdown}>
						<li>
							<Link href='/corporate-training'>Corporate Training</Link>
						</li>
						<li>
							<Link href='/applications'>Hire Our Graduates</Link>
						</li>
						<li>
							<Link href='/student-projects'>Student Projects</Link>
						</li>
					</ul>
				</li>
			</ul>
		</nav>
	);
}
