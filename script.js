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
  "Elevenz": "AHHHHHHHHHHHHHHHHHHHH (ELEVENZ HERE)",
  "Vargskelethor": "Hullo chat, Joel here!",
  "Jerma985": "Uhhh... Hey guys, Jerma here.",
  "Atrioc": "Alright, Atrioc here.",
  "Sodapoppin": "Hey dudes, it's Soda.",
  "Trainwreckstv": "What's good, Trainwreckstv here.",
  "AuronPlay": "Muy buenas, soy AuronPlay!",
  "Ibai": "Muy buenas a todos, soy Ibai!",
  "TheGrefg": "Muy buenas, soy TheGrefg!",
  "Rubius": "Muy buenas criaturitas del señor, soy Rubius!",
  "Faker": "Hello, Faker here.",
  "Perkz": "Hey guys, Perkz here!",
  "Caps": "What's up, it's Caps!",
  "Rekkles": "Hey everyone, Rekkles here.",
  "Uzi": "Hello, Uzi here.",
  "ShowMaker": "Hi, ShowMaker here.",
  "Canyon": "Hi, Canyon here.",
  "Bjergsen": "Hey everyone, Bjergsen here.",
  "Doublelift": "What's up guys, it's Doublelift.",
  "Sneaky": "Hey, it's Sneaky.",
  "TSM_ImperialHal": "Alright boys, ImperialHal here.",
  "iiTzTimmy": "Hey guys, it's iiTzTimmy.",
  "Aceu": "Yo, it's Aceu.",
  "Nokokopuffs": "Hi friends, it's Nokokopuffs!",
  "Shadder2k": "Yo, Shadder2k here.",
  "Seagull": "Hey everyone, Seagull here.",
  "ML7support": "Hey guys, ML7 here.",
  "KarQ": "Hello everyone, KarQ here.",
  "Emongg": "What's up guys, Emongg here!",
  "Dafran": "Yo, it's Dafran.",
  "xQcOW": "WHAT'S GOING ON DUDES!?",
  "MoistCr1TiKal": "What's up everybody, it's Cr1TiKal.",
  "penguinz0": "Hey, it's penguinz0.",
  "CharlieSlimecicle": "Hey guys, it's Slimecicle!",
  "jSchlatt": "Hey, it's Schlatt.",
  "Wilbur Soot": "Hello, I'm Wilbur Soot.",
  "TommyInnit": "IT'S TOMMYINNIT!",
  "Tubbo": "Hi, I'm Tubbo!",
  "Ranboo": "Hello, I'm Ranboo.",
  "Fundy": "Hey, it's Fundy!",
  "Ph1LzA": "G'day, Philza Minecraft here.",
  "GeorgeNotFound": "Hi, GeorgeNotFound here.",
  "Sapnap": "Hey, it's Sapnap.",
  "BadBoyHalo": "Hello everyone, BadBoyHalo here!",
  "Quackity": "WHAT'S UP, IT'S QUACKITY!",
  "jackmanifoldTV": "Ello, Jack Manifold here!",
  "aimsey": "Hi besties, it's Aimsey!",
  "booredatwork": "Hello, Booredatwork here.",
  "IShowSpeed": "ARE YOU SERIOUS RIGHT NOW?!",
  "CaseOh": "Hey guys, CaseOh here!",
  "Pyrocynical": "Hey guys, Pyrocynical here."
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
    } else if (videoType === 'rant') {
      fullPrompt += " The script should be a rant, expressing strong opinions and criticisms about a particular topic.";
    } else if (videoType === 'compilation') {
      fullPrompt += " The script should be a compilation video, showcasing a collection of moments, clips, or highlights around a theme.";
    } else if (videoType === 'documentary') {
      fullPrompt += " The script should be a documentary, providing in-depth information, analysis, and insights on a particular subject.";
    } else if (videoType === 'interview') {
      fullPrompt += " The script should be an interview, featuring questions, answers, and discussions with a guest or expert.";
    } else if (videoType === 'live-stream') {
      fullPrompt += " The script should simulate a live-stream, including audience interactions, real-time events, and spontaneous commentary.";
    } else if (videoType === 'speedrun') {
      fullPrompt += " The script should be about a speedrun, focusing on efficient strategies, precise execution, and overcoming challenges in record time.";
    } else if (videoType === 'challenge') {
      fullPrompt += " The script should be about a challenge video, featuring unique and difficult tasks, competitive elements, and humorous outcomes.";
    } else if (videoType === 'unboxing') {
      fullPrompt += " The script should be about an unboxing video, showcasing new products, providing first impressions, and expressing excitement or disappointment.";
    } else if (videoType === 'experiment') {
      fullPrompt += " The script should be about an experiment, conducting tests, collecting data, and explaining scientific or technological concepts.";
    } else if (videoType === 'animation') {
      fullPrompt += " The script should be for an animated video, including visual descriptions, character dialogues, and storytelling elements specific to animation.";
    } else if (videoType === 'music-video') {
      fullPrompt += " The script should be for a music video, integrating lyrics, visual themes, and artistic expressions in harmony with the music.";
    } else if (videoType === 'educational') {
      fullPrompt += " The script should be for an educational video, teaching concepts, providing explanations, and clarifying complex topics.";
    } else if (videoType === 'motivational') {
      fullPrompt += " The script should be for a motivational video, inspiring viewers, providing encouragement, and offering strategies for success.";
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