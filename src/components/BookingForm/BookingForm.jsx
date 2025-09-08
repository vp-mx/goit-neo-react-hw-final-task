import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import styles from './BookingForm.module.css';

const BookingForm = ({ camper }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: null,
    comment: '',
  });
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDateChange = date => {
    setFormData(prev => ({
      ...prev,
      date: date,
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    setSuccessMessage(`${camper?.name || 'Camper'} successfully booked!`);
    setTimeout(() => {
      setSuccessMessage('');
      setFormData({
        name: '',
        email: '',
        date: null,
        comment: '',
      });
    }, 4000);

    setIsSubmitting(false);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <p className={styles.title}>Book your campervan now</p>
      <p className={styles.subtitle}>
        Stay connected! We are always ready to help you.
      </p>

      <label className={styles.label}>
        <input
          className={styles.input}
          type='text'
          name='name'
          value={formData.name}
          onChange={handleInputChange}
          placeholder='Name*'
          required
        />
      </label>

      <label className={styles.label}>
        <input
          className={styles.input}
          type='email'
          name='email'
          value={formData.email}
          onChange={handleInputChange}
          placeholder='Email*'
          required
        />
      </label>

      <label className={styles.label}>
        <DatePicker
          className={styles.input}
          selected={formData.date}
          onChange={handleDateChange}
          placeholderText='Booking date*'
          dateFormat='MMMM d, yyyy'
          required
        />
      </label>

      <label className={styles.label}>
        <textarea
          className={`${styles.input} ${styles.textarea}`}
          name='comment'
          value={formData.comment}
          onChange={handleInputChange}
          placeholder='Comment'
          rows='4'
        />
      </label>

      <div className={styles.buttonWrapper}>
        <button type='submit' className={styles.button} disabled={isSubmitting}>
          {isSubmitting ? 'Booking...' : 'Send'}
        </button>
      </div>

      {successMessage && <p className={styles.success}>{successMessage}</p>}
    </form>
  );
};

export default BookingForm;
