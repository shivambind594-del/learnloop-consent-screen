import { useEffect, useState } from "react";

function loadChoices() {
  try {
    const saved = JSON.parse(localStorage.getItem("learnloop-choices"));
    if (
      saved &&
      typeof saved.account === "boolean" &&
      typeof saved.offers === "boolean" &&
      typeof saved.parent === "boolean"
    ) {
      return saved;
    }
  } catch {
    return null;
  }
  return null;
}
function App() {
  const [choices, setChoices] = useState(loadChoices);
  const [page, setPage] = useState(choices ? "choices" : "consent");
  const [account, setAccount] = useState(choices?.account ?? false);
  const [offers, setOffers] = useState(choices?.offers ?? false);
  const [parent, setParent] = useState(choices?.parent ?? false);

  useEffect(() => {
    if (!choices) return;
    try {
      localStorage.setItem("learnloop-choices", JSON.stringify(choices));
    } catch {
      console.warn("Browser storage is unavailable. Choices will last for this session only.");
    }
  }, [choices]);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setChoices({ account, offers, parent });
    setMessage("");
    setPage("choices");
  }

  function turnOff(key) {
    setChoices((previous) => ({
      ...previous,
      [key]: false,
    }));

    if (key === "account") setAccount(false);
    if (key === "offers") setOffers(false);
    if (key === "parent") setParent(false);

    setMessage(
      key === "account"
        ? "Account consent turned off. In a real app, your account and reminders would be stopped."
        : "Your choice has been turned off."
    );
  }

  if (page === "notice") {
    return (
      <main className="container">
        <h1>Full notice</h1>

        <h2>Account and class reminders</h2>
        <p>
          LearnLoop uses your account details to create your
          account and send class reminders.
        </p>

        <h2>Email offers</h2>
        <p>
          If you choose this option, LearnLoop will send
          you offers by email.
        </p>

        <h2>Learning progress</h2>
        <p>
          If you choose this option, your learning progress
          can be shared with your parent or guardian.
        </p>

        <p>You can turn off your choices on the My choices page.</p>

        <button onClick={() => setPage("consent")}>
          Back to consent
        </button>
      </main>
    );
  }

  if (page === "choices" && choices) {
    const options = [
      {
        key: "account",
        text: "Create my account and send me my class reminders",
      },
      {
        key: "offers",
        text: "Send me offers by email",
      },
      {
        key: "parent",
        text: "Share my learning progress with my parent or guardian",
      },
    ];

    return (
      <main className="container choices-page">
        <h1>My choices</h1>
        <p>Review or turn off your saved choices.</p>

        {options.map((option) => (
          <section className="choice-item" key={option.key}>
            <h3>{option.text}</h3>

            <span
              className={choices[option.key] ? "badge on" : "badge off"}
            >
              {choices[option.key] ? "On" : "Off"}
            </span>

            {choices[option.key] && (
              <button
                className="turn-off"
                aria-label={`Turn off ${option.text}`}
                onClick={() => turnOff(option.key)}
              >
                Turn off
              </button>
            )}
          </section>
        ))}

        <p role="status">{message}</p>

        <button onClick={() => setPage("consent")}>
          Back to consent
        </button>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>LearnLoop</h1>
      <h2>Your consent</h2>
      <p>Choose what you want to allow.</p>

      <form onSubmit={handleSubmit}>
        <label>
          <input
            type="checkbox"
            checked={account}
            onChange={(e) => setAccount(e.target.checked)}
            required
          />
          Create my account and send me my class reminders
        </label>
        <small>Required to create your account</small>

        <label>
          <input
            type="checkbox"
            checked={offers}
            onChange={(e) => setOffers(e.target.checked)}
          />
          Send me offers by email
        </label>
        <small>Optional</small>

        <label>
          <input
            type="checkbox"
            checked={parent}
            onChange={(e) => setParent(e.target.checked)}
          />
          Share my learning progress with my parent or guardian
        </label>
        <small>Optional</small>

        <p>
          <a
            href="#notice"
            onClick={(e) => {
              e.preventDefault();
              setPage("notice");
            }}
          >
            Read the full notice
          </a>
        </p>

        <button type="submit">Save my choices</button>
      </form>

      {choices && (
        <p>
          <button onClick={() => setPage("choices")}>
            My choices
          </button>
        </p>
      )}
    </main>
  );
}

export default App;
