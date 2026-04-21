import Image from 'next/image';
import styles from './styles.module.css';
import cn from 'classnames';
import ButtonGroup from './buttonGroup/ButtonGroup';
import getRegion from '@/lib/getRegion';
import { Suspense } from 'react';

interface Props {
	course: string;
}

export default function GetLesson({ course }: Props) {
	return (
		<div className={cn('container', styles.getLesson)}>
			<div className={styles.getLesson__row}>
				<div className={styles.getLesson__text}>
					<h3>Get access to the first lesson!</h3>
					<div className={styles.icons}>
						<div className={styles.icon__free}>
							<Image src='/courses/ui/getLesson/free.svg' alt='icon' width={16} height={16} />
							<span>Free</span>
						</div>
						<div className={styles.icon__messanger}>
							<Image src='/courses/ui/getLesson/messanger.svg' alt='icon' width={16} height={16} />
							<span>To messenger</span>
						</div>
						<div className={styles.icon__time}>
							<Image src='/courses/ui/getLesson/time.svg' alt='icon' width={16} height={16} />
							<span>Within 5 minutes</span>
						</div>
					</div>
				</div>
				<Suspense fallback={<ButtonGroup city='Moscow' course={course} />}>
					<Wrapper course={course} />
				</Suspense>
			</div>
		</div>
	);
}

async function Wrapper({ course }: Props) {
	const region = await getRegion();
	return <ButtonGroup city={region?.city} course={course} />;
}
