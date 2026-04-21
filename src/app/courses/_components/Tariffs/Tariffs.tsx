import Rate from './Rate/Rate';
import styles from './styles.module.css';

interface PriceData {
	full: number;
	installmentMonthly: number;
}

interface Prices {
	ochno: PriceData;
	online: PriceData;
	video: PriceData;
}

interface Props {
	city: string | undefined;
	course: string;
	prices: Prices;
	sale: string;
	imgCourse: string | undefined;
	mounth: number;
}

export default function Tariffs({ city, prices, course, sale, imgCourse, mounth }: Props) {
	return (
		<section id='tariffs' className={styles.tariffs}>
			<h2>
				<span className='accent'>Choose </span> a Plan
			</h2>
			<div className={styles.grid}>
				<Rate
					city={city}
					course={course}
					format='Online in Group'
					lists={[
						`Online classes in a group \n (2 times a week, evenings)`,
						'Homework reviews',
						'Lifetime access to recordings',
						'Chat with the instructor',
					]}
					price={prices.online.full}
					installmentMonthly={prices.online.installmentMonthly}
					img='1.svg'
					sale={sale}
					imgCourse={imgCourse}
					mounth={mounth}
				/>
				<Rate
					city={city}
					course={course}
					format='Video Course'
					lists={[
						`Recorded lessons`,
						'Homework reviews once a week \n (online in a mini-group)',
						'Chat with the instructor',
						'Lifetime access to recordings',
					]}
					price={prices.video.full}
					installmentMonthly={prices.video.installmentMonthly}
					img='2.svg'
					sale={sale}
					imgCourse={imgCourse}
					mounth={mounth}
				/>
				<Rate
					city={city}
					course={course}
					format='On-site'
					lists={[
						`On-site classes in a group \n (2 times a week, evenings)`,
						'Homework reviews',
						'Lifetime access to recordings',
						'Chat with the instructor',
					]}
					price={prices.ochno.full}
					installmentMonthly={prices.ochno.installmentMonthly}
					img='3.svg'
					sale={sale}
					imgCourse={imgCourse}
					mounth={mounth}
				/>
			</div>
		</section>
	);
}
