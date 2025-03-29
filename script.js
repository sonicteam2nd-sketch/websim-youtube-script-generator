import { youtuberPersonalities } from './config.js';

document.getElementById('generate-button').addEventListener('click', generateScript);

const youtuberGreetings = {
  "Markiplier": "Hello everybody, my name is Markiplier!",
  "Jacksepticeye": "Top of the mornin' to ya laddies! My name is Jacksepticeye!",
  "Pewdiepie": "What's up, bros! My name is PewDiePie!",
  "DanTDM": "Hey everyone! DanTDM here!",
  "CallMeKevin": "Hello, it is I, Kevin. Or Dear Leader, if you prefer.",
  "Dream": "Hey guys, it's Dream here.",
  "Valkyrae": "Hey everyone! Welcome to the stream, I'm Valkyrae!",
  "Corpse Husband": "Hey, it's Corpse.",
  "Technoblade": "Technoblade never dies!",
  "MrBeast": "What's up guys, it's MrBeast!",
  "Ninja": "Alright guys, Ninja here!",
  "Shroud": "Hey guys, Shroud here.",
  "Sykkuno": "H-hello, everyone!",
  "Ludwig": "What's going on, chat?",
  "Pokimane": "Hey guys! Welcome back to the stream!",
  "xQc": "WHAT'S GOING ON DUDES!?",
  "TimTheTatman": "TimTheTatman is live, baby!",
  "DrDisrespect": "It's the two-time, back-to-back 1993-94 Blockbuster Video Game Champion!",
  "LilyPichu": "Hiii, LilyPichu here!",
  "Michael Reeves": "Hey guys, what's up."
};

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
    const videoType = document.getElementById('video-type-select').value;
    const greeting = youtuberGreetings[youtuber] || `Hello, this is ${youtuber},`;
    const fullPrompt = `Write a very long YouTube video script, starting with the youtuber's usual greeting, in the style of ${youtuber}. ${personality}. The script should be based on the following prompt and should include relevant gameplay events to make it more interesting and engaging (for example, jumpscares if it's a horror game, rage if it's a rage game, funny moments if it's a comedy game, etc.): ${prompt}. The script should be about a gameplay video.`;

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