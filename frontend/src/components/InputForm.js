import React, { useState } from 'react';
import axios from 'axios';

const InputForm = ({ onResult, onLoading, onError, onReset }) => {
  const [formData, setFormData] = useState({
    option1: '',
    option2: '',
    city: '',
    monthlyIncome: '',
    age: '',
    riskTolerance: 'Medium'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.option1.trim() || !formData.option2.trim()) {
      onError('Please fill in both Option 1 and Option 2');
      return;
    }

    onLoading(true);
    onError('');

    try {
      const response = await axios.post('/api/generate-decision', {
        option1: formData.option1.trim(),
        option2: formData.option2.trim(),
        city: formData.city.trim(),
        monthlyIncome: formData.monthlyIncome.trim(),
        age: formData.age ? parseInt(formData.age) : null,
        riskTolerance: formData.riskTolerance
      });

      onResult(response.data.result);
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Something went wrong. Please try again.';
      onError(errorMessage);
    } finally {
      onLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      option1: '',
      option2: '',
      city: '',
      monthlyIncome: '',
      age: '',
      riskTolerance: 'Medium'
    });
    onReset();
  };

  return (
    <div className="input-form">
      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <h2>Compare Your Options</h2>
          
          <div className="form-group">
            <label htmlFor="option1">Option 1 *</label>
            <textarea
              id="option1"
              name="option1"
              value={formData.option1}
              onChange={handleChange}
              placeholder="Describe your first option... (e.g., 'Continue my current part-time job while studying')"
              rows="4"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="option2">Option 2 *</label>
            <textarea
              id="option2"
              name="option2"
              value={formData.option2}
              onChange={handleChange}
              placeholder="Describe your second option... (e.g., 'Quit my job and focus full-time on learning software development')"
              rows="4"
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Additional Context (Optional)</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">Current City</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="e.g., New York, San Francisco"
              />
            </div>

            <div className="form-group">
              <label htmlFor="monthlyIncome">Current Monthly Income</label>
              <input
                type="text"
                id="monthlyIncome"
                name="monthlyIncome"
                value={formData.monthlyIncome}
                onChange={handleChange}
                placeholder="e.g., 3000"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                min="1"
                max="120"
                placeholder="e.g., 25"
              />
            </div>

            <div className="form-group">
              <label htmlFor="riskTolerance">Risk Tolerance</label>
              <select
                id="riskTolerance"
                name="riskTolerance"
                value={formData.riskTolerance}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>
        </div>

        <div className="button-group">
          <button type="submit" className="submit-btn">
            Generate Decision
          </button>
          <button type="button" onClick={handleReset} className="reset-btn">
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;