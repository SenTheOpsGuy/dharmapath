export default function LandingTest() {
  return (
    <div style={{padding: '20px', backgroundColor: 'white', color: 'black'}}>
      <h1>DharmaPath Landing Test</h1>
      <p>If you see this, React is working with the full router setup!</p>
      
      <div style={{marginTop: '20px'}}>
        <button style={{padding: '10px 20px', backgroundColor: '#orange', color: 'white', border: 'none', borderRadius: '5px', marginRight: '10px'}}>
          Sign Up
        </button>
        <button style={{padding: '10px 20px', backgroundColor: '#gray', color: 'white', border: 'none', borderRadius: '5px'}}>
          Login
        </button>
      </div>
      
      <div style={{marginTop: '20px'}}>
        <h2>Products Test:</h2>
        <div style={{border: '1px solid #ccc', padding: '10px', margin: '10px 0'}}>
          <h3>Sacred Mala</h3>
          <p>Test product for meditation</p>
        </div>
      </div>
    </div>
  );
}