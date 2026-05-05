import { useState } from 'react';

function CardNumberInput({ number, onChange, error }) {
  return (
    <input
      style={{ border: error ? '1px solid red' : '' }}
      value={number}
      onChange={onChange}
      placeholder="Номер карты"
    />
  );
}

function ExpiryDateInput({ expiry, onChange, error }) {
  return (
    <input
      style={{ border: error ? '1px solid red' : '' }}
      value={expiry}
      onChange={onChange}
      placeholder="MM/YY"
    />
  );
}

function CVCInput({ cvc, onChange, error }) {
  return (
    <input
      style={{ border: error ? '1px solid red' : '' }}
      value={cvc}
      onChange={onChange}
      placeholder="CVC"
    />
  );
}

export default function PaymentForm() {
  const [value, setValue] = useState({
    number: '',
    expiry: '',
    cvc: '',
  });
  const [submittedData, setSubmittedData] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e, field) => {
    setValue({
      ...value,
      [field]: e.target.value,
    });

    setErrors({ ...errors, [field]: false });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = {
      number: value.number.trim() === '',
      expiry: value.expiry.trim() === '',
      cvc: value.cvc.trim() === '',
    };

    setErrors(validationErrors);

    const hasError =
      validationErrors.number || validationErrors.expiry || validationErrors.cvc;

    if (hasError) {
      setSubmittedData(null);
      return;
    }

    setSubmittedData(value);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <CardNumberInput
          number={value.number}
          onChange={(e) => handleChange(e, 'number')}
          error={errors.number}
        />
        <ExpiryDateInput
          expiry={value.expiry}
          onChange={(e) => handleChange(e, 'expiry')}
          error={errors.expiry}
        />
        <CVCInput
          cvc={value.cvc}
          onChange={(e) => handleChange(e, 'cvc')}
          error={errors.cvc}
        />
        <button type="submit">Оплатить</button>
      </form>

      {submittedData && (
        <>
          <p>number: {submittedData.number}</p>
          <p>expiry: {submittedData.expiry}</p>
          <p>cvc: {submittedData.cvc}</p>
        </>
      )}
    </>
  );
}
