import React, { useState } from 'react';
import Button from './Button';
import './ButtonDemo.css';

const ButtonDemo = () => {
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [loading3, setLoading3] = useState(false);

  const simulateAsync = (setLoading, duration = 2000) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, duration);
  };

  return (
    <div className="button-demo">
      <div className="button-demo__container">
        <h1>Button Component Demo</h1>
        <p className="button-demo__subtitle">
          Testing the loading state functionality
        </p>

        <div className="button-demo__section">
          <h2>1. Basic Button (No Loading)</h2>
          <Button onClick={() => alert('Button clicked!')}>
            Normal Button
          </Button>
        </div>

        <div className="button-demo__section">
          <h2>2. Button with Loading State</h2>
          <p>Click to see the loading spinner (2 seconds)</p>
          <Button 
            loading={loading1} 
            onClick={() => simulateAsync(setLoading1)}
          >
            Submit Form
          </Button>
        </div>

        <div className="button-demo__section">
          <h2>3. Styled Button with Loading</h2>
          <p>Button with custom styling and loading state</p>
          <Button 
            loading={loading2} 
            onClick={() => simulateAsync(setLoading2, 3000)}
            className="button-demo__styled"
          >
            Save Changes
          </Button>
        </div>

        <div className="button-demo__section">
          <h2>4. Disabled Button</h2>
          <Button disabled>
            Disabled Button
          </Button>
        </div>

        <div className="button-demo__section">
          <h2>5. Multiple Buttons</h2>
          <p>Test multiple buttons independently</p>
          <div className="button-demo__group">
            <Button 
              loading={loading3} 
              onClick={() => simulateAsync(setLoading3)}
            >
              Button 1
            </Button>
            <Button 
              loading={loading1} 
              onClick={() => simulateAsync(setLoading1)}
            >
              Button 2
            </Button>
            <Button 
              loading={loading2} 
              onClick={() => simulateAsync(setLoading2)}
            >
              Button 3
            </Button>
          </div>
        </div>

        <div className="button-demo__section">
          <h2>6. Form Submission Example</h2>
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              simulateAsync(setLoading1, 2500);
            }}
          >
            <input 
              type="text" 
              placeholder="Enter your name" 
              style={{ 
                padding: '10px', 
                marginRight: '10px', 
                border: '1px solid #ccc',
                borderRadius: '4px'
              }} 
            />
            <Button 
              type="submit" 
              loading={loading1}
            >
              Submit
            </Button>
          </form>
        </div>

        <div className="button-demo__features">
          <h2>✅ Features Demonstrated:</h2>
          <ul>
            <li>✓ Loading spinner appears when loading={true}</li>
            <li>✓ Button text is hidden during loading</li>
            <li>✓ Button is disabled during loading</li>
            <li>✓ Spinner is centered in the button</li>
            <li>✓ Smooth spin animation</li>
            <li>✓ Works with all button props (onClick, type, className, etc.)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ButtonDemo;

