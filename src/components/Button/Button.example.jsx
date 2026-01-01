import React, { useState } from 'react';
import Button from './Button';

/**
 * Example usage of the Button component with loading state
 */
const ButtonExample = () => {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    // Simulate an async operation
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <div style={{ padding: '20px', display: 'flex', gap: '10px', flexDirection: 'column' }}>
      <h3>Button Component Examples</h3>
      
      {/* Normal button */}
      <Button onClick={handleClick}>
        Click Me
      </Button>

      {/* Button with loading state */}
      <Button loading={loading} onClick={handleClick}>
        Submit Form
      </Button>

      {/* Button with custom className */}
      <Button 
        loading={loading} 
        className="custom-button"
        style={{ background: '#5b656f', color: '#ffffff', padding: '10px 20px', border: 'none' }}
      >
        Save Changes
      </Button>

      {/* Disabled button */}
      <Button disabled>
        Disabled Button
      </Button>
    </div>
  );
};

export default ButtonExample;

