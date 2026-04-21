'use client'

import { useState } from 'react';
import styles from './styles.module.css';
import cn from 'classnames'

export default function Content() {
	const [oferta, setOferta] = useState(true);
	return (
		<section className={styles.content}>
				<div className={styles.left}>
					<div
						className={cn(styles.oferta, {
							[styles.accent]: oferta,
						})}
						onClick={() => setOferta(true)}
					>
						<h6>Public Offer</h6>
						<p className={styles.p}>For the provision of information and advisory services</p>
					</div>

					<div
						className={cn(styles.politico, {
							[styles.accent]: !oferta,
						})}
						onClick={() => setOferta(false)}
					>
						<h6>Privacy Policy</h6>
					</div>
				</div>
				<div className={styles.right}>
					<div className={styles.contentWrapper}>
						<div
							className={cn(styles.content__text, {
								[styles.active]: oferta,
							})}
						>
							<div className={styles.header}>
								<p className={styles.header__title}>PUBLIC OFFER</p>
								<p>for the provision of information and advisory services</p>
							</div>
							<div className={styles.date}>
								<p>Moscow</p>
								<p>11.11.2021</p>
							</div>
							<div className={styles.sectionDoc}>
								<p className={styles.sectionDoc_title}>1. GENERAL PROVISIONS</p>
								<p className={styles.sectionDoc_decsription}>
									1.1. This document is an official offer (public offer) of Shulga Alexander
									Vasilievich, TIN 713305330420, hereinafter referred to as the "Contractor", and contains all
									essential conditions for the provision of information and advisory services in the field
									of computer and information technologies and is addressed to any individual and legal entity,
									hereinafter referred to as the "Customer", who has agreed with the terms of this public
									offer through its full and unconditional acceptance.
								</p>
								<p className={styles.sectionDoc_decsription}>
									1.2. A full and unconditional acceptance is any of the specified actions of the Customer performed
									earlier in time — payment by the Customer or a person acting in the interests of the Customer for the Course or
									Profession, or acceptance of the Offer by performing actions on accepting it in the browser,
									or confirmation of agreement with the terms by ticking the box "I confirm my agreement with the
									terms of service and privacy policy" when registering an application.
								</p>
								<p className={styles.sectionDoc_decsription}>
									1.4. The Customer confirms that they are familiar with, agree with, and fully and unconditionally
									accept all the terms of the agreement as they are set forth in the text of the Offer.
								</p>
								<p className={styles.sectionDoc_decsription}>
									1.5. By accepting this Offer, the Customer guarantees that they have legal rights to enter into
									contractual relations with the Contractor and do not pursue goals recognized as illegal in the
									Russian Federation.
								</p>
								<p className={styles.sectionDoc_decsription}>
									1.6. To exercise the rights and obligations arising from the conclusion of the transaction, no
									additional signed documents are required between the Customer and the Contractor.
								</p>
								<p className={styles.sectionDoc_decsription}>
									1.7. In this Offer, the following concepts have the following meanings:
								</p>
								<p className={styles.sectionDoc_decsription}>
									1.7.1. Course – a set of various separate information and advisory services provided by the Contractor.
								</p>
								<p className={styles.sectionDoc_decsription}>
									1.7.2. Profession – a complex of several Courses combined in meaning at the discretion of the Contractor.
								</p>
								<p className={styles.sectionDoc_decsription}>
									1.7.3. Course Program – the descriptive part of the Course, containing information about the materials.
								</p>
								<p className={styles.sectionDoc_decsription}>
									1.7.4. Price List – information on prices for the Contractor\'s services, posted on the website.
								</p>
								<p className={styles.sectionDoc_decsription}>
									1.7.5. Lesson – a period of time during which the Contractor interacts directly with the Customer.
								</p>

								<p className={styles.sectionDoc_title}>2. SUBJECT OF THE CONTRACT</p>
								<p className={styles.sectionDoc_decsription}>
									2.1. The Contractor undertakes to provide information and advisory services, and the Customer
									undertakes to pay for them in accordance with the Price List.
								</p>
								<p className={styles.sectionDoc_decsription}>
									2.2. Services are provided in the form of Seminars or Webinars.
								</p>
								<p className={styles.sectionDoc_decsription}>
									2.3. The Customer has no right to purchase services for purposes recognized as illegal in the Russian Federation.
								</p>

								<p className={styles.sectionDoc_title}>3. ORDER PLACEMENT</p>
								<p className={styles.sectionDoc_decsription}>
									3.1. Ordering of services is carried out via the website using a bank card or other payment options.
								</p>
								<p className={styles.sectionDoc_decsription}>
									3.2. The Customer undertakes to provide accurate registration information: name, email, and phone.
								</p>

								<p className={styles.sectionDoc_title}>4. ACCEPTANCE PERIOD</p>
								<p className={styles.sectionDoc_decsription}>
									4.1. This public offer remains valid until it is revoked by the Contractor.
								</p>
								<p className={styles.sectionDoc_decsription}>
									4.2. Acceptance cannot be revoked by the Customer.
								</p>

								<p className={styles.sectionDoc_title}>5. TERMS OF SERVICE PROVISION</p>
								<p className={styles.sectionDoc_decsription}>
									5.1. The Contractor proceeds to provide services only after full or unconditional acceptance.
								</p>
								<p className={styles.sectionDoc_decsription}>
									5.2. Specific dates and times are determined in the Lesson Schedule posted on the website.
								</p>

								<p className={styles.sectionDoc_title}>6. RIGHTS AND OBLIGATIONS OF THE PARTIES</p>
								<p className={styles.sectionDoc_decsription}>
									6.1. The Customer undertakes to pay for services and observe discipline during the training.
								</p>
								<p className={styles.sectionDoc_decsription}>
									6.2. The Customer has the right to receive information about the progress and assessment of their skills.
								</p>
								<p className={styles.sectionDoc_decsription}>
									6.3. The Contractor undertakes to provide materials and maintain confidentiality of personal data.
								</p>

								<p className={styles.sectionDoc_title}>7. COST OF SERVICES AND PAYMENT PROCEDURE</p>
								<p className={styles.sectionDoc_decsription}>
									7.1. Payment for the Contractor\'s services is made in Russian rubles.
								</p>
								<p className={styles.sectionDoc_decsription}>
									7.2. Payment is made by any method convenient for both parties as indicated on the website.
								</p>
								<p className={styles.sectionDoc_decsription}>
									7.3. Confirmation of payment is sent to the Customer\'s email address.
								</p>
								<p className={styles.sectionDoc_decsription}>
									7.4. The cost of services is indicated in the Price List on the website.
								</p>
								<p className={styles.sectionDoc_decsription}>
									7.5. 80% of the initial payment is a deposit according to Art. 380 of the Civil Code of the Russian Federation.
								</p>

								<p className={styles.sectionDoc_title}>8. RESPONSIBILITY OF THE PARTIES AND DISPUTE RESOLUTION</p>
								<p className={styles.sectionDoc_decsription}>
									8.1. The parties are responsible for non-fulfillment of obligations per Russian legislation.
								</p>
								<p className={styles.sectionDoc_decsription}>
									8.2. Disputes are resolved through negotiations or in court at the Contractor\'s location.
								</p>

								<p className={styles.sectionDoc_title}>9. CONFIDENTIALITY</p>
								<p className={styles.sectionDoc_decsription}>
									9.1. The fact of concluding this Agreement is not confidential, but personal data is protected.
								</p>
								<p className={styles.sectionDoc_decsription}>
									9.2. Processing of personal data is limited to the purposes of this agreement.
								</p>

								<p className={styles.sectionDoc_title}>10. FORCE MAJEURE</p>
								<p className={styles.sectionDoc_decsription}>
									10.1. Parties are released from liability in case of fire, flood, strikes, or other force majeure.
								</p>

								<p className={styles.sectionDoc_title}>11. OTHER CONDITIONS</p>
								<p className={styles.sectionDoc_decsription}>
									11.1. Missed lessons can be made up by agreement within 1 year.
								</p>

								<p className={styles.sectionDoc_title}>12. TERM AND TERMINATION</p>
								<p className={styles.sectionDoc_decsription}>
									12.1. Valid from acceptance until fulfillment of all obligations.
								</p>
								<p className={styles.sectionDoc_decsription}>
									12.2. The agreement can be terminated by the Customer before lessons start via written notice.
								</p>
								<div className={styles.date}>
									<p>Moscow</p>
									<p>11.11.2021</p>
								</div>
							</div>
						</div>

						<div
							className={cn(styles.content__text, {
								[styles.active]: !oferta,
							})}
						>
							<div className={styles.header}>
								<p className={styles.header__title}>PRIVACY POLICY</p>
							</div>
							<div className={styles.sectionDoc}>
								<p className={styles.sectionDoc_decsription}>
									This "Privacy Policy" (hereinafter — "Policy") describes the rules for using the personal
									information of the User by individual entrepreneur Shulga Alexander Vasilievich (hereinafter —
									"Administration").
								</p>
								<p className={styles.sectionDoc_title}>1. General Provisions</p>
								<p className={styles.sectionDoc_decsription}>
									1.1. This Policy is an integral part of the Offer available at https://it.easyum.ru/.
								</p>
								<p className={styles.sectionDoc_decsription}>
									1.2. By using the website, you consent to the processing of your personal data according to
									Russian Federal Law No. 152-FZ "On Personal Data".
								</p>

								<p className={styles.sectionDoc_title}>2. Personal Information</p>
								<p className={styles.sectionDoc_decsription}>
									2.1. Personal information includes data provided by the User during registration and automated data
									like IP address and cookies.
								</p>
								<p className={styles.sectionDoc_decsription}>
									2.2. The Administration is not responsible for information usage by third-party services like Google
									Analytics or Yandex Metrica.
								</p>

								<p className={styles.sectionDoc_title}>3. Purposes of Processing</p>
								<p className={styles.sectionDoc_decsription}>
									3.1. Information is processed for the conclusion and execution of agreements with the User.
								</p>
								<p className={styles.sectionDoc_decsription}>
									3.2. Purposes include: user identification, technical support, and improving the quality of service.
								</p>

								<p className={styles.sectionDoc_title}>4. Security Requirements</p>
								<p className={styles.sectionDoc_decsription}>
									4.1. The Administration stores information and ensures its protection from unauthorized access.
								</p>

								<p className={styles.sectionDoc_title}>5. Modification of Information</p>
								<p className={styles.sectionDoc_decsription}>
									5.1. The User may edit their info in the Personal Account or request account deletion.
								</p>

								<p className={styles.sectionDoc_title}>6. Policy Modification</p>
								<p className={styles.sectionDoc_decsription}>
									6.1. The Policy can be modified unilaterally. The latest version is always available at
									https://it.easyum.ru/docs.
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>
	);
}