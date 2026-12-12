const form = document.querySelector("form")!;
form.onsubmit = async (e) => {
  e.preventDefault();
  const button = form.querySelector("button")!;
  const state = form.querySelector("p")!;
  const data = Object.fromEntries(
    Array.from(new FormData(form), ([key, value]) => [
      key,
      String(value).trim(),
    ]),
  );
  if (!data.name || !data.message) {
    state.textContent = "Please enter your name and message.";
    return;
  }
  button.disabled = true;
  state.textContent = "Sending…";
  try {
    const result = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(22000),
    });
    if (
      !result.ok ||
      (await result.json()).message !== "Email sent successfully"
    )
      throw Error();
    state.textContent = "Message sent. Thank you!";
    form.reset();
  } catch {
    state.textContent = "Couldn’t send. Please try again or email me directly.";
  } finally {
    button.disabled = false;
  }
};
