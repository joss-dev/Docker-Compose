document.addEventListener('DOMContentLoaded', () => {
  
  const visitButton = document.getElementById('visitButton');
  const resultDiv = document.getElementById('result');

  const getVisits = async () => {
    try {
      const response = await fetch('/api/visits');
      
      if (!response.ok) {
        throw new Error('No se pudo conectar al backend');
      }
      
      const data = await response.json();
      resultDiv.textContent = data.message;

    } catch (error) {
      console.error('Error:', error);
      resultDiv.textContent = 'Error al cargar los datos. ¿El backend está funcionando?';
    }
  };


  visitButton.addEventListener('click', getVisits);
  getVisits();
});