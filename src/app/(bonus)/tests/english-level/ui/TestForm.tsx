'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './styles.module.css';
import { questions } from '../lib/questions';
import { submitTestForm } from '../lib/action';

export default function TestForm() {
	const [step, setStep] = useState(1);

	const [name, setName] = useState('');
	const [phone, setPhone] = useState('');

	const [answers, setAnswers] = useState<Record<number, string>>({});
	const [pointsByQuestion, setPointsByQuestion] = useState<Record<number, number>>({});

	const [serverState, setServerState] = useState<{
		error: string | null;
		fieldErrors?: { name?: string; phone?: string };
		success: boolean;
		score?: number;
		result?: string;
	}>({
		error: null,
		success: false,
		fieldErrors: { name: '', phone: '' },
	});

	const currentQuestion = questions[step - 1];
	const isLastQuestion = step === questions.length;
	const isFormStep = step === questions.length + 1;
	const isResultStep = step === questions.length + 2;

	const hasAnswer = !!answers[currentQuestion?.id];

	// Calculated total points
	const totalPoints = Object.values(pointsByQuestion).reduce((sum, pts) => sum + pts, 0);

	const handleAnswer = (value: string) => {
		const q = currentQuestion;
		const points = q.points[value as keyof typeof q.points] || 0;

		setAnswers((prev) => ({ ...prev, [q.id]: value }));
		setPointsByQuestion((prev) => ({ ...prev, [q.id]: points }));

		setTimeout(() => {
			if (isLastQuestion) setStep(questions.length + 1);
			else setStep((prev) => prev + 1);
		}, 300);
	};

	const goBack = () => {
		if (step > 1) setStep((prev) => prev - 1);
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

	const progress = ((step - 1) / questions.length) * 100;

	return (
		<div className={styles.wrapper}>
			<div className={styles.card}>
				<div className={styles.progressBar}>
					<div className={styles.progressFill} style={{ width: `${progress}%` }} />
				</div>

				{step <= questions.length && currentQuestion && (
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
								Step: {step} / {questions.length}
							</div>
						</div>

						<div className={styles.right}>
							<div className={styles.options}>
								{currentQuestion.options.map((opt) => (
									<button
										key={opt.value}
										onClick={() => handleAnswer(opt.value)}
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
									onClick={goBack}
									disabled={step === 1}
									className={`${styles.btn} ${step === 1 ? styles.btnDisabled : ''}`}
								>
									Back
								</button>

								<button
									type='button'
									onClick={() => setStep(step < questions.length ? step + 1 : questions.length + 1)}
									disabled={!answers[currentQuestion.id]}
									className={`${styles.btn} ${styles.btnPrimary} ${!hasAnswer ? styles.btnDisabled : ''}`}
								>
									Next
								</button>
							</div>
						</div>
					</motion.div>
				)}

				{isFormStep && (
					<motion.div
						key='form'
						initial={{ opacity: 0, x: 40 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.35 }}
						className={styles.grid}
					>
						<div className={styles.left}>
							<h2 className={styles.question}>One last step</h2>
							<p className={styles.description}>Enter your name and phone to see the result</p>
							<div className={styles.stepInfo}>
								Step: {step} / {questions.length + 1}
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
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.5 }}
						className={styles.result}
					>
						<h2>Your result</h2>
						<p className={styles.score}>
							{totalPoints} of {questions.length} points
						</p>
						{(() => {
							const percent = Math.round((totalPoints / questions.length) * 100);

							if (percent <= 29) {
								return (
									<div className={styles.resultDescription}>
										<h3>Level 1: Beginner</h3>
										<br />
										<p>
											<b>Approximate skill:</b> Knowledge of individual words and simple phrases. Communication is
											possible only in very limited everyday situations with active help from the interlocutor.
											Understanding of speech or text is fragmentary.
										</p>
										<br />
										<p>
											<b>Recommendation:</b>
											<br />
											<br />
											<b>Where to start:</b> You need the basics. Focus on basic grammar (the verb "to be", Present
											Simple, articles, building simple sentences) and the most necessary vocabulary (family, home, food,
											actions). Ideal choices:
											<br />
											<br />
										</p>
										<p>
											1. Courses for beginners (A0-A1). <br />
											2. Flashcard apps (Anki, Quizlet) with beginner topics. <br />
											3. Simple videos for children or educational YouTube clips (like "English for Beginners").
										</p>
										<br />
										<p>
											<b>Main goal:</b> learn to build affirmative, negative, and interrogative sentences in the present
											tense.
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

							if (percent >= 30 && percent <= 58) {
								return (
									<div className={styles.resultDescription}>
										<h3>Level 2: Elementary</h3>
										<br />
										<p>
											<b>Approximate skill:</b> You understand the main point of simple sentences and can maintain a
											conversation on familiar topics (self, family, work), but with long pauses and mistakes. There is a
											basic understanding of several grammatical tenses, but their application is unstable.
										</p>
										<br />
										<p>
											<b>Recommendation:</b>
											<br />
											<br />
											<b>Strengthening the foundation:</b> You need to systematize and consolidate basic grammar (Past
											Simple, Future Simple, modal verbs can/must, constructions like "would like to"). Increase your
											vocabulary.
											<br />
											<br />
										</p>
										<p>
											1. A1-A2 level textbooks (Headway, English File). <br />
											2. Practice listening through short dialogues with subtitles. <br />
											3. Try reading adapted literature for your level.
										</p>
										<br />
										<p>
											<b>Main goal:</b> confidently use 3-4 basic tenses and expand your active vocabulary to 1000-1500
											words.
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

							if (percent >= 59 && percent <= 82) {
								return (
									<div className={styles.resultDescription}>
										<h3>Level 3: Intermediate</h3>
										<br />
										<p>
											<b>Approximate skill:</b> You can clearly express your thoughts in most everyday situations (work,
											study, travel). You understand the main content of complex texts on familiar topics. Literacy has
											grown significantly, but errors in complex structures and word choice are still possible.
										</p>
										<br />
										<p>
											<b>Recommendation:</b>
											<br />
											<br />
											<b>Breakthrough to fluency:</b> Now the key is practice, practice, and more practice. Shift your
											focus from studying rules to using them.
											<br />
											<br />
										</p>
										<p>
											1. Listening: Watch series/movies in English with English subtitles. <br />
											2. Speaking: Find a conversation partner (Tandem, HelloTalk) or a tutor for regular conversations. <br />
											3. Grammar: Work on "weak spots" — conditional sentences (if), indirect speech, passive voice.
										</p>
										<br />
										<p>
											<b>Main goal:</b> overcome the language barrier and start thinking in English in simple situations.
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

							if (percent >= 83 && percent <= 94) {
								return (
									<div className={styles.resultDescription}>
										<h3>Level 4: Upper-Intermediate</h3>
										<br />
										<p>
											<b>Approximate skill:</b> You are confident in the language in social, work, and academic spheres.
											You can clearly and in detail state your thoughts on a wide range of issues, understand complex
											texts, including technical ones in your specialty. Speech is literate, mistakes are rare and do not
											interfere with understanding.
										</p>
										<br />
										<p>
											<b>Recommendation:</b>
											<br />
											<br />
											<b>From confidence to mastery:</b> Work on fluency, richness of language, and understanding of
											nuances.
											<br />
											<br />
										</p>
										<p>
											1. Vocabulary: Learn synonyms, idioms, and phrasal verbs to sound more natural. <br />
											2. Content: Switch to original, unadapted content — podcasts, documentaries, articles in The
											Guardian, BBC, educational YouTube channels. <br />
											3. Writing: Practice drafting complex texts (essays, reports, business letters).
										</p>
										<br />
										<p>
											<b>Main goal:</b> reach a level sufficient for working or studying in an English-speaking
											environment.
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

							if (percent >= 95) {
								return (
									<div className={styles.resultDescription}>
										<h3>Level 5: Advanced</h3>
										<br />
										<p>
											<b>Approximate skill:</b> Fluency in the language. You understand practically everything heard and
											read, including hidden meanings and irony. You can spontaneously and fluently express thoughts,
											accurately choosing words even in the most complex situations. Grammatical errors are minimal.
										</p>
										<br />
										<p>
											<b>Recommendation:</b>
											<br />
											<br />
											<b>Maintenance and polishing:</b> Your task is not to fall below this level and continue to improve
											in specialized areas.
											<br />
											<br />
										</p>
										<p>
											1. Specialization: In-depth study of professional vocabulary, preparation for international exams
											(CAE, CPE, IELTS 8.0+), if needed. <br />
											2. Nuances: Work on accent, study slang, and cultural features of different countries. <br />
											3. Immersion: Use English as a tool for further development — take online courses in your
											profession on Coursera/EdX, read specialized literature, engage in conferences.
										</p>
										<br />
										<p>
											<b>Main goal:</b> use the language at a level close to that of a native speaker for any professional
											and personal goals.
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
