const AdminQuestionForm = () => (
  <form className="admin-form">
    <label htmlFor="admin-text">Texto de la pregunta</label>
    <input id="admin-text" name="text" type="text" />

    <label htmlFor="admin-type">Tipo</label>
    <select id="admin-type" name="type">
      <option value="single">Opción única</option>
      <option value="text">Texto</option>
    </select>

    <label htmlFor="admin-options">Opciones (una por línea)</label>
    <textarea id="admin-options" name="options" rows="4" />

    <label htmlFor="admin-required">
      <input id="admin-required" name="required" type="checkbox" /> Obligatoria
    </label>

    <button type="submit">Agregar pregunta</button>
  </form>
);
export default AdminQuestionForm;