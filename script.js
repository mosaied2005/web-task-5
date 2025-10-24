// ===== HTML STRUCTURE =====
document.body.innerHTML = `
  <div class="container">
    <h1>projects</h1>
    <div class="grid">
      ${Array.from({ length: 18 }, (_, i) => `
        <div class="card">
          <h2>project ${i + 1}</h2>
          <p>mohamed</p>
        </div>
      `).join('')}
    </div>
  </div>
`;

// ===== CSS STYLING =====
const style = document.createElement('style');
style.textContent = `
  body {
    margin: 0;
    font-family: Arial, sans-serif;
    background-color: #add8e6; /* لبني فاتح */
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
  }

  .container {
    text-align: center;
    width: 90%;
  }

  h1 {
    color: #3a0088;
    font-size: 2.5rem;
    margin-bottom: 40px;
    text-transform: capitalize;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 20px;
    justify-items: center;
  }

  .card {
    background-color: white;
    border-radius: 10px;
    padding: 20px 0;
    width: 150px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    transition: transform 0.2s ease;
  }

  .card:hover {
    transform: translateY(-5px);
  }

  .card h2 {
    margin: 0;
    color: #3a0088;
    font-size: 18px;
  }

  .card p {
    margin: 5px 0 0;
    color: #3a0088;
    font-weight: bold;
  }
`;
document.head.appendChild(style);
