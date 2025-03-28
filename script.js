import { youtuberPersonalities } from './config.js';

document.getElementById('generate-button').addEventListener('click', generateScript);

async function generateScript() {
  const youtuber = document.getElementById('youtuber-select').value;
  const prompt = document.getElementById('script-prompt').value;
  const scriptOutput = document.getElementById('script-output');

  if (!prompt) {
    scriptOutput.textContent = "Please enter a script prompt.";
    return;
  }

  scriptOutput.textContent = "Generating script...";

  try {
    const personality = youtuberPersonalities[youtuber] || `Act like ${youtuber}`;
    const fullPrompt = `Write a YouTube video script in the style of ${youtuber}. ${personality}. The script should be based on the following prompt, and should be about a gameplay video: ${prompt}`;

    const completion = await websim.chat.completions.create({
      messages: [
        {
          role: "user",
          content: fullPrompt,
        },
      ],
      max_tokens: 2048, // Increase max_tokens for longer scripts
    });

    const script = completion.content;
    scriptOutput.textContent = script;

  } catch (error) {
    console.error("Error generating script:", error);
    scriptOutput.textContent = "An error occurred while generating the script. Please try again.";
  }
}