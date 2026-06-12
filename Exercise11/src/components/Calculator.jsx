import { useState } from 'react';

function Calculator() {
  const [firstNum, setFirstNum] = useState('');
  const [secondNum, setSecondNum] = useState('');
  const [operator, setOperator] = useState('+');
  const [result, setResult] = useState('');

  const handleCompute = () => {
    const num1 = parseFloat(firstNum);
    const num2 = parseFloat(secondNum);

    if (isNaN(num1) || !firstNum) {
        setResult('Error (First number invalid)');
        return;
    }
    if (isNaN(num2) || !secondNum) {
        setResult('Error (Second number invalid)');
        return;
    }

    let res; 
    switch (operator) {
      case '+': res = num1 + num2; break;
      case '-': res = num1 - num2; break;
      case '*': res = num1 * num2; break;
      case '/': 
        if (num2 === 0) {
          setResult('Cannot divide by zero');
          return;
        }
        res = num1 / num2; 
        break;
      default: res = 0;
    }
    setResult(res);
  };

  return (
    <div style={{ marginTop: '30px', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <table style={{ borderCollapse: 'collapse' }}>
        <tbody>
          <tr>
            <td>First:</td>
            <td>
              <input type="number" value={firstNum} onChange={(e) => setFirstNum(e.target.value)} style={{ width: '150px' }} />
            </td>
          </tr>
          <tr>
            <td>Second:</td>
            <td>
              <input type="number" value={secondNum} onChange={(e) => setSecondNum(e.target.value)} style={{ width: '150px' }} />
            </td>
          </tr>
          <tr>
            <td>Operator:</td>
            <td>
              <select value={operator} onChange={(e) => setOperator(e.target.value)} style={{ width: '60px' }}>
                <option value="+">+</option>
                <option value="-">-</option>
                <option value="*">x</option>
                <option value="/">÷</option>
              </select>
            </td>
          </tr>
          <tr>
            <td></td>
            <td>
              <button onClick={handleCompute} style={{ marginTop: '5px' }}>Compute</button>
            </td>
          </tr>
          <tr>
            <td style={{ paddingTop: '10px' }}>Result:</td>
            <td style={{ paddingTop: '10px' }}>
              <input type="text" readOnly value={result} style={{ width: '150px', backgroundColor: '#f0f0f0' }} />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Calculator;