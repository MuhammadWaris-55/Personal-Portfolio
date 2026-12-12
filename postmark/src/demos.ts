const status = document.querySelector<HTMLElement>("[role=status]");
function modes(change: (i: number) => void) {
  const buttons = document.querySelectorAll<HTMLButtonElement>(".modes button");
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        buttons.forEach((v) => v.setAttribute("aria-pressed", String(v === b)));
        change(i);
      }),
  );
}
const diff = document.querySelector<HTMLElement>("#diff");
if (diff && status) {
  const choices = diff.querySelectorAll("button");
  function resetChoices() {
    choices.forEach((button, i) => {
      button.hidden = false;
      button.textContent = i ? "Approve" : "Reject";
    });
  }
  modes((i) => {
    resetChoices();
    diff.hidden = i !== 0;
    status.textContent = [
      "",
      "1. Locate the title in config.ts. 2. Change it to Print. 3. Verify the browser tab. No files changed.",
      "The title lives in config.ts. The current value is “Draft”. No files changed.",
    ][i];
  });
  choices.forEach(
    (b, i) =>
      (b.onclick = () => {
        const reset = b.textContent === "Reset";
        status.textContent = reset
          ? ""
          : i
            ? "Approved. The title is now “Print”."
            : "Rejected. The title is still “Draft”.";
        if (reset) resetChoices();
        else {
          choices[1 - i].hidden = true;
          b.textContent = "Reset";
        }
      }),
  );
}
const reveal = document.querySelector<HTMLButtonElement>("#paper button");
if (reveal && status)
  reveal.onclick = () => {
    const shown = document.querySelector("#paper")!.classList.toggle("shown");
    reveal.textContent = shown ? "Reset" : "Reveal finding";
    status.textContent = shown
      ? "A masked key remains in history. Revoke it, replace it and clean up the commit."
      : "";
  };
const voice = document.querySelector("#voice");
if (voice && status) {
  const text = voice.querySelector("h3")!;
  const play = voice.querySelector<HTMLButtonElement>(".pill")!;
  const synth = window.speechSynthesis;
  let utterance: SpeechSynthesisUtterance | null = null;
  function stop(message = "Uses your device’s voices.") {
    if (utterance) {
      utterance = null;
      synth.cancel();
    }
    voice!.classList.remove("speaking");
    play.textContent = "Play greeting";
    status!.textContent = message;
  }
  modes((i) => {
    stop();
    text.textContent = i
      ? "خوش آمدید! میں آپ کی کیا مدد کر سکتا ہوں؟"
      : "Welcome! How can I help you?";
    text.lang = i ? "ur" : "en";
    text.dir = i ? "rtl" : "ltr";
  });
  play.onclick = () => {
    if (utterance) return stop();
    if (!synth) return stop("Audio unavailable in this browser.");
    const language = text.lang === "ur" ? "ur" : "en";
    const voices = synth.getVoices();
    const match = voices.find((v) => v.lang.startsWith(language));
    const failure = "No matching voice available on this device.";
    if (!match && voices.length) return stop(failure);
    const u = new SpeechSynthesisUtterance(text.textContent!);
    u.lang = language === "ur" ? "ur-PK" : "en-US";
    if (match) u.voice = match;
    utterance = u;
    u.onend = () => {
      if (utterance === u) stop();
    };
    u.onerror = () => {
      if (utterance === u) stop(failure);
    };
    u.onstart = () => {
      if (utterance === u) voice.classList.add("speaking");
    };
    play.textContent = "Stop";
    synth.speak(u);
  };
  window.addEventListener("pagehide", () => stop());
}
