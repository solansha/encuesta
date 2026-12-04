const TextAnswer = ({ questionId, onAnswer }) => (
  <>
    <label htmlFor={`question-${questionId}-text`}>Tu respuesta</label>
    <textarea
      id={`question-${questionId}-text`}
      name={`question-${questionId}`}
      rows="4"
      onChange={(event) => onAnswer(questionId, event.target.value)}
    />
  </>
);
export default TextAnswer;