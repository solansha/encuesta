const TextAnswer = ({ questionId }) => (
  <>
    <label htmlFor={`question-${questionId}-text`}>Tu respuesta</label>
    <textarea
      id={`question-${questionId}-text`}
      name={`question-${questionId}`}
      rows="4"
    />
  </>
);
export default TextAnswer;
