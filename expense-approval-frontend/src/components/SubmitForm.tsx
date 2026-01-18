import { useState } from 'react';

interface Props {
  onSubmit: (payload: {
    employeeId: string;
    amount: number;
    description: string;
    receiptDate: string;
  }) => void;
  employeeId: string;
}

const SubmitForm = ({ onSubmit, employeeId }: Props) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [receiptDate, setReceiptDate] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({
      employeeId,
      amount: Number(amount),
      description,
      receiptDate
    });
    setAmount('');
    setDescription('');
    setReceiptDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Submit Expense Request</h2>
      <label>
        Amount
        <input
          type="number"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          required
        />
      </label>
      <label>
        Description
        <input
          type="text"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />
      </label>
      <label>
        Receipt Date
        <input
          type="date"
          value={receiptDate}
          onChange={(event) => setReceiptDate(event.target.value)}
          required
        />
      </label>
      <button type="submit">Submit Expense</button>
    </form>
  );
};

export default SubmitForm;
