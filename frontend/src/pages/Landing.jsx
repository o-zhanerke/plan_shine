import logo from '../assets/logo.svg'
export default function Landing() {
  return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
        <img style={{width: "250px"}} src={logo} alt="Logo" />
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Plan & Shine</h1>
      <p>Сайт для управления задачами и вдохновения цитатами и советами.</p>
    </div>
  )
}