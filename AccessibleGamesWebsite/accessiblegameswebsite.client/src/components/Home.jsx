import Button from './ui/Button.jsx';

function Home() {
  return (
    <div>
      <h1>Welcome to AccFindr</h1>
      <p className="platform-desc text-grey">Your accessible mobile game discovery platform designed for users with hearing and dexterity impairments.</p>
      <div className="gap-4">
        <Button buttonText="Browse" onClick={() => { window.location.href = '#'; }} className="button-dark" />
        <Button buttonText="Register" onClick={() => { window.location.href = '#'; }} className="button-light" />
      </div>
    </div>
  );
}

export default Home;