const form = document.getElementById('wolForm');
const resultDiv = document.getElementById('result');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const macAddress = document.getElementById('macAddress').value.trim();
  const ip = document.getElementById('ip').value.trim() || '255.255.255.255';
  const port = document.getElementById('port').value.trim() || '9';

  // URL actualizada con tu nueva API
  const url = `https://hola.loca.lt/api/wake?macAddress=${encodeURIComponent(macAddress)}&ip=${encodeURIComponent(ip)}&port=${encodeURIComponent(port)}`;

  try {
    const response = await fetch(url);
    
    // Verificar el tipo de contenido de la respuesta
    const contentType = response.headers.get('content-type');
    
    if (contentType && contentType.includes('application/json')) {
      const data = await response.json();
      
      if (response.ok) {
        resultDiv.textContent = data.message || 'Magic packet enviado con éxito.';
        resultDiv.style.backgroundColor = '#d4edda';
        resultDiv.style.color = '#155724';
      } else {
        resultDiv.textContent = data.error || 'Error al enviar Magic packet.';
        resultDiv.style.backgroundColor = '#f8d7da';
        resultDiv.style.color = '#721c24';
      }
    } else {
      // Si no es JSON, obtener el texto plano
      const text = await response.text();
      
      if (response.ok) {
        resultDiv.textContent = 'Magic packet enviado. Respuesta: ' + text.substring(0, 100);
        resultDiv.style.backgroundColor = '#d4edda';
        resultDiv.style.color = '#155724';
      } else {
        resultDiv.textContent = 'Error: ' + text.substring(0, 100);
        resultDiv.style.backgroundColor = '#f8d7da';
        resultDiv.style.color = '#721c24';
      }
    }
  } catch (error) {
    resultDiv.textContent = 'Error en la petición: ' + error.message;
    resultDiv.style.backgroundColor = '#f8d7da';
    resultDiv.style.color = '#721c24';
  }
});