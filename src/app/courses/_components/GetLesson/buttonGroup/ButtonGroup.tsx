'use client';

import Image from 'next/image';
import styles from './styles.module.css';
import cn from 'classnames';
import { useState } from 'react';
import ModalForm from '@/app/_form/_ModalForm/GetLesson/ModalForm';
import PopupThank from '@/widgets/popupThank/popupThank';

interface Props {
	city: string | undefined;
	course: string;
}

export default function ButtonGroup({ city, course }: Props) {
	const [isOpenTelegram, setIsOpenTelegram] = useState(false);
	const [isOpenWhatsApp, setIsOpenWhatsApp] = useState(false);
	const [isOpenMax, setIsOpenMax] = useState(false);
	const [isThankOpen, setIsThankOpen] = useState(false);


	return (
		<>
			<div className={styles.getLesson__buttons}>
				<button className={cn(styles.button, styles.button__max)} onClick={() => setIsOpenMax(true)}>
					<div className={styles.button__image}>
						<Image src='/courses/ui/getLesson/max.png' alt='icon Max' width={25} height={25} />
					</div>
					Max
				</button>
				<button className={cn(styles.button, styles.button__telegram)} onClick={() => setIsOpenTelegram(true)}>
					<div className={styles.button__image}>
						<Image src='/courses/ui/getLesson/telegram.svg' alt='icon Telegram' width={27} height={27} />
					</div>
					Telegram
				</button>
				<button className={cn(styles.button, styles.button__whatsapp)} onClick={() => setIsOpenWhatsApp(true)}>
					<div className={styles.button__image}>
						<Image src='/courses/ui/getLesson/whats.svg' alt='icon Whatsapp' width={27} height={27} />
					</div>
					WhatsApp
				</button>
			</div>
			{isOpenTelegram && <Modal onClose={() => setIsOpenTelegram(false)} form={'telegram'} city={city} onSuccess={() => setIsThankOpen(true)} course={course}/>}
			{isOpenWhatsApp && <Modal onClose={() => setIsOpenWhatsApp(false)} form={'whatsapp'} city={city} onSuccess={() => setIsThankOpen(true)} course={course}/>}
			{isOpenMax && <Modal onClose={() => setIsOpenMax(false)} form={'max'} city={city} onSuccess={() => setIsThankOpen(true)} course={course}/>}
			{isThankOpen && <PopupThank onClose={() => setIsThankOpen(false)} isOpen={isThankOpen}/>}
		</>
	);
}

function Modal({
	onClose,
	onSuccess,
	form,
	city,
	course,
}: {
	onClose: () => void;
	onSuccess: () => void;
	form: 'telegram' | 'whatsapp' | 'max';
	city: string | undefined;
	course: string;
}) {
	return (
		<div className={styles.overlay} onClick={onClose}>
			<div className={styles.modal} onClick={(e) => e.stopPropagation()}>
				<div className={styles.modal__row}>
					<div className={styles.modal__text}>
						<h2>
							<span className='accent'>Get access</span> {`\n`}to the first lesson {`\n`}right now
						</h2>
						<p>
							You will receive a recording of the first lesson of the course completely for free. The video will be
							sent to you in {form === 'telegram' && 'Telegram'} {form === 'whatsapp' && 'WhatsApp'}{' '}
							{form === 'max' && 'Max'} within 5 minutes!
						</p>
					</div>
					<div className={styles.modal__form}>
						<p>Fill out the form and we will send the video</p>
						<div className={styles.form}>
							{form === 'telegram' && (
								<ModalForm city={city} messanger='Telegram' onClose={onClose} onSuccess={onSuccess} course={course}/>
							)}
							{form === 'whatsapp' && (
								<ModalForm city={city} messanger='WhatsApp' onClose={onClose} onSuccess={onSuccess} course={course}/>
							)}
							{form === 'max' && (
								<ModalForm city={city} messanger='Max' onClose={onClose} onSuccess={onSuccess} course={course}/>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
