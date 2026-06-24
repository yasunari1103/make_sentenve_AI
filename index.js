function generateRandomString(length = Math.floor(Math.random() * 10) + 1) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

const pTag = document.getElementById('output-text');
const button = document.getElementById('add-btn');

button.addEventListener('click', () => {
    setInterval(() => {
            const randomChar = generateRandomString(); 
            pTag.textContent += randomChar; 
        }, 2);
});