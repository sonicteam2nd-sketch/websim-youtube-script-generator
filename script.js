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
    const fullPrompt = `Write a very long YouTube video script in the style of ${youtuber}. ${personality}. The script should be based on the following prompt and should include relevant gameplay events to make it more interesting and engaging (for example, jumpscares if it's a horror game, rage if it's a rage game, funny moments if it's a comedy game, etc.): ${prompt}. The script should be about a gameplay video.`;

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