'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import styles from './styles.module.css';
import { questions } from '../lib/questions'; // ← your questions
import { submitTestForm } from '../lib/action'; // ← server action

export default function TestForm() {
	const [step, setStep] = useState(1);
	const [answers, setAnswers] = useState<Record<number, string>>({});

	// State for the final step
	const [name, setName] = useState('');
	const [phone, setPhone] = useState('');

	// Errors and state after submission
	const [serverState, setServerState] = useState<{
		error: string | null;
		fieldErrors?: { name?: string; phone?: string };
		success: boolean;
	}>({
		error: null,
		success: false,
		fieldErrors: { name: '', phone: '' },
	});

	const currentQuestion = questions[step - 1];
	const isQuestionStep = step <= questions.length;
	const isFinalFormStep = step === questions.length + 1;
	const isResultStep = step === questions.length + 2;

	const handleSelect = (value: string) => {
		setAnswers((prev) => ({
			...prev,
			[currentQuestion.id]: value,
		}));

		// Option A: auto-transition after selection (popular in quizzes)
		setTimeout(() => {
			if (step < questions.length) {
				setStep(step + 1);
			} else {
				setStep(questions.length + 1);
			}
		}, 280);

		// Option B: leave "Next" button — then comment out the setTimeout above
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();

		const formData = new FormData();
		formData.append('name', name.trim());
		formData.append('phone', phone.trim());
		formData.append('answers', JSON.stringify(answers));

		const result = await submitTestForm({ error: null, success: false }, formData);
		setServerState(result);

		if (result.success) {
			setStep(questions.length + 2);
		}
	};

	const progress = Math.round(((step - 1) / (questions.length + 1)) * 100); // +1 to account for the final step

	return (
		<div className={styles.wrapper}>
			<div className={styles.card}>
				<div className={styles.progressBar}>
					<div className={styles.progressFill} style={{ width: `${progress}%` }} />
				</div>

				{isQuestionStep && currentQuestion && (
					<motion.div
						key={step}
						initial={{ opacity: 0, x: 40 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -40 }}
						transition={{ duration: 0.3 }}
						className={styles.grid}
					>
						<div className={styles.left}>
							<h2 className={styles.question}>{currentQuestion.text}</h2>
							<p className={styles.description}>{currentQuestion.description}</p>
							<div className={styles.stepInfo}>
								Step {step} of {questions.length}
							</div>
						</div>

						<div className={styles.right}>
							<div className={styles.options}>
								{currentQuestion.options.map((opt) => (
									<button
										key={opt.value}
										type='button'
										onClick={() => handleSelect(opt.value)}
										className={`${styles.option} ${
											answers[currentQuestion.id] === opt.value ? styles.optionSelected : ''
										}`}
									>
										{opt.label}
									</button>
								))}
							</div>

							<div className={styles.buttons}>
								<button
									type='button'
									onClick={() => setStep((p) => Math.max(1, p - 1))}
									disabled={step === 1}
									className={`${styles.btn} ${step === 1 ? styles.btnDisabled : ''}`}
								>
									Back
								</button>

								<button
									type='button'
									disabled={!answers[currentQuestion.id]}
									onClick={() => setStep(step < questions.length ? step + 1 : questions.length + 1)}
									className={`${styles.btn} ${styles.btnPrimary} ${!answers[currentQuestion.id] ? styles.btnDisabled : ''}`}
								>
									Next
								</button>
							</div>
						</div>
					</motion.div>
				)}

				{isFinalFormStep && (
					<motion.div
						key='final'
						initial={{ opacity: 0, x: 40 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.35 }}
						className={styles.grid}
					>
						<div className={styles.left}>
							<h2 className={styles.question}>Last step</h2>
							<p className={styles.description}>Enter your name and phone to get a personal recommendation</p>
							<div className={styles.stepInfo}>
								Step {step} of {questions.length + 1}
							</div>
						</div>

						<div className={styles.right}>
							<form onSubmit={handleSubmit} className={styles.form}>
								<input
									type='text'
									value={name}
									onChange={(e) => setName(e.target.value)}
									placeholder='Your name'
									className={styles.input}
									autoFocus
								/>
								{serverState.fieldErrors?.name && <p className={styles.error}>{serverState.fieldErrors.name}</p>}

								<input
									type='tel'
									value={phone}
									onChange={(e) => setPhone(e.target.value)}
									placeholder='Phone'
									className={styles.input}
								/>
								{serverState.fieldErrors?.phone && <p className={styles.error}>{serverState.fieldErrors.phone}</p>}

								<div className={styles.buttons}>
									<button type='button' onClick={() => setStep(step - 1)} className={styles.btn}>
										Back
									</button>
									<button type='submit' className={`${styles.btn} ${styles.btnPrimary}`}>
										Get result
									</button>
								</div>
							</form>
						</div>
					</motion.div>
				)}

				{isResultStep && (
					<motion.div
						key='result'
						initial={{ opacity: 0, scale: 0.92 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.4 }}
						className={styles.result}
					>
						{(() => {
							if (answers[5] === 'c') {
								return (
									<div className={styles.resultDescription}>
										<h3>Java Programming Language</h3>
										<br />
										<br />
										<p>
											<b>What they do:</b> Develop enterprise systems, banking applications, Android apps, and high-load
											services.
										</p>
										<br />
										<p>
											<b>For whom:</b> For those who want to build a career in large companies, love a structured
											approach, and are ready to study thoroughly.
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							if (answers[5] === 'd') {
								return (
									<div className={styles.resultDescription}>
										<h3>JavaScript Programming Language</h3>
										<br />
										<br />
										<p>
											<b>What they do:</b> Create interactive websites, web applications, mobile apps, and even servers.
											It is a language for frontend (UI), but also works on the backend.
										</p>
										<br />
										<p>
											<b>For whom:</b> For those who want to see results quickly, work on the web, and find it easy to
											start.
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							if (answers[5] === 'a') {
								return (
									<div className={styles.resultDescription}>
										<h3>Python Programming Language</h3>
										<br />
										<br />
										<p>
											<b>What they do:</b> Automate tasks, analyze data, create websites, and work with AI and machine
											learning.
										</p>
										<br />
										<p>
											<b>For whom:</b> For those interested in data analysis, wanting logical and readable code, and quick
											practical task solving.
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							if (answers[5] === 'b') {
								return (
									<div className={styles.resultDescription}>
										<h3>PHP Programming Language</h3>
										<br />
										<br />
										<p>
											<b>What they do:</b> Create websites and web applications, especially online stores, blogs, and
											corporate portals.
										</p>
										<br />
										<p>
											<b>For whom:</b> For those who want to start working in web development quickly and create "turnkey"
											websites.
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							if (answers[5] === 'e') {
								return (
									<div className={styles.resultDescription}>
										<h3>C++ Programming Language</h3>
										<br />
										<br />
										<p>
											<b>What they do:</b> Develop games, complex systems (operating, banking), and software where speed
											and efficiency are key.
										</p>
										<br />
										<p>
											<b>For whom:</b> For those who love a deep understanding of computers, are ready for complex
											learning, and want to work with fundamental technologies.
										</p>
										<br />
										<p>
											<strong>🎁 Bonus:</strong>
										</p>
										<br />
										<p>
											- 5% discount on any course purchase -{' '}
											<b>
												<span className='accent'>TYUFGK</span>
											</b>{' '}
											(mention the promo code when purchasing the course or tell it to the manager)
										</p>
										<br />
										<p>
											- Get a free recording of the first lesson in our{' '}
											<b>
												<a href='https://t.me/easyumru' className='accent' target='_blank'>
													Telegram channel
												</a>
											</b>
										</p>
									</div>
								);
							}
							return <p>Level not determined, please try again</p>;
						})()}
						<button
							onClick={() => {
								setStep(1);
								setAnswers({});
								setName('');
								setPhone('');
								setServerState({ error: null, success: false });
							}}
							className={`${styles.btn} ${styles.btnPrimary}`}
						>
							Restart
						</button>
					</motion.div>
				)}
			</div>
		</div>
	);
}
