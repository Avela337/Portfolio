
const display = document.getElementById('display');
const buttonsContainer = document.querySelector('.buttons');


buttonsContainer.addEventListener('click', (event) => {
  
  if (!event.target.matches('button')) return;

  const button = event.target;
  const action = button.dataset.action;
  const value = button.dataset.value;
  const currentText = display.textContent;

  
  if (action === 'clear') {
    display.textContent = '0';
  } 
  
  else if (action === 'delete') {
    if (currentText.length === 1 || currentText === 'Error') {
      display.textContent = '0';
    } else {
      display.textContent = currentText.slice(0, -1);
    }
  } 
  
  else if (action === 'append') {
    
    if (currentText === '0' || currentText === 'Error') {
      display.textContent = value;
    } else {
      display.textContent += value;
    }
  } 
  
  else if (action === 'calculate') {
    try {
      
      const result = new Function(`return ${currentText}`)();
      
      
      display.textContent = Number.isInteger(result) ? result : parseFloat(result.toFixed(8));
    } catch {
      display.textContent = 'Error';
    }
  }
});
