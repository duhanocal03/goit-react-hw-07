import { useDispatch } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { addContact } from "../../redux/contactsOps"; // Redux Ops dosyasından import
import css from "./ContactForm.module.css";

// Form doğrulama şeması (Yup)
const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Too Short!")
    .max(50, "Too Long!")
    .required("Required"),
  number: Yup.string()
    .min(3, "Too Short!")
    .max(50, "Too Long!")
    .required("Required"),
});

const ContactForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    // Backend'e veriyi gönderiyoruz
    // Backend kendisi ID atayacağı için nanoid() kullanmıyoruz
    dispatch(addContact({ 
      name: values.name, 
      number: values.number 
    }));
    
    actions.resetForm();
  };

  return (
    <Formik
      initialValues={{ name: "", number: "" }}
      validationSchema={ContactSchema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <div className={css.fieldWrapper}>
          <label htmlFor="name" className={css.label}>Name</label>
          <Field 
            type="text" 
            name="name" 
            id="name" 
            className={css.input} 
          />
          <ErrorMessage name="name" component="span" className={css.error} />
        </div>

        <div className={css.fieldWrapper}>
          <label htmlFor="number" className={css.label}>Number</label>
          <Field 
            type="text" 
            name="number" 
            id="number" 
            className={css.input} 
          />
          <ErrorMessage name="number" component="span" className={css.error} />
        </div>

        <button type="submit" className={css.btn}>
          Add Contact
        </button>
      </Form>
    </Formik>
  );
};

export default ContactForm;