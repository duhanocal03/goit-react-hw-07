import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/contactsOps";
import css from "./Contact.module.css";

const Contact = ({ data: { id, name, number } }) => {
  const dispatch = useDispatch();

  // Silme işlemini başlatan fonksiyon
  const handleDelete = () => {
    // deleteContact artık backend'e DELETE isteği atan bir thunk'tır
    dispatch(deleteContact(id));
  };

  return (
    <div className={css.card}>
      <div className={css.info}>
        <p className={css.name}>👤 {name}</p>
        <p className={css.number}>📞 {number}</p>
      </div>
      <button 
        className={css.deleteBtn} 
        onClick={handleDelete}
        type="button"
      >
        Delete
      </button>
    </div>
  );
};

export default Contact;