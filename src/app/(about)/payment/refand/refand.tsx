'use client'

import { useState } from 'react'
import styles from './refand.module.css'
import Modal from '../modal'

export default function Refand() {
	const [isOpen, setIsOpen] = useState(false)

	return(
		<section className={styles.refund}>
				<h2 className='accent'>Refund</h2>
				<h3>
					Has the course <span className='accent'>not started yet?</span>
				</h3>
				<p>
					If you want to receive a refund BEFORE the start of the course - they are returned in full within
					14 business days, automatically by the same method and to the same card from which the payment was made.
				</p>
				<div className={styles.statement}>
					<p>
						To receive a refund, you must write a request in free form to execute the refund and
						send it to the email address{' '}
						<a href='mailto:hello@easyum.online' style={{ borderBottom: '1px solid white' }}>
							hello@easyum.online
						</a>{' '}
						or <a href='https://wa.me/+79163101105' style={{ borderBottom: '1px solid white' }}>
							WhatsApp
						</a>{' '}
					</p>
					<button className={styles.button} onClick={() => setIsOpen(true)}>Open sample application</button>
					<img src='/about/payment/document.svg' alt='Document' />
				</div>
				{isOpen && <Modal onClose={() => setIsOpen(false)} />}
			</section>
	)
}