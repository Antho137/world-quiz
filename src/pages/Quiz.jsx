import { useState, useEffect } from 'react';
import { questions } from '../components/Questions';
import { Link } from 'react-router-dom';

export default function Quiz() {

	const [currentQuestion, setCurrentQuestion] = useState(0);
	const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(50);
	const [showScore, setShowScore] = useState(false);

	const handleAnswerOptionClick = (isCorrect) => {
		if (isCorrect) {
			setScore(score + 1);
		}

		const nextQuestion = currentQuestion + 1;
		if (nextQuestion < questions.length) {
			setCurrentQuestion(nextQuestion);
		} else {
			setShowScore(true);
		}
	};
	
	useEffect(() => {
		const countdownTimer = setTimeout(() => {
		    if (timeLeft > 0) {
		        setTimeLeft(timeLeft - 1);
		    } else if (timeLeft === 0) {
		        setShowScore(true);
		    }
    	}, 1000);
		return () => clearTimeout(countdownTimer);
	}, [timeLeft, currentQuestion]);

	return (
		<div className='bg-blue-900 min-w-80 sm:w-140 min-h-50 p-5 shadow flex justify-center gap-5 mx-auto mt-10 rounded-md'>
			{showScore ? (
				<div className='flex flex-col items-center text-white'>
					<h2 className='text-2xl mb-2'>Result</h2>
					<p className='text-blue-300'>Your score is {score} / {questions.length}</p>
					<button 
                        className='bg-blue-600 text-md px-4 pt-1 pb-2 my-5 rounded-sm'
                    >
					    <Link to='/'>
					        Restart Quiz
					    </Link>
                    </button>
				</div>
			) : ( 
				<>
					<div className='relative w-full text-white'>
						<div className='mb-5'>
							<span className='text-[28px]'>Question {currentQuestion + 1}</span>/{questions.length}
						</div>			
						<div className='mb-3'>
							<p>{questions[currentQuestion].questionText}</p>
						</div>
						<div className='text-blue-300'>
							<p className='my-4'>Time left: {timeLeft} seconds</p>
                        </div>
					</div>
					<div className='w-full flex flex-col justify-between'>
						{questions[currentQuestion].answerOptions.map((answerOption, index) => (
							<button 
							    key={index}
                                onClick={() => handleAnswerOptionClick(answerOption.isCorrect)}
                                className='bg-blue-600 text-start text-white px-4 pt-1 pb-2 m-1 rounded-sm cursor-pointer'
                            >
                                {answerOption.answerText}
                            </button>
						))}
					</div>
				</>				
			)}
		</div>
	);
}
