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
    } else if (videoType === 'mukbang') {
      fullPrompt += " The script should be a mukbang video, featuring eating large amounts of food while interacting with the audience.";
    } else if (videoType === 'storytime') {
      fullPrompt += " The script should be a storytime video, recounting a personal anecdote or interesting event in an engaging way.";
    } else if (videoType === 'q-a') {
      fullPrompt += " The script should be a Q&A video, answering questions submitted by the audience.";
    } else if (videoType === 'collaboration') {
      fullPrompt += " The script should be for a collaboration video with another creator, involving shared activities, discussions, or challenges.";
    } else if (videoType === 'parody') {
      fullPrompt += " The script should be a parody, imitating and satirizing a popular video, trend, or genre for comedic effect.";
    } else if (videoType === 'haul') {
      fullPrompt += " The script should be a haul video, showcasing recent purchases (like clothes, makeup, collectibles, etc.) and giving initial impressions.";
    } else if (videoType === 'transformation') {
      fullPrompt += " The script should be a transformation video, showing a process of change, like a makeup transformation, room makeover, or physical fitness journey.";
    } else if (videoType === 'day-in-life') {
      fullPrompt += " The script should be a 'Day in the Life' vlog, detailing typical daily activities and experiences.";
    } else if (videoType === 'travel') {
      fullPrompt += " The script should be a travel video, describing destinations, experiences, and providing tips for viewers.";
    } else if (videoType === 'cooking') {
      fullPrompt += " The script should be a cooking or recipe video, providing instructions and commentary while preparing food.";
    } else if (videoType === 'fitness') {
      fullPrompt += " The script should be a fitness or workout video, demonstrating exercises, routines, and offering health tips.";
    } else if (videoType === 'gaming-news') {
      fullPrompt += " The script should be a gaming news video, discussing recent announcements, updates, and events in the gaming world.";
    } else if (videoType === 'tech-review') {
      fullPrompt += " The script should be a tech review video, evaluating and discussing electronic devices, software, or gadgets.";
    } else if (videoType === 'fashion-beauty') {
      fullPrompt += " The script should be a fashion or beauty video, offering style advice, makeup tutorials, product reviews, or showcasing outfits.";
    } else if (videoType === 'art-drawing') {
      fullPrompt += " The script should be an art or drawing video, demonstrating artistic techniques, creating artwork, or discussing art concepts.";
    } else if (videoType === 'science-explainer') {
      fullPrompt += " The script should be a science explainer video, breaking down complex scientific topics into understandable terms.";
    } else if (videoType === 'history-lesson') {
      fullPrompt += " The script should be a history lesson video, discussing historical events, figures, or periods.";
    } else if (videoType === 'book-review') {
      fullPrompt += " The script should be a book review video, summarizing, analyzing, and giving opinions on a book.";
    } else if (videoType === 'film-analysis') {
      fullPrompt += " The script should be a film analysis video, critically reviewing, interpreting, and discussing a movie or TV show.";
    } else if (videoType === 'music-performance') {
      fullPrompt += " The script should be a music performance video, showcasing playing an instrument, singing, or performing a musical piece.";
    } else if (videoType === 'dance-choreography') {
      fullPrompt += " The script should be a dance choreography video, demonstrating dance moves and sequences.";
    } else if (videoType === 'prank') {
      fullPrompt += " The script should be a prank video, detailing a harmless trick or joke played on someone, focusing on reactions.";
    } else if (videoType === 'myth-busting') {
      fullPrompt += " The script should be a myth busting video, testing common beliefs or claims to determine if they are true.";
    } else if (videoType === 'diy-crafts') {
      fullPrompt += " The script should be a DIY or crafts video, providing step-by-step instructions for creating something.";
    } else if (videoType === 'coding-programming') {
      fullPrompt += " The script should be a coding or programming tutorial, explaining concepts and demonstrating how to write code.";
    } else if (videoType === 'finance-investing') {
      fullPrompt += " The script should be a finance or investing video, providing information and advice on managing money or investments.";
    } else if (videoType === 'language-learning') {
      fullPrompt += " The script should be a language learning video, teaching vocabulary, grammar, or conversational skills in a new language.";
    } else if (videoType === 'philosophy') {
      fullPrompt += " The script should be a philosophy video, discussing philosophical concepts, thinkers, or questions.";
    } else if (videoType === 'psychology') {
      fullPrompt += " The script should be a psychology video, explaining psychological principles, studies, or behaviors.";
    } else if (videoType === 'political-commentary') {
      fullPrompt += " The script should be a political commentary video, discussing current political events, issues, and opinions.";
    } else if (videoType === 'news-recap') {
      fullPrompt += " The script should be a news recap video, summarizing recent news headlines and stories.";
    } else if (videoType === 'environmental-advocacy') {
      fullPrompt += " The script should be an environmental advocacy video, raising awareness about environmental issues and suggesting solutions.";
    } else if (videoType === 'animal-care') {
      fullPrompt += " The script should be an animal care or pets video, providing tips, demonstrating care routines, or showcasing pets.";
    } else if (videoType === 'gardening-farming') {
      fullPrompt += " The script should be a gardening or farming video, offering tips, demonstrating techniques, or documenting growth.";
    } else if (videoType === 'car-review') {
      fullPrompt += " The script should be a car review or detailing video, evaluating vehicles, showcasing features, or demonstrating cleaning and maintenance.";
    } else if (videoType === 'urban-exploration') {
      fullPrompt += " The script should be an urban exploration video, documenting visits to abandoned or less-visited places.";
    } else if (videoType === 'paranormal-investigation') {
      fullPrompt += " The script should be a paranormal investigation video, exploring locations believed to be haunted or supernatural.";
    } else if (videoType === 'true-crime') {
      fullPrompt += " The script should be a true crime analysis video, recounting and discussing details of real criminal cases.";
    } else if (videoType === 'voice-acting') {
      fullPrompt += " The script should be a voice acting or impressions video, demonstrating vocal skills, performing characters, or doing impressions.";
    } else if (videoType === 'acting-skit') {
      fullPrompt += " The script should be an acting skit or short film, featuring scripted dialogue and scenes.";
    } else if (videoType === 'photography-tips') {
      fullPrompt += " The script should be a photography tips video, offering advice and tutorials on taking better photos.";
    } else if (videoType === 'videography-editing') {
      fullPrompt += " The script should be a videography or editing tutorial, explaining how to film and edit videos.";
    } else if (videoType === 'stream-highlights') {
      fullPrompt += " The script should be a stream highlights compilation, showcasing the best moments from live streams.";
    } else if (videoType === 'best-of-compilation') {
      fullPrompt += " The script should be a 'Best Of' compilation video, featuring a collection of memorable moments, often across different videos or streams.";
    }

    const completion = await websim.chat.completions.create({
      messages: [
        {
          role: "user",
          content: fullPrompt,
        },
      ],
      max_tokens: 4096,
    });

    const script = completion.content;
    scriptOutput.textContent = script;

  } catch (error) {
    console.error("Error generating script:", error);
    scriptOutput.textContent = "An error occurred while generating the script. Please try again.";
  }
}