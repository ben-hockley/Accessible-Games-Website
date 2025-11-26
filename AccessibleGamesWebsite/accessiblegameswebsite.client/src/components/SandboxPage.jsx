import ReviewsContainer from "./ui/ReviewsContainer";

function SandboxPage({ dark }) {
  return (
    <div className="p-15">
      <h1>Sandbox Page</h1>
      <p>This is a sandbox page for testing and experimentation.</p>

      <ReviewsContainer dark={dark} />
    </div>
  );
}

export default SandboxPage;