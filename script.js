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
  "Michael Reeves": "Hey guys, what's up.",
  "Northernlion": "Hey everyone, Northernlion here.",
  "LIRIK": "What's going on guys, LIRIK here.",
  "Summit1g": "Alright guys, Summit1g here.",
  "Asmongold": "Alright, Asmongold here.",
  "MOONMOON": "Hey dudes, MOONMOON here.",
  "Disguised Toast": "Hello everyone, Disguised Toast here.",
  "Myth": "What's up guys, Myth here.",
  "NICKMERCS": "What's going on, NICKMERCS here!",
  "CourageJD": "Hey what's up guys, CourageJD here!",
  "HasanAbi": "What's up everyone, HasanAbi here.",
  "Elevenz": "AHHHHHHHHHHHHHHHHHHHH (ELEVENZ HERE)"
};

async function generateScript() {
  const youtuber = document.getElementById('youtuber-select').value;
  const prompt = document.getElementById('script-prompt').value;
  const scriptOutput = document.getElementById('script-output');
  const videoType = document.getElementById('video-type-select').value;

  if (!prompt) {
    scriptOutput.textContent = "Please enter a script prompt.";
    return;
  }

  scriptOutput.textContent = "Generating script...";

  try {
    const personality = youtuberPersonalities[youtuber] || `Act like ${youtuber}`;
    const greeting = youtuberGreetings[youtuber] || `Hello, this is ${youtuber},`;
    let fullPrompt = `Write a very long YouTube video script, starting with the youtuber's usual greeting, in the style of ${youtuber}. ${personality}. The script should be based on the following prompt: ${prompt}.`;

    if (videoType === 'gameplay') {
      fullPrompt += " The script should be about a gameplay video and should include relevant gameplay events to make it more interesting and engaging (for example, jumpscares if it's a horror game, rage if it's a rage game, funny moments if it's a comedy game, etc.).";
    } else if (videoType === 'review') {
      fullPrompt += " The script should be a review video, providing detailed analysis and opinions about the subject matter.";
    } else if (videoType === 'tutorial') {
      fullPrompt += " The script should be a tutorial video, providing clear step-by-step instructions and explanations.";
    } else if (videoType === 'vlog') {
      fullPrompt += " The script should be a vlog, documenting personal experiences, thoughts, and activities.";
    } else if (videoType === 'comedy-sketch') {
      fullPrompt += " The script should be a comedy sketch, including jokes, humorous situations, and comedic timing.";
    } else if (videoType === 'reaction') {
      fullPrompt += " The script should be a reaction video, expressing genuine reactions and commentary to a particular subject matter.";
    } else if (videoType === 'podcast') {
      fullPrompt += " The script should be a podcast episode, including conversational dialogue, discussions, and engaging storytelling.";
    } else if (videoType === 'apology') {
      fullPrompt += " The script should be an apology video, expressing remorse and taking responsibility for past actions.";
    }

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