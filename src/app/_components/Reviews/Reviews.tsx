import styles from './styles.module.css';
import SwiperBlock from './ui/swiper';

export default function Reviews() {
	return (
		<section className={styles.reviews}>
			<h2>
				<span className='accent'>What our {`\n`} students say</span> about us
			</h2>
			<div className={styles.swiper}>
				<SwiperBlock />
			</div>
		</section>
	);
}
