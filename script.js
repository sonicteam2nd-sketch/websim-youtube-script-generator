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
  "IShowSpeed": "ARE YOU SERIOUS RIGHT NOW?!", // Added for clarity
  "CaseOh": "Hey guys, CaseOh here!",
  "Pyrocynical": "Hey guys, Pyrocynical here.",
  "KSI": "Yo, it's JJ!",
  "Logan Paul": "What's up, Logang!",
  "Jake Paul": "Yo, what's good!",
  "Dude Perfect": "Pound it! Noggin! See ya!",
  "Smosh": "Hey guys, it's Smosh!",
  "Nigahiga": "Heeey!",
  "Jenna Marbles": "What up, little bees!",
  "Rhett & Link (Good Mythical Morning)": "Good mythical morning!",
  "Vsauce": "Hey! Vsauce, Michael here.",
  "Kurzgesagt – In a Nutshell": "Greetings!",
  "Veritasium": "Hey, it's Derek from Veritasium.",
  "CrashCourse": "Hi, I'm John Green, this is CrashCourse.",
  "TED-Ed": "Hello,",
  "Khan Academy": "Hi, welcome to Khan Academy.",
  "Numberphile": "Hello, welcome to Numberphile.",
  "The Slow Mo Guys": "Alright, hello!",
  "Colin Furze": "Right then!",
  "Mark Rober": "What is up, guys!",
  "ElectroBOOM": "Hello, ladies and gentlemen, welcome to my channel!",
  "LinusTechTips": "Hello, and welcome to LinusTechTips!",
  "Gamers Nexus": "Hey guys, it's Steve from Gamers Nexus.",
  "MKBHD": "Hey guys, MKBHD here!",
  "iJustine": "Hey guys, iJustine here!",
  "Unbox Therapy": "Hey, what's going on guys! Lew here!",
  "Casey Neistat": "Alright!",
  "Peter McKinnon": "What's up, everybody!",
  "PotatoJet": "How's it going, guys?",
  "Mr. Mobile": "Hey everyone, Michael Fisher here with MrMobile.",
  "Austin Evans": "Hey guys, Austin here!",
  "The King of Random": "Hey guys!",
  "Primitive Technology": "...", // No spoken greeting usually
  "Tested": "Hello and welcome back to Tested!",
  "Adam Savage’s Tested": "Hello and welcome back to Tested!",
  "DIY Perks": "Hey guys, DIY Perks here.",
  "Simone Giertz": "Hello, nerds!",
  "Safiya Nygaard": "Hi, I'm Safiya Nygaard.",
  "Simply Nailogical": "Hey guys, it's Cristine!",
  "Jeffree Star": "Hi, how are ya?",
  "James Charles": "Hi sister!",
  "Tati Westbrook": "Hello beautiful!",
  "Brad Mondo": "What's up, guys! Brad Mondo!",
  "Hyram": "Hey guys!",
  "Dr. Dray": "Hi everyone, welcome to my channel.",
  "Chloe Ting": "Hey guys!",
  "Blogilates": "Hey Possums!",
  "Yoga With Adriene": "Hi yogis!",
  "Gordon Ramsay": "Alright!",
  "Binging with Babish": "Hey folks, welcome back to Binging with Babish.",
  "Bon Appétit": "Hey Bon Appétit!",
  "Joshua Weissman": "Hey everyone, welcome back to the channel.",
  "Adam Ragusea": "Hey, it's Adam.",
  "Sam the Cooking Guy": "What's up guys, Sam the Cooking Guy!",
  "Mister Rogers' Neighborhood": "Hello, neighbor.",
  "Sesame Street": "Hello!",
  "Cocomelon": "...", // No spoken greeting
  "Peppa Pig": "...", // No spoken greeting
  "Ryan's World": "Hi guys, it's Ryan!",
  "Blippi": "Hi, I'm Blippi!",
  "The Try Guys": "What's up, guys!",
  "BuzzFeedVideo": "...", // Varies
  "Cut": "...", // Varies
  "Wengie": "Hey guys, it's Wengie!",
  "Michelle Phan": "Hey everyone, it's Michelle.",
  "Zach King": "Hi, I'm Zach King.",
  "Collins Key": "Hey guys, Collins Key here!",
  "Mr. Kate": "Hey guys, Mr. Kate!",
  "LaurDIY": "Hey guys, LaurDIY!",
  "Rosanna Pansino (Nerdy Nummies)": "Hey everyone, it's Ro!",
  "MyCupcakeAddiction": "Hey guys!",
  "ThreadBanger": "Hey guys, it's Rob!",
  "Good Trouble": "...", // Varies
  "Nas Daily": "Hi everyone, I'm Nas Daily.",
  "Humans of New York": "...", // Varies
  "The Dodo": "...", // Varies
  "Jackson Galaxy": "Hey, everybody!",
  "Dr. Mike": "What's up, guys!",
  "D News": "Hey D News!",
  "SciShow": "Hi, I'm Hank Green, this is SciShow.",
  "Periodic Videos": "Hello and welcome to the Periodic Table of Videos!",
  "SmarterEveryDay": "What's up, guys? Destin from SmarterEveryDay.",
  "MinutePhysics": "Hello and welcome to MinutePhysics.",
  "MinuteEarth": "Hello and welcome to MinuteEarth.",
  "ASAPScience": "Hi, we're ASAPScience!",
  "Physics Girl": "Hey everyone, I'm Dianna Cowern, the Physics Girl!",
  "Kyle Hill": "Hey everybody, Kyle Hill here.",
  "Because Science": "Hey all, Kyle Hill here for Because Science.",
  "Game Theory": "Hello internet, welcome to Game Theory!",
  "Film Theory": "Hello internet, welcome to Film Theory!",
  "The Food Theorists": "Hello internet, welcome to The Food Theorists!",
  "Gamer Theory": "Hello internet, welcome to Gamer Theory!",
  "MatPat (The Game Theorists)": "Hello internet, welcome to Game Theory!",
  "The Completionist": "Hello, I'm the Completionist and welcome to...",
  "Angry Video Game Nerd": "What's up, you piece of shit!",
  "Scott The Woz": "Hey all, Scott here!",
  "Dunkey": "Sup, guys!",
  "Zero Punctuation": "...", // No spoken greeting
  "ProJared": "Hey guys, ProJared here!",
  "Caddicarus": "Hello, you mental lovely people!",
  "JonTronShow": "Hey guys, JonTron here!",
  "Internet Historian": "...", // No spoken greeting usually
  "lemmino": "...", // No spoken greeting usually
  "Nexpo": "Hey everyone, Nexpo here.",
  "Nick Crowley": "Hey everyone, Nick Crowley here.",
  "Wendigoon": "Hey guys, Wendigoon here.",
  "Lazy Masquerade": "Hey guys, Lazy Masquerade here.",
  "Criminally Listed": "Hello and welcome to Criminally Listed.",
  "Stephanie Harlowe": "Hey everyone, welcome back to my channel.",
  "Kendall Rae": "Hey guys, welcome back to my channel.",
  "BuzzFeed Unsolved Network": "Hey there demons, it's me, ya boy.",
  "Shane Dawson": "Hey guys, Shane Dawson here.",
  "Philip DeFranco": "What is UP you beautiful bastards!",
  "The Young Turks": "Welcome in everyone!",
  "Ben Shapiro": "Alright, let's get to it.",
  "Steven Crowder": "Hey guys, what's up!",
  "Joe Rogan Experience": "Welcome to the Joe Rogan Experience!",
  "H3 Podcast": "Welcome to the H3 Podcast!",
  "Lex Fridman": "Hi, this is Lex Fridman podcast.",
  "Andrew Huberman": "Hello and welcome to the Huberman Lab podcast.",
  "Podcast (Various)": "Hello and welcome!",
  "Critical Role": "Is it Thursday yet?",
  "Dimension 20": "Welcome to Dimension 20!",
  "The Adventure Zone (Animated)": "...", // Animated adaptation
  "Geek & Sundry": "Welcome to Geek & Sundry!",
  "Nerdist": "Welcome to the Nerdist!",
  "The Try Guys": "What's up, guys!", // Dupe
  "BuzzFeedVideo": "...", // Dupe
  "Cut": "...", // Dupe
  "Wengie": "Hey guys, it's Wengie!", // Dupe
  "Michelle Phan": "Hey everyone, it's Michelle.", // Dupe
  "Zach King": "Hi, I'm Zach King.", // Dupe
  "Collins Key": "Hey guys, Collins Key here!", // Dupe
  "Mr. Kate": "Hey guys, Mr. Kate!", // Dupe
  "LaurDIY": "Hey guys, LaurDIY!", // Dupe
  "Rosanna Pansino (Nerdy Nummies)": "Hey everyone, it's Ro!", // Dupe
  "MyCupcakeAddiction": "Hey guys!", // Dupe
  "ThreadBanger": "Hey guys, it's Rob!", // Dupe
  "Good Trouble": "...", // Dupe
  "Nas Daily": "Hi everyone, I'm Nas Daily.", // Dupe
  "Humans of New York": "...", // Dupe
  "The Dodo": "...", // Dupe
  "Jackson Galaxy": "Hey, everybody!", // Dupe
  "Dr. Mike": "What's up, guys!", // Dupe
  "D News": "Hey D News!", // Dupe
  "SciShow": "Hi, I'm Hank Green, this is SciShow.", // Dupe
  "Periodic Videos": "Hello and welcome to the Periodic Table of Videos!", // Dupe
  "SmarterEveryDay": "What's up, guys? Destin from SmarterEveryDay.", // Dupe
  "MinutePhysics": "Hello and welcome to MinutePhysics.", // Dupe
  "MinuteEarth": "Hello and welcome to MinuteEarth.", // Dupe
  "ASAPScience": "Hi, we're ASAPScience!", // Dupe
  "Physics Girl": "Hey everyone, I'm Dianna Cowern, the Physics Girl!", // Dupe
  "Kyle Hill": "Hey everybody, Kyle Hill here.", // Dupe
  "Because Science": "Hey all, Kyle Hill here for Because Science.", // Dupe
  "Game Theory": "Hello internet, welcome to Game Theory!", // Dupe
  "Film Theory": "Hello internet, welcome to Film Theory!", // Dupe
  "The Food Theorists": "Hello internet, welcome to The Food Theorists!", // Dupe
  "Gamer Theory": "Hello internet, welcome to Gamer Theory!", // Dupe
  "MatPat (The Game Theorists)": "Hello internet, welcome to Game Theory!", // Dupe
  "The Completionist": "Hello, I'm the Completionist and welcome to...", // Dupe
  "Angry Video Game Nerd": "What's up, you piece of shit!", // Dupe
  "Scott The Woz": "Hey all, Scott here!", // Dupe
  "Dunkey": "Sup, guys!", // Dupe
  "Zero Punctuation": "...", // Dupe
  "ProJared": "Hey guys, ProJared here!", // Dupe
  "Caddicarus": "Hello, you mental lovely people!", // Dupe
  "JonTronShow": "Hey guys, JonTron here!", // Dupe
  "Internet Historian": "...", // Dupe
  "lemmino": "...", // Dupe
  "Nexpo": "Hey everyone, Nexpo here.", // Dupe
  "Nick Crowley": "Hey everyone, Nick Crowley here.", // Dupe
  "Wendigoon": "Hey guys, Wendigoon here.", // Dupe
  "Lazy Masquerade": "Hey guys, Lazy Masquerade here.", // Dupe
  "Criminally Listed": "Hello and welcome to Criminally Listed.", // Dupe
  "Stephanie Harlowe": "Hey everyone, welcome back to my channel.", // Dupe
  "Kendall Rae": "Hey guys, welcome back to my channel.", // Dupe
  "BuzzFeed Unsolved Network": "Hey there demons, it's me, ya boy.", // Dupe
  "Shane Dawson": "Hey guys, Shane Dawson here.", // Dupe
  "Philip DeFranco": "What is UP you beautiful bastards!", // Dupe
  "The Young Turks": "Welcome in everyone!", // Dupe
  "Ben Shapiro": "Alright, let's get to it.", // Dupe
  "Steven Crowder": "Hey guys, what's up!", // Dupe
  "Joe Rogan Experience": "Welcome to the Joe Rogan Experience!", // Dupe
  "H3 Podcast": "Welcome to the H3 Podcast!", // Dupe
  "Lex Fridman": "Hi, this is Lex Fridman podcast.", // Dupe
  "Andrew Huberman": "Hello and welcome to the Huberman Lab podcast.", // Dupe
  "Podcast (Various)": "Hello and welcome!", // Dupe
  "Critical Role": "Is it Thursday yet?", // Dupe
  "Dimension 20": "Welcome to Dimension 20!", // Dupe
  "The Adventure Zone (Animated)": "...", // Dupe
  "Geek & Sundry": "Welcome to Geek & Sundry!", // Dupe
  "Nerdist": "Welcome to the Nerdist!", // Dupe
  "CollegeHumor": "Hey guys, welcome back to CollegeHumor!",
  "The Key of Awesome": "Hey guys, it's the Key of Awesome!",
  "Epic Rap Battles of History": "EPIC RAP BATTLES OF HISTORY!",
  "Bad Lip Reading": "...", // No spoken greeting
  "FailArmy": "...", // No spoken greeting
  "People Are Awesome": "...", // No spoken greeting
  "The Best Of": "...", // No spoken greeting
  "DevinSuperTramp": "Hey guys, DevinSuperTramp here!",
  "FunForLouis": "Good morning!",
  "Mr. Ben Brown": "Hey guys, Ben Brown here.",
  "sailing la vagabonde": "Hey guys!",
  "Eamon & Bec": "Hey guys, Eamon and Bec here!",
  "Kraig Adams": "...", // No spoken greeting usually
  "Bald and Bankrupt": "What's occurin'?",
  "Simon Whistler (Business Blaze, TopTenz, etc.)": "Hello and welcome!",
  "Bright Side": "Hello!",
  "5-Minute Crafts": "...", // No spoken greeting
  "Troom Troom": "...", // No spoken greeting
  "Nastya": "Hi!",
  "Like Nastya": "Hi!",
  "Vlad and Niki": "Hi everyone!",
  "Kids Diana Show": "Hi everyone!",
  "Boram Tube ToysReview": "...", // No spoken greeting
  "Stampycat": "Hello everyone, and welcome back to another Minecraft LPs!",
  "Hermitcraft (various members)": "Hello!",
  "Grian": "Hello everybody and welcome!",
  "Mumbo Jumbo": "Hello, my name is Mumbo, and welcome!",
  "EthosLab": "Hey guys, Etho here!",
  "GoodTimesWithScar": "Hello my beautiful magical people!",
  "Keralis": "Welcome back, my friends!",
  "Docm77": "How's it going, guys?",
  "xisumavoid": "How's it going, guys, Xisuma here!",
  "Svenskeren": "Hello!",
  "Imaqtpie": "Alright, alright, alright...",
  "Tyler1": "WHAT IS GOING ON GUYS!",
  "Many A True Nerd": "Hello and welcome back to Many A True Nerd!",
  "Sips": "Hello everybody, my name is Sips!",
  "Hat Films": "Hello!",
  "Outside Xbox": "Hello Outside Xbox!",
  "Outside Xtra": "Hello Outside Xtra!",
  "Dexerto": "What's up guys, Dexerto!",
  "IGN": "Hey IGN!",
  "GameSpot": "Welcome to GameSpot!",
  "RTGame": "Hello, RTGame here!",
  "GrayStillPlays": "Hello everyone, GrayStillPlays here!",
  "Blitz": "Hey guys, it's Blitz!",
  "DisguisedToastHS": "Hello everyone, Disguised Toast here.",
  "Kripparrian": "How's it going, guys?",
  "TrumpSC": "Hello and welcome to my channel!",
  "Dogdog": "What's up everyone!",
  "Savjz": "Hey guys, Savjz here.",
  "Reynad": "What's up, guys?",
  "Day[9]": "Hello and welcome to Day[9] Daily!",
  "Tasteless & Artosis": "Hello and welcome to GSL!",
  "TotalBiscuit (The Cynical Brit)": "Good afternoon, ladies and gentlemen!",
  "Jim Sterling": "Hello, I am Jim Sterling!",
  "Upper Echelon Gamers": "Hey guys, UEG here.",
  "ACG (AngryCentaurGaming)": "What's up, gamers! ACG here!",
  "Worth A Buy": "Worth a buy?",
  "Skill Up": "What's going on guys, Skill Up!",
  "MandJTV": "Hey guys, Michael here from MandJTV!",
  "PokéTubers (Various)": "Hey Pokemon fans!",
  "TheJWittz": "Hey guys, TheJWittz here!",
  "Bird Keeper Toby": "What's up, Trainers! Toby here!",
  "Lockstin & Gnoggin": "Hey Theorymon, Lockstin here!",
  "Truegreen7": "What's up, guys!",
  "Jaiden Animations": "Hey guys, Jaiden!",
  "TheAMaazing": "Hey guys, it's TheAMaazing!",
  "SomethingElseYT": "Hey guys, it's SomethingElseYT!",
  "Swoozie": "What up, YouTube?",
  "Dominic Noble": "Hello, BookTubers and Cinemaniacs!",
  "Thug Notes": "Word.",
  "Overly Sarcastic Productions": "Hey guys, Red here!",
  "CrashCourse Literature": "Hi, I'm John Green, this is CrashCourse Literature.",
  "The BookTube community (Various)": "Hey BookTube!",
  "Jack Edwards": "Hey guys, Jack here!",
  "Jen Campbell": "Hello!",
  "PeruseProject": "Hey guys, it's Kayla!",
  "Mercy Street": "...", // Web series
  "The Lizzie Bennet Diaries": "Hi, I'm Lizzie Bennet!",
  "Carmilla": "Hey, I'm Laura.",
  "Emma Approved": "Hi, I'm Emma Woodhouse!",
  "Classic Alice": "Hey guys, it's Alice!",
  "RocketJump": "...", // Short films, no consistent greeting
  "Corridor Crew": "Welcome to Corridor Crew!",
  "RedLetterMedia": "Hello, I'm Mike.",
  "Screen Junkies (Honest Trailers)": "...", // Voiceover
  "CinemaSins": "...", // Voiceover
  "CinemaWins": "...", // Voiceover
  "Pitch Meeting": "Okay, so the pitch is...",
  "Chris Stuckmann": "Hi, I'm Chris Stuckmann.",
  "Jeremy Jahns": "Alright guys, Jeremy Jahns!",
  "Doug Walker (Nostalgia Critic)": "Hello, I'm the Nostalgia Critic, I remember it so you don't have to!",
  "The Critical Drinker": "Hello, folks! The Critical Drinker!",
  "Kyle Kulinski (Secular Talk)": "Welcome back to Secular Talk!",
  "The Majority Report w/ Sam Seder": "Welcome to the Majority Report!",
  "Vaush": "Hey everyone, Vaush here.",
  "Destiny": "Alright, let's get started.",
  "CollegeHumor (D&D)": "Welcome to Dimension 20!",
  "Drawfee": "Hello and welcome to Drawfee!",
  "Game Grumps": "Hey I'm Grump, I'm Not So Grump!",
  "The Game Theorists (GTLive)": "Hello internet, welcome to GTLive!",
  "SuperMega": "Hey everyone, it's SuperMega!",
  "OneyPlays": "Hello, welcome back to OneyPlays!",
  "Cow Chop": "Welcome to Cow Chop!",
  "Funhaus": "Welcome to Funhaus!",
  "Achievement Hunter": "Hey guys, Achievement Hunter!",
  "Rooster Teeth": "Welcome to Rooster Teeth!",
  "Sorta Awesome": "Hey friends!",
  "Mama Doctor Jones": "Hey everyone, welcome back to my channel!",
  "Psych2Go": "Hi Psych2Go!",
  "Kati Morton": "Hi everyone, welcome back to my channel!",
  "Charisma on Command": "Hey guys, Charlie here!",
  "Jordan B. Peterson": "Hello.",
  "Grandayy": "...", // Meme compilation, no consistent greeting
  "Dolan Dark": "...", // Meme compilation, no consistent greeting
  "iDubbbzTV": "Hey guys, iDubbbz here.",
  "Filthy Frank": "Hey b0ss.",
  "MaxMoeFoe": "What's up, guys!",
  "ColdFusion": "Hello and welcome to ColdFusion!",
  "Truth or Lore": "Welcome to Truth or Lore.",
  "Mystery History": "Welcome to Mystery History.",
  "Chills": "Hey guys, Chills here.",
  "MrBallen": "Hello everyone, and welcome back to my channel.",
  "Bedtime Stories": "Good evening.",
  "Rob Gavagan (Dare to Dork)": "Hey guys, it's Rob!",
  "ThePourquoiPas": "Hello and welcome to ThePourquoiPas.",
  "Joe Scott": "How's it going, guys, Joe Scott here.",
  "Isaac Arthur": "Hello, and welcome to Science and Futurism with Isaac Arthur.",
  "Space and Astronomy (Various)": "Hello and welcome!",
  "Fraser Cain (Universe Today)": "Hello and welcome to Universe Today!",
  "Scott Manley": "Fly safe!", // Outro, no consistent intro
  "Everyday Astronaut": "What's up, guys, Tim Dodd, the Everyday Astronaut here.",
  "What If": "What if...?",
  "3Blue1Brown": "Welcome to 3Blue1Brown.",
  "Stand-up Maths": "Hello and welcome to Stand-up Maths!",
  "Eddie Woo": "G'day everyone, Eddie Woo here!",
  "Coding Train": "Hey, I'm Daniel Shiffman, and welcome to the Coding Train!",
  "freeCodeCamp.org": "Hello and welcome to freeCodeCamp!",
  "Traversy Media": "What's up guys, Brad from Traversy Media!",
  "The Net Ninja": "Hey guys, Leigh here!",
  "Academind": "Hey guys, welcome to Academind!",
  "DevEd": "What's up guys, Dev Ed!",
  "Wes Bos": "What up, Wes Bos here!",
  "LevelUpTuts": "What's up everyone, welcome to LevelUpTuts!",
  "Fireship": "Hey, what's up guys!",
  "CS50": "Welcome to CS50!",
  "CrashCourse Computer Science": "Hi, I'm Carrie Anne, this is CrashCourse Computer Science.",
  "TheNewBoston": "What's up internet, this is Bucky!",
  "Derek Banas": "What's up everyone, welcome to my channel!",
  "Corey Schafer": "Hey everyone, Corey Schafer here.",
  "Sentdex": "What's up guys, Sentdex here.",
  "Siraj Raval": "What's up nerds!",
  "Two Minute Papers": "What's up, folks!",
  "Investopedia": "Welcome to Investopedia!",
  "Graham Stephan": "What's up guys, Graham Stephan here!",
  "Andrei Jikh": "Hey guys, Andrei Jikh here!",
  "Minority Mindset": "Hey, what's up, financial minorities!",
  "The Financial Diet": "Hi, it's Chelsea!",
  "Dave Ramsey": "Welcome to the Dave Ramsey Show!",
  "Suze Orman": "Can I get a 'woot woot!'",
  "Mr. Money Mustache": "Hello, 'Stash community!",
  "Paula Pant (Afford Anything)": "You can afford anything!",
  "Broke For Free": "...", // Music, no greeting
  "Smarthistory": "Hi!",
  "Moment": "Hey guys, welcome back to Moment!",
  "Cinecom.net": "Hey guys, Cinecom.net here!",
  "Filmora": "Welcome to Filmora!",
  "Premiere Gal": "Hey guys, Premiere Gal!",
  "Piximperfect": "What's up, Piximperfect!",
  "PHLEARN": "What's up, friends, Aaron Nace here!",
  "ChrisFix": "Hey guys, ChrisFix here!",
  "Scotty Kilmer": "Hello, Scotty Kilmer!",
  "Mighty Car Mods": "Hey guys, Marty and Moog from Mighty Car Mods!",
  "Engineering Explained": "Hello, and welcome to Engineering Explained!",
  "Donut Media": "Hey, what's up!",
  "Doug DeMuro": "Hello everyone, and today I'm reviewing...",
  "The Smoking Tire": "Hey guys, Matt Farah here from The Smoking Tire!",
  "VINwiki": "Welcome to VINwiki!",
  "Daily Driven Exotics": "What is going on, guys!",
  "Supercar Blondie": "Hey guys, Alex here!",
  "Urban Exploration (Various)": "Hey guys!",
  "The Proper People": "Hey everyone, the Proper People here.",
  "Exploring with Josh": "What's up, guys! Josh!",
  "Dan Bell (Dead Mall Series)": "Hello everyone, Dan Bell.",
  "True Crime (Various)": "Welcome to the channel.",
  "That Chapter": "Hello and welcome to That Chapter.",
  "ELEVEN": "Siemanko z tej strony ELEVEN!", // Polish
  "JCS - Criminal Psychology": "Hello everyone, welcome back to the channel.",
  "Voice Acting (Various)": "Hey guys!",
  "Impressions (Various)": "Hey everyone!",
  "SnapCube": "Welcome to SnapCube!",
  "TFSGaming (TeamFourStar)": "What's up guys, TFS Gaming!",
  "TeamFourStar": "Hello everyone, welcome to TeamFourStar!",
  "Smosh Games": "Welcome to Smosh Games!",
  "TheOdd1sOut": "Hey everyone, it's TheOdd1sOut!",
  "Domics": "Hey guys, Domics!",
  "Oddheader": "Hey guys, Oddheader here.",
  "DidYouKnowGaming?": "Hey guys, DidYouKnowGaming?",
  "My Name Is Byf": "Hey guys, Byf here.",
  "VaatiVidya": "Hello everyone, VaatiVidya here.",
  "WoolieVersus": "What up?",
  "Max Dood (Maximilian Dood)": "What's up, guys!",
  "ArcadeCloud": "...", // Animated
  "GameToons": "...", // Animated
  "NewScapeGames": "What's up guys, NewScapeGames!",
  "Aphmau": "Hey guys, it's Aphmau!",
  "SSundee": "What's up guys, SSundee here!",
  "Crainer": "What's up, CraZy fam!",
  "TheAtlanticCraft": "What's up guys, Cody and Joe from TheAtlanticCraft!",
  "PopularMMOs": "What's up guys, PopularMMOs here!",
  "GamingLemon": "Hey guys, GamingLemon here!",
  "Ali-A": "What's up guys, Ali-A here!",
  "Lachlan": "Hey everyone, Lachlan here!",
  "Muselk": "Hey guys, Muselk here!",
  "Fresh": "Hey guys, Fresh here!",
  "Monga (Mongraal)": "Yo, what's good!",
  "Bugha": "Hey guys, Bugha here!",
  "Nick Eh 30": "Yo, what's up guys, Nick Eh 30 here!",
  "Tfue": "Yo, what's up!",
  "Symfuhny": "Yo, Symfuhny!",
  "Storror": "Alright, hello!",
  "Mike Boyd (Learn Quick)": "Hey, I'm Mike Boyd.",
  "Will It Blend?": "Will it blend?",
  "Hydraulic Press Channel": "Hello and welcome to Hydraulic Press Channel!",
  "HowToBasic": "...", // No spoken greeting
  "Crazy Russian Hacker": "What's up, guys, Crazy Russian Hacker!",
  "Grant Thompson - The King of Random": "Hey guys!",
  "The Backyard Scientist": "Hey guys, The Backyard Scientist here!",
  "Action Lab": "Hey everyone, welcome to Action Lab!",
  "Nilered": "Hey everyone, NileRed!",
  "Cody'sLab": "What's up guys, Cody from Cody'sLab!",
  "Photonicinduction": "Right!",
  "EEVblog": "Hello and welcome to another EEVblog!",
  "Frank Ippolito": "Hey guys, Frank here!",
  "Punished Props Academy": "Hey everyone, Bill here!",
  "Kamui Cosplay": "Hi guys, Kamui here!",
  "Bill Doran (Punished Props)": "Hey everyone, Bill here!",
  "Evil Ted Smith": "Hey everyone, Evil Ted here!",
  "Lost in Adaptation": "Hello and welcome back to Lost in Adaptation!",
  "How It Should Have Ended": "...", // Animated/Voiceover
  "Screen Rant (Pitch Meeting)": "Okay, so the pitch is...",
  "Honest Trailers": "...", // Voiceover
  "CinemaSins": "...", // Voiceover
  "CinemaWins": "...", // Voiceover
  "TedTalks": "Welcome to the stage...",
  "Tedx Talks": "Welcome to the stage...",
  "Motiversity": "...", // Compilation, no consistent greeting
  "Impact Theory": "Hey everyone, welcome to Impact Theory!",
  "Tom Bilyeu": "Hey guys, Tom Bilyeu!",
  "Brendon Burchard": "Hey everyone, Brendon Burchard!",
  "Tony Robbins": "Hello!",
  "Grant Cardone": "What's going on, Cardone Zone!",
  "Gary Vaynerchuk": "Hey guys, Gary Vaynerchuk!",
  "Simon Sinek": "Hello everyone.",
  "ASMR (Various)": "Hello...", // Varies greatly
  "Storytime (Various)": "So, I have a story...",
  "Q&A (Various)": "Alright, let's answer some questions!",
  "Collaboration (Various)": "Hey everyone!",
  "Parody (Various)": "...", // Varies greatly
  "Haul (Various)": "Hey guys, I just went shopping!",
  "Transformation (Various)": "...", // Often no speaking at the start
  "Day in the Life (Various)": "Good morning, guys!",
  "Travel (Various)": "Hey guys, welcome to my travel vlog!",
  "Cooking/Recipe (Various)": "Hey everyone, welcome to the kitchen!",
  "Fitness/Workout (Various)": "Hey guys, let's get started!",
  "Gaming News (Various)": "What's up gamers, welcome to the news!",
  "Tech Review (Various)": "Hey guys, I'm here to review...",
  "Fashion/Beauty (Various)": "Hey everyone!",
  "Art/Drawing (Various)": "Hey guys, welcome to my art channel!",
  "Science Explainer (Various)": "Hello and welcome!",
  "History Lesson (Various)": "Hello everyone, welcome to history class!",
  "Book Review (Various)": "Hey BookTube!",
  "Film Analysis (Various)": "Hello everyone, welcome to my film analysis!",
  "Music Performance (Various)": "...", // Varies
  "Dance Choreography (Various)": "Hey everyone, let's dance!",
  "Prank (Various)": "Alright, we're setting up...",
  "Myth Busting (Various)": "Can we bust this myth?",
  "DIY/Crafts (Various)": "Hey guys, welcome to my DIY channel!",
  "Coding/Programming (Various)": "Hey everyone, welcome to the tutorial!",
  "Finance/Investing (Various)": "Hey guys, welcome back to the channel!",
  "Language Learning (Various)": "Hello!",
  "Philosophy (Various)": "Hello everyone, let's discuss...",
  "Psychology (Various)": "Hello and welcome to the psychology channel!",
  "Political Commentary (Various)": "Welcome everyone, let's talk politics!",
  "News Recap (Various)": "Here's a recap of the news!",
  "Environmental Advocacy (Various)": "Hey everyone, let's talk about the environment!",
  "Animal Care/Pets (Various)": "Hey guys, welcome back!",
  "Gardening/Farming (Various)": "Hey guys, welcome to the garden!",
  "Car Review/Detailing (Various)": "Hey everyone, I'm here with this car!",
  "Urban Exploration (Various)": "Hey guys, we're going to explore...",
  "Paranormal Investigation (Various)": "Hey guys, tonight we're investigating...",
  "True Crime Analysis (Various)": "Hello everyone, let's dive into this case.",
  "Voice Acting/Impressions (Various)": "Hey everyone!",
  "Acting Skit/Short Film (Various)": "...", // Varies
  "Photography Tips (Various)": "Hey guys, welcome back!",
  "Videography/Editing Tutorial (Various)": "Hey guys, welcome to the tutorial!",
  "Stream Highlights (Various)": "...", // No consistent greeting
  "Best Of Compilation (Various)": "...", // No consistent greeting
  "Commentary": "What's up everyone, welcome back!",
  "Podcast Clip": "...", // Depends on source podcast
  "Music Video": "...", // Varies greatly
  "Lyric Video": "...", // No spoken greeting usually
  "Gaming Commentary": "Alright, let's talk about this game...",
  "Esports Match": "Welcome to the match!",
  "Speed Drawing/Painting": "...", // Often no speaking
  "Digital Art Tutorial": "Hey guys, welcome to the tutorial!",
  "Traditional Art Tutorial": "Hey guys, welcome to the tutorial!",
  "Animation Process": "Hey everyone, here's how I make animations.",
  "Music Production": "Hey everyone, welcome to the studio!",
  "Singing Cover": "Hey guys, here's a cover!",
  "Instrumental Cover": "Hey guys, here's a cover!",
  "Dance Tutorial": "Hey everyone, let's learn this dance!",
  "Cooking Show": "Welcome to the show!",
  "Baking Tutorial": "Hey guys, let's bake something!",
  "Food Challenge": "Alright, time for the challenge!",
  "Workout Routine": "Alright everyone, let's start the workout!",
  "Yoga Session": "Welcome to today's session.",
  "Meditation Guide": "Find a comfortable position.",
  "News Analysis": "Hello everyone, let's analyze the news.",
  "Documentary Series": "Welcome to this series...",
  "Historical Analysis": "Hello everyone, let's analyze this historical event.",
  "Book Summary": "Here's a summary of...",
  "Film Review": "Hey everyone, I just watched...",
  "TV Show Review": "Hey everyone, let's talk about this show.",
  "Trailer Reaction": "Alright, let's watch the trailer!",
  "Tech Unboxing": "Hey guys, I'm unboxing...",
  "Product Review": "Hey everyone, today I'm reviewing...",
  "Comparison Video (Product/Tech)": "Hey everyone, let's compare these two...",
  "Car Detailing": "Hey everyone, let's detail this car.",
  "Motorcycle Review": "Hey everyone, I'm reviewing this motorcycle.",
  "Van Life": "Good morning from the van!",
  "Sailing Vlog": "Ahoy mateys!",
  "Hiking Vlog": "Hey everyone, we're out on a hike!",
  "Camping Vlog": "Hey everyone, we're going camping!",
  "Survival Skills": "Hey everyone, let's learn some survival skills.",
  "Bushcraft": "Hey everyone, let's learn some bushcraft.",
  "Gardening Tips": "Hey guys, welcome to the garden tips!",
  "Farming Vlog": "Hey everyone, welcome to the farm!",
  "Animal Rescue": "Hey everyone, we found an animal in need!",
  "Pet Care Tips": "Hey guys, here are some pet care tips.",
  "Wildlife Documentary": "...", // Voiceover
  "Environmental News": "Hello everyone, let's talk about environmental news.",
  "Climate Change Explanation": "Hello everyone, let's explain climate change.",
  "Political Debate Recap": "Here's a recap of the debate.",
  "Legal Analysis": "Hello everyone, let's analyze this legal case.",
  "Financial News": "Hello everyone, welcome to the financial news.",
  "Stock Market Analysis": "Hey everyone, let's analyze the market.",
  "Real Estate Investing": "Hey guys, let's talk real estate.",
  "Language Lesson": "Hello, welcome to your language lesson.",
  "Cultural Commentary": "Hey everyone, let's discuss culture.",
  "Social Commentary": "Hey everyone, let's discuss social issues.",
  "Debate": "Welcome to the debate.",
  "Interview (General)": "Welcome to the interview.",
  "Expert Interview": "Welcome to the expert interview.",
  "Street Interview": "Alright, we're on the street interviewing people.",
  "Public Speaking Tips": "Hey everyone, here are some public speaking tips.",
  "Presentation Tips": "Hey everyone, here are some presentation tips.",
  "Life Hacks": "Hey everyone, here are some life hacks.",
  "DIY Home Improvement": "Hey guys, let's improve the house.",
  "Woodworking Tutorial": "Hey everyone, welcome to the woodworking tutorial.",
  "Metalworking Tutorial": "Hey everyone, welcome to the metalworking tutorial.",
  "Electronic Project": "Hey everyone, let's build this project.",
  "Coding Livestream": "Hey everyone, welcome to the coding stream!",
  "Gaming Livestream": "Hey everyone, welcome to the stream!",
  "Just Chatting Livestream": "Hey everyone, welcome to the stream!",
  "Art Livestream": "Hey everyone, welcome to the art stream!",
  "Music Livestream": "Hey everyone, welcome to the music stream!",
  "Cooking Livestream": "Hey everyone, welcome to the cooking stream!",
  "Workout Livestream": "Hey everyone, welcome to the workout stream!",
  "Study With Me Livestream": "Hey everyone, welcome to the study stream.",
  "Reaction Compilation": "...", // No consistent greeting
  "Clip Compilation": "...", // No consistent greeting
  "Best Of Streamer": "...", // No consistent greeting
  "Gaming Moments": "...", // No consistent greeting
  "Top 10 List (Gaming)": "Welcome to the top 10 list!",
  "Top 10 List (General)": "Welcome to the top 10 list!",
  "Worst Of Compilation": "...", // No consistent greeting
  "Cursed Content": "...", // No consistent greeting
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
    // Build the full prompt, incorporating the greeting, personality, and video type context
    let fullPrompt = `Write a very long YouTube video script, starting with "${greeting}". The script should be in the style of ${youtuber} (${personality}). The script should be based on the following prompt: "${prompt}".`;

    // Add specific instructions based on video type
    switch (videoType) {
        case 'gameplay':
            fullPrompt += " The script should be about a gameplay video and should include relevant gameplay events to make it more interesting and engaging (for example, jumpscares if it's a horror game, rage if it's a rage game, funny moments if it's a comedy game, intense focus if it's a competitive game, building/redstone if it's Minecraft, etc.).";
            break;
        case 'review':
            fullPrompt += " The script should be a detailed review video, providing in-depth analysis, opinions, pros, and cons about the subject matter.";
            break;
        case 'tutorial':
            fullPrompt += " The script should be a clear, step-by-step tutorial video, providing detailed instructions and explanations. Include steps like 'Step 1', 'Step 2', etc., or 'First, do this...', 'Next, do that...'.";
            break;
        case 'vlog':
            fullPrompt += " The script should be a vlog, documenting personal experiences, thoughts, and activities as they happen. Include transitions like 'later that day', 'cut to', 'heading out to...'.";
            break;
        case 'comedy-sketch':
            fullPrompt += " The script should be a comedy sketch, including dialogue, stage directions for actions and comedic timing, jokes, and humorous situations.";
            break;
        case 'reaction':
            fullPrompt += " The script should be a reaction video, describing what the person is reacting to (e.g., 'watching the clip', 'seeing this image'), expressing genuine reactions (surprise, laughter, shock, confusion, agreement, disagreement), and providing commentary throughout.";
            break;
        case 'podcast':
            fullPrompt += " The script should be a podcast episode, including conversational dialogue, discussions, potential guest interactions, segment transitions, and sign-offs.";
            break;
        case 'apology':
            fullPrompt += " The script should be an apology video, expressing sincere remorse, taking responsibility, explaining the situation (without making excuses), and outlining steps for the future or making amends.";
            break;
        case 'rant':
            fullPrompt += " The script should be a rant, expressing strong, passionate, and potentially exaggerated opinions and criticisms about a particular topic. Use rhetorical questions, frustration, and forceful language.";
            break;
        case 'compilation':
            fullPrompt += " The script should be a compilation video, providing brief introductions or transitions between a series of moments, clips, or highlights around a theme. Describe the type of clips being shown (e.g., 'first clip', 'next moment').";
            break;
        case 'documentary':
            fullPrompt += " The script should be a documentary, providing in-depth information, analysis, and insights on a particular subject. Include narration, potential interview segments (describe who is being interviewed and their expertise), and transitions between topics.";
            break;
        case 'interview':
            fullPrompt += " The script should be an interview, featuring questions from the host and detailed answers from a guest or expert. Structure it with Host: [Question] and Guest: [Answer].";
            break;
        case 'live-stream':
            fullPrompt += " The script should simulate a live-stream, including pauses for reading chat (describe reading chat and responding), spontaneous reactions to events, thank yous for donations/subs (mentioning names), and conversational tangents.";
            break;
        case 'speedrun':
            fullPrompt += " The script should be about a speedrun, focusing on explaining strategies, describing precise execution, reacting to successes or failures, and building tension towards the end.";
            break;
        case 'challenge':
            fullPrompt += " The script should be about a challenge video, describing the challenge rules, showing attempts (describing actions and reactions), expressing frustration or excitement, and concluding with the result.";
            break;
        case 'unboxing':
            fullPrompt += " The script should be about an unboxing video, describing the packaging, showing the opening process, giving first impressions of the item(s), and demonstrating key features.";
            break;
        case 'experiment':
            fullPrompt += " The script should be about an experiment, describing the setup, explaining the hypothesis or goal, detailing the steps of the experiment (describing actions), observing and reacting to the results, and explaining the conclusion.";
            break;
        case 'animation':
            fullPrompt += " The script should be for an animated video, including dialogue and descriptions of visual elements, character actions, and scene changes. Use formatting like [Scene Description] and Character Name: [Dialogue].";
            break;
        case 'music-video':
            fullPrompt += " The script should be for a music video, integrating lyrics with descriptions of visual themes, scene changes, character actions, and artistic expressions in harmony with the music.";
            break;
        case 'educational':
            fullPrompt += " The script should be for an educational video, teaching concepts, providing clear explanations, using examples, and clarifying complex topics in an accessible way. Include transitions between topics.";
            break;
        case 'motivational':
            fullPrompt += " The script should be for a motivational video, inspiring viewers, providing encouragement, sharing personal insights or stories, and offering actionable strategies for success. Use uplifting and empowering language.";
            break;
        case 'mukbang':
            fullPrompt += " The script should be a mukbang video, focusing on describing the food, expressing enjoyment (or dislike), reacting to the taste and textures, and interacting conversationally with the audience.";
            break;
        case 'storytime':
            fullPrompt += " The script should be a storytime video, recounting a personal anecdote or interesting event in an engaging and narrative way. Build tension, include dialogue (if applicable), and reflect on the experience.";
            break;
        case 'q-a':
            fullPrompt += " The script should be a Q&A video, clearly stating the question being answered and providing a detailed response. Structure it like 'Question [Number]: [Question Text]' followed by the answer.";
            break;
        case 'collaboration':
            fullPrompt += " The script should be for a collaboration video with another creator (assume the other creator is present), involving shared activities, discussions, reactions to each other, and conversational banter.";
            break;
        case 'parody':
            fullPrompt += " The script should be a parody, imitating and satirizing a popular video, trend, or genre for comedic effect. Include elements that mock or exaggerate the original content.";
            break;
        case 'haul':
            fullPrompt += " The script should be a haul video, showcasing recent purchases (like clothes, makeup, collectibles, etc.), describing each item, and giving initial impressions or styling ideas.";
            break;
        case 'transformation':
            fullPrompt += " The script should be a transformation video, describing the starting point, explaining the process (e.g., makeup steps, renovation stages, workout routine), and showcasing the final result with reactions.";
            break;
        case 'day-in-life':
            fullPrompt += " The script should be a 'Day in the Life' vlog, detailing typical daily activities and experiences chronologically. Include timestamps or time indicators (e.g., 'Morning', 'Afternoon') and transitions between activities.";
            break;
        case 'travel':
            fullPrompt += " The script should be a travel video, describing destinations, experiences, local culture, food, and providing tips for viewers. Include sensory descriptions (sights, sounds, smells, tastes).";
            break;
        case 'cooking':
            fullPrompt += " The script should be a cooking or recipe video, providing step-by-step instructions and commentary while preparing food. Describe ingredients, techniques, and the final dish.";
            break;
        case 'fitness':
            fullPrompt += " The script should be a fitness or workout video, demonstrating exercises, routines, and offering health tips. Include instructions for each exercise, motivation, and form tips.";
            break;
        case 'gaming-news':
            fullPrompt += " The script should be a gaming news video, discussing recent announcements, updates, releases, and events in the gaming world. Provide analysis and opinion on the news.";
            break;
        case 'tech-review':
            fullPrompt += " The script should be a tech review video, evaluating and discussing electronic devices, software, or gadgets. Describe features, performance, pros, cons, and target audience.";
            break;
        case 'fashion-beauty':
            fullPrompt += " The script should be a fashion or beauty video, offering style advice, makeup tutorials, product reviews, or showcasing outfits. Include detailed descriptions of products, techniques, or clothing.";
            break;
        case 'art-drawing':
            fullPrompt += " The script should be an art or drawing video, demonstrating artistic techniques, creating artwork, or discussing art concepts. Describe the process, materials, and creative decisions.";
            break;
        case 'science-explainer':
            fullPrompt += " The script should be a science explainer video, breaking down complex scientific topics into understandable terms using analogies, examples, and clear language.";
            break;
        case 'history-lesson':
            fullPrompt += " The script should be a history lesson video, discussing historical events, figures, or periods. Provide context, key dates/people, analysis, and significance.";
            break;
        case 'book-review':
            fullPrompt += " The script should be a book review video, summarizing, analyzing themes, discussing characters, and giving opinions on a book without major spoilers (or with a clear spoiler warning).";
            break;
        case 'film-analysis':
            fullPrompt += " The script should be a film analysis video, critically reviewing, interpreting themes, analyzing cinematic techniques, and discussing a movie or TV show in detail (with spoiler warnings as needed).";
            break;
        case 'music-performance':
            fullPrompt += " The script should be a music performance video, introducing the piece/song, performing (describe the performance or just the lead-in/out), and potentially discussing the music afterwards.";
            break;
        case 'dance-choreography':
            fullPrompt += " The script should be a dance choreography video, introducing the piece/music, potentially explaining the inspiration, performing (describe the performance), and discussing the choreography afterwards.";
            break;
        case 'prank':
            fullPrompt += " The script should be a prank video, describing the setup of the prank, detailing the execution, and capturing and reacting to the target's reaction. Focus on the humorous outcome.";
            break;
        case 'myth-busting':
            fullPrompt += " The script should be a myth busting video, stating the myth, explaining why people believe it, designing and performing an experiment (describe steps and results), and concluding whether the myth is busted or confirmed.";
            break;
        case 'diy-crafts':
            fullPrompt += " The script should be a DIY or crafts video, providing clear, step-by-step instructions for creating something. List materials needed and describe each stage of the process.";
            break;
        case 'coding-programming':
            fullPrompt += " The script should be a coding or programming tutorial, explaining concepts, demonstrating how to write code step-by-step, and explaining the function of the code.";
            break;
        case 'finance-investing':
            fullPrompt += " The script should be a finance or investing video, providing information, explaining concepts (like budgeting, saving, investing), and offering practical advice. Use clear and understandable financial terms.";
            break;
        case 'language-learning':
            fullPrompt += " The script should be a language learning video, teaching vocabulary, grammar rules, pronunciation, or conversational skills in a new language. Include example sentences and practice exercises.";
            break;
        case 'philosophy':
            fullPrompt += " The script should be a philosophy video, discussing philosophical concepts, thinkers, or questions. Explain complex ideas in an accessible way and encourage viewers to think critically.";
            break;
        case 'psychology':
            fullPrompt += " The script should be a psychology video, explaining psychological principles, famous studies, or behaviors. Use real-world examples and make the concepts relatable.";
            break;
        case 'political-commentary':
            fullPrompt += " The script should be a political commentary video, discussing current political events, issues, and opinions. Provide context, analyze different perspectives, and state the commentator's viewpoint clearly.";
            break;
        case 'news-recap':
            fullPrompt += " The script should be a news recap video, summarizing recent news headlines and stories concisely. Present the facts clearly and potentially offer brief commentary.";
            break;
        case 'environmental-advocacy':
            fullPrompt += " The script should be an environmental advocacy video, raising awareness about environmental issues, explaining their impact, and suggesting solutions or ways viewers can help. Use persuasive language.";
            break;
        case 'animal-care':
            fullPrompt += " The script should be an animal care or pets video, providing tips on caring for pets, demonstrating care routines, or showcasing interactions with animals. Focus on empathy and practical advice.";
            break;
        case 'gardening-farming':
            fullPrompt += " The script should be a gardening or farming video, offering tips on planting, growing, or harvesting, demonstrating techniques, or documenting growth and daily life on a farm/garden.";
            break;
        case 'car-review':
            fullPrompt += " The script should be a car review or detailing video, evaluating a vehicle's features, performance, and design, or demonstrating the process of cleaning and restoring a car. Use descriptive language about the vehicle.";
            break;
        case 'urban-exploration':
            fullPrompt += " The script should be an urban exploration video, documenting visits to abandoned or less-visited places. Describe the location, its history (if known), and the atmosphere. Include moments of discovery and caution.";
            break;
        case 'paranormal-investigation':
            fullPrompt += " The script should be a paranormal investigation video, exploring locations believed to be haunted or supernatural. Describe the location, its history, investigate potential activity (describing actions and perceived events), and reflect on findings.";
            break;
        case 'true-crime':
            fullPrompt += " The script should be a true crime analysis video, recounting and discussing details of a real criminal case. Present the facts clearly, discuss theories or analysis, and maintain a respectful tone towards victims.";
            break;
        case 'voice-acting':
            fullPrompt += " The script should be a voice acting or impressions video, demonstrating vocal skills, performing characters, or doing impressions. Include examples of different voices or techniques.";
            break;
        case 'acting-skit':
            fullPrompt += " The script should be an acting skit or short film, featuring scripted dialogue and scene descriptions. Structure it like a screenplay with scene headings, character names, dialogue, and action descriptions.";
            break;
        case 'photography-tips':
            fullPrompt += " The script should be a photography tips video, offering advice and tutorials on taking better photos. Explain concepts like composition, lighting, or camera settings, and show examples.";
            break;
        case 'videography-editing':
            fullPrompt += " The script should be a videography or editing tutorial, explaining how to film shots, use camera settings, or demonstrate techniques in editing software. Provide clear step-by-step instructions.";
            break;
        case 'stream-highlights':
            fullPrompt += " The script should be a stream highlights compilation, providing brief introductions or reactions to memorable moments from live streams. Describe the context of each clip.";
            break;
        case 'best-of-compilation':
            fullPrompt += " The script should be a 'Best Of' compilation video, providing brief introductions or reactions to a collection of memorable moments, often across different videos or streams. Describe the type of moment being shown.";
            break;
        case 'commentary':
            fullPrompt += " The script should be a commentary video, discussing and reacting to online content, news, or other media. Provide analysis, opinions, and integrate reactions to specific points in the source material.";
            break;
        case 'podcast-clip':
            fullPrompt += " The script should be a short podcast clip, featuring a concise segment of conversational dialogue or discussion focused on a specific topic or highlight from a longer episode.";
            break;
        case 'music-video': // Re-added for clarity
            fullPrompt += " The script should be for a music video, integrating lyrics with descriptions of visual themes, scene changes, character actions, and artistic expressions in harmony with the music.";
            break;
        case 'lyric-video':
            fullPrompt += " The script should be for a lyric video, primarily displaying the song's lyrics in sync with the music, with minimal or abstract visual descriptions in the background.";
            break;
        case 'gaming-commentary': // More specific than general commentary
            fullPrompt += " The script should be a gaming commentary video, discussing gameplay, strategies, game design, or news while playing or watching a game. Focus the commentary specifically on the gaming context.";
            break;
        case 'esports-match':
            fullPrompt += " The script should be a script for live or recorded commentary over an esports match. Include introductions to teams/players, analysis of strategies, reactions to plays, and concluding remarks.";
            break;
        case 'speed-drawing-painting':
            fullPrompt += " The script should be for a speed drawing or painting video, providing brief commentary introducing the artwork, the process (even if sped up), materials used, and thoughts on the final piece.";
            break;
        case 'digital-art-tutorial':
            fullPrompt += " The script should be a digital art tutorial, providing step-by-step instructions on using digital tools or software to create art. Explain techniques and demonstrate them clearly.";
            break;
        case 'traditional-art-tutorial':
            fullPrompt += " The script should be a traditional art tutorial, providing step-by-step instructions on using physical media (like pencils, paints, clay) to create art. Describe materials and techniques.";
            break;
        case 'animation-process':
            fullPrompt += " The script should be a video detailing the animation process, describing the steps involved from concept to final render. Include explanations of software, techniques, and challenges.";
            break;
        case 'music-production':
            fullPrompt += " The script should be a music production video, demonstrating how to create music using instruments, software, and recording equipment. Explain the steps of composing, recording, mixing, or mastering.";
            break;
        case 'singing-cover':
            fullPrompt += " The script should be for a singing cover video, introducing the song and original artist, performing the cover (describe the performance), and potentially discussing the performance or inspiration.";
            break;
        case 'instrumental-cover':
            fullPrompt += " The script should be for an instrumental cover video, introducing the song and original artist, performing the cover on an instrument (describe the performance), and potentially discussing the performance or instrument.";
            break;
        case 'dance-tutorial':
            fullPrompt += " The script should be a dance tutorial, providing clear, step-by-step instructions on how to perform a specific dance or set of moves. Break down complex movements.";
            break;
        case 'cooking-show':
            fullPrompt += " The script should be for a cooking show, with a host guiding the audience through preparing a recipe. Include clear instructions, cooking tips, and engaging commentary.";
            break;
        case 'baking-tutorial':
            fullPrompt += " The script should be a baking tutorial, providing clear, step-by-step instructions on how to bake specific items. Emphasize measurements and techniques specific to baking.";
            break;
        case 'food-challenge':
            fullPrompt += " The script should be a food challenge video, describing the challenge rules, showing attempts (describing eating actions and reactions), expressing difficulty or enjoyment, and concluding with the result.";
            break;
        case 'workout-routine':
            fullPrompt += " The script should be a workout routine video, demonstrating exercises, explaining proper form, suggesting reps/sets, and providing motivation throughout the routine.";
            break;
        case 'yoga-session':
            fullPrompt += " The script should be a guided yoga session, providing instructions for poses, breathing techniques, and transitions between movements. Maintain a calm and instructional tone.";
            break;
        case 'meditation-guide':
            fullPrompt += " The script should be a guided meditation, providing instructions for posture, breathing, and focus points to guide the listener through a meditation session. Maintain a calm and soothing tone.";
            break;
        case 'news-analysis': // More specific than news recap or political commentary
            fullPrompt += " The script should be a news analysis video, taking a news story or trend and providing in-depth analysis, context, and discussion beyond a simple recap.";
            break;
        case 'documentary-series':
            fullPrompt += " The script should be for an episode of a documentary series, focusing on a specific aspect of the overall subject. Include narration, potential interviews (describe who and what they say), and transitions to cover different angles.";
            break;
        case 'historical-analysis': // More specific than history lesson
            fullPrompt += " The script should be a historical analysis video, examining a specific historical event, figure, or period in detail, discussing causes, effects, and interpretations.";
            break;
        case 'book-summary':
            fullPrompt += " The script should be a book summary video, providing a concise yet comprehensive overview of a book's plot, main characters, and key themes.";
            break;
        case 'film-review': // More specific than film analysis
            fullPrompt += " The script should be a film review video, giving a critical assessment of a movie, discussing plot, acting, direction, and overall impression.";
            break;
        case 'tv-show-review':
            fullPrompt += " The script should be a TV show review video, giving a critical assessment of a television show, discussing plot, characters, writing, and overall impression.";
            break;
        case 'trailer-reaction':
            fullPrompt += " The script should be a trailer reaction video, describing the trailer as it plays and expressing real-time reactions (excitement, confusion, predictions, analysis) throughout.";
            break;
        case 'tech-unboxing': // More specific than general unboxing
            fullPrompt += " The script should be a tech unboxing video, focusing specifically on opening and examining a new electronic device or gadget. Describe the packaging, contents, and initial feel of the product.";
            break;
        case 'product-review': // More general than tech review
            fullPrompt += " The script should be a detailed product review, evaluating any type of product based on features, performance, quality, and value, providing a recommendation at the end.";
            break;
        case 'comparison-video-product-tech':
            fullPrompt += " The script should be a comparison video, analyzing and contrasting two or more products or pieces of technology based on specific criteria (features, price, performance, design) and concluding which is better for whom.";
            break;
        case 'car-detailing': // More specific than car review
            fullPrompt += " The script should be a car detailing video, providing instructions and demonstrating techniques for thoroughly cleaning and restoring a car's appearance, inside and out.";
            break;
        case 'motorcycle-review':
            fullPrompt += " The script should be a motorcycle review video, evaluating a motorcycle based on design, performance, handling, and riding experience.";
            break;
        case 'van-life':
            fullPrompt += " The script should be a van life vlog, documenting daily activities, challenges, and experiences while living and traveling in a van. Focus on the lifestyle and locations visited.";
            break;
        case 'sailing-vlog':
            fullPrompt += " The script should be a sailing vlog, documenting daily activities, challenges, and experiences while living and traveling on a sailboat. Focus on sailing, boat maintenance, and locations visited.";
            break;
        case 'hiking-vlog':
            fullPrompt += " The script should be a hiking vlog, documenting a hike, describing the trail, scenery, challenges, and feelings during the trek.";
            break;
        case 'camping-vlog':
            fullPrompt += " The script should be a camping vlog, documenting a camping trip, including setting up camp, activities, cooking outdoors, and enjoying nature.";
            break;
        case 'survival-skills':
            fullPrompt += " The script should be a survival skills tutorial, demonstrating and explaining techniques needed to survive in the wilderness (e.g., fire starting, shelter building, finding water).";
            break;
        case 'bushcraft':
            fullPrompt += " The script should be a bushcraft tutorial, demonstrating and explaining skills using natural materials in a wilderness setting (e.g., carving wood, building tools).";
            break;
        case 'gardening-tips-specific-plant':
            fullPrompt += " The script should be a gardening tips video focused on a specific plant, providing detailed instructions on how to plant, care for, and harvest that particular plant.";
            break;
        case 'harvesting-vlog-farming':
            fullPrompt += " The script should be a harvesting vlog, documenting the process of harvesting crops on a farm. Describe the crops, the methods used, and the yield.";
            break;
        case 'animal-rescue':
            fullPrompt += " The script should be an animal rescue video, documenting the process of rescuing an animal, providing care, and potentially finding it a home. Focus on the emotional aspect and the animal's well-being.";
            break;
        case 'pet-care-tips':
            fullPrompt += " The script should be a pet care tips video, providing advice and demonstrating techniques for caring for pets (e.g., dog training, cat grooming, feeding advice).";
            break;
        case 'wildlife-documentary':
            fullPrompt += " The script should be for a wildlife documentary, providing narration and descriptions of animal behavior, habitats, and conservation efforts. Focus on observing and explaining the natural world.";
            break;
        case 'environmental-news':
            fullPrompt += " The script should be an environmental news video, discussing recent news headlines and stories related to the environment, providing context and potential implications.";
            break;
        case 'climate-change-explanation':
            fullPrompt += " The script should be a video explaining climate change, breaking down the science, impacts, and potential solutions in an accessible way.";
            break;
        case 'political-debate-recap':
            fullPrompt += " The script should be a recap of a political debate, summarizing the key arguments, moments, and outcomes, potentially providing analysis on performance.";
            break;
        case 'legal-analysis':
            fullPrompt += " The script should be a legal analysis video, discussing legal concepts, recent court cases, or legal news, explaining the legal principles involved.";
            break;
        case 'financial-news':
            fullPrompt += " The script should be a financial news video, discussing recent news headlines and stories related to finance, investing, and the economy.";
            break;
        case 'stock-market-analysis':
            fullPrompt += " The script should be a stock market analysis video, examining market trends, specific stocks, and providing analysis and potential outlooks for investors.";
            break;
        case 'real-estate-investing':
            fullPrompt += " The script should be a real estate investing video, providing information and advice on buying, selling, or managing investment properties.";
            break;
        case 'language-lesson':
            fullPrompt += " The script should be a language lesson video, teaching specific vocabulary, grammar points, or phrases in a target language with explanations and examples.";
            break;
        case 'cultural-commentary':
            fullPrompt += " The script should be a cultural commentary video, discussing and analyzing trends, phenomena, or issues within culture (e.g., internet culture, pop culture, social trends).";
            break;
        case 'social-commentary':
            fullPrompt += " The script should be a social commentary video, discussing and analyzing social issues, trends, or phenomena.";
            break;
        case 'debate':
            fullPrompt += " The script should be for a debate video between two or more people, presenting arguments and counter-arguments on a given topic. Structure with clear turns for each speaker.";
            break;
        case 'interview-general':
            fullPrompt += " The script should be a general interview, with a host asking questions to a guest about their experiences, work, or opinions on various topics.";
            break;
        case 'expert-interview':
            fullPrompt += " The script should be an expert interview, with a host asking questions to an expert in a specific field to gain insights and information on complex topics.";
            break;
        case 'street-interview':
            fullPrompt += " The script should simulate a street interview, with the host asking random people questions on a specific topic and capturing their varied responses.";
            break;
        case 'public-speaking-tips':
            fullPrompt += " The script should be a video providing tips and advice on improving public speaking skills, including structure, delivery, and managing nervousness.";
            break;
        case 'presentation-tips':
            fullPrompt += " The script should be a video providing tips and advice on giving effective presentations, including slide design, structuring information, and engaging the audience.";
            break;
        case 'life-hacks':
            fullPrompt += " The script should be a life hacks video, demonstrating simple and clever tips or tricks to solve common problems or make everyday tasks easier.";
            break;
        case 'diy-home-improvement':
            fullPrompt += " The script should be a DIY home improvement tutorial, providing step-by-step instructions for a home renovation or repair project.";
            break;
        case 'woodworking-tutorial':
            fullPrompt += " The script should be a woodworking tutorial, providing step-by-step instructions on how to create something using woodworking tools and techniques.";
            break;
        case 'metalworking-tutorial':
            fullPrompt += " The script should be a metalworking tutorial, providing step-by-step instructions on how to create something using metalworking tools and techniques.";
            break;
        case 'electronic-project':
            fullPrompt += " The script should be for an electronic project video, demonstrating how to build an electronic circuit or device, explaining the components and steps.";
            break;
        case 'coding-livestream':
            fullPrompt += " The script should simulate a coding livestream, with the creator coding in real-time, explaining their process, and interacting with chat as they work.";
            break;
        case 'gaming-livestream':
            fullPrompt += " The script should simulate a gaming livestream, with the creator playing a game, providing commentary, reacting to gameplay events, and interacting with chat.";
            break;
        case 'just-chatting-livestream':
            fullPrompt += " The script should simulate a 'Just Chatting' livestream, with the creator talking conversationally about various topics, answering chat questions, and interacting casually with the audience.";
            break;
        case 'art-livestream':
            fullPrompt += " The script should simulate an art livestream, with the creator working on an art piece in real-time, discussing their process, and interacting with chat.";
            break;
        case 'music-livestream':
            fullPrompt += " The script should simulate a music livestream, with the creator performing music (playing instruments, singing), potentially creating music, and interacting with chat.";
            break;
        case 'cooking-livestream':
            fullPrompt += " The script should simulate a cooking livestream, with the creator cooking in real-time, explaining the steps, and interacting with chat.";
            break;
        case 'workout-livestream':
            fullPrompt += " The script should simulate a workout livestream, with the creator leading a workout routine in real-time and interacting with chat.";
            break;
        case 'study-with-me-livestream':
            fullPrompt += " The script should simulate a 'Study With Me' livestream, with minimal talking at the start and end, focusing on providing ambient study sounds or music, and occasional text updates or chat interaction during breaks.";
            break;
        case 'reaction-compilation':
            fullPrompt += " The script should be a reaction compilation video, providing brief introductions or commentary between clips of multiple people reacting to the same or similar content.";
            break;
        case 'clip-compilation': // More general than stream highlights or best of
            fullPrompt += " The script should be a clip compilation video, providing brief introductions or transitions between a series of short, often humorous or impressive, clips from various sources.";
            break;
        case 'best-of-streamer':
            fullPrompt += " The script should be a 'Best Of' compilation focused on a specific streamer, compiling their most entertaining, funny, or skilled moments from various streams.";
            break;
        case 'gaming-moments':
            fullPrompt += " The script should be a gaming moments compilation, compiling funny, impressive, or memorable clips specifically from gameplay across different games or players.";
            break;
        case 'top-10-list-gaming':
            fullPrompt += " The script should be a Top 10 list video focused on gaming, introducing the list and counting down 10 items (games, moments, characters, etc.), describing each and explaining its ranking.";
            break;
        case 'top-10-list-general':
            fullPrompt += " The script should be a Top 10 list video on a general topic, introducing the list and counting down 10 items, describing each and explaining its ranking.";
            break;
        case 'worst-of-compilation':
            fullPrompt += " The script should be a 'Worst Of' compilation video, compiling moments that are bad, frustrating, or failed attempts.";
            break;
        case 'cursed-content':
            fullPrompt += " The script should be a 'Cursed Content' video, reacting to and describing strange, unsettling, or bizarre online content.";
            break;
        case 'deep-dive-topic-explanation':
            fullPrompt += " The script should be a deep dive video, exploring a complex topic in great detail, breaking it down into understandable parts, and providing comprehensive information.";
            break;
        case 'explainer-video-general':
            fullPrompt += " The script should be a general explainer video, clearly and concisely explaining a concept, idea, or phenomenon.";
            break;
        case 'vs-video-comparison':
            fullPrompt += " The script should be a 'Vs.' or comparison video, analyzing and contrasting two or more things (products, ideas, characters, events) based on specific criteria.";
            break;
        case 'tier-list-gaming-general':
            fullPrompt += " The script should be a Tier List video, evaluating and ranking items (games, characters, food, etc.) into different tiers based on criteria and explaining the placement of each item.";
            break;
        case 'guide-video-gaming-general':
            fullPrompt += " The script should be a guide video, providing helpful instructions, tips, or strategies on how to achieve something in a game or real life.";
            break;
        case 'walkthrough-gaming':
            fullPrompt += " The script should be a gaming walkthrough video, providing a step-by-step guide on how to complete a game or a specific level/section, explaining puzzles, strategies, and objectives.";
            break;
        case 'lets-play-gaming':
            fullPrompt += " The script should be a 'Let's Play' video, featuring ongoing commentary and reactions while playing through a video game. Focus on entertainment and engaging with the game and audience.";
            break;
        case 'first-impressions-gaming':
            fullPrompt += " The script should be a first impressions video on a game, sharing initial thoughts, reactions, and opinions while playing it for the first time.";
            break;
        case 'gaming-commentary-esports':
            fullPrompt += " The script should be a gaming commentary video specifically focused on esports, providing analysis and play-by-play during a competitive gaming match.";
            break;
        case 'esports-analysis':
            fullPrompt += " The script should be an esports analysis video, breaking down strategies, team compositions, player performance, and key moments from esports matches or the competitive scene.";
            break;
        case 'tournament-recap-esports':
            fullPrompt += " The script should be a recap video of an esports tournament, summarizing results, highlighting key matches, and discussing overall outcomes and standout players.";
            break;
        case 'patch-notes-breakdown-gaming':
            fullPrompt += " The script should be a patch notes breakdown video for a game, going through recent updates or changes, explaining what they do, and discussing their potential impact on gameplay.";
            break;
        case 'build-guide-gaming':
            fullPrompt += " The script should be a build guide video for a game, showing how to create an effective character build, item set, or strategy, explaining the choices and demonstrating its use.";
            break;
        case 'lore-explanation-gaming-fantasy-sci-fi':
            fullPrompt += " The script should be a lore explanation video, delving into the background story, history, characters, and world details of a game, fantasy series, or sci-fi universe.";
            break;
        case 'fan-theory-discussion':
            fullPrompt += " The script should be a fan theory discussion video, exploring and analyzing popular theories created by fans about a fictional work (game, movie, show, book).";
            break;
        case 'wishlist-video-products-features':
            fullPrompt += " The script should be a wishlist video, describing desired products, features, or improvements related to a hobby, game, or area of interest.";
            break;
        case 'setup-tour-gaming-tech':
            fullPrompt += " The script should be a setup tour video, showcasing a personal gaming setup, workspace, or collection of technology, describing the components and why they are used.";
            break;
        case 'collection-showcase-gaming-collectibles':
            fullPrompt += " The script should be a collection showcase video, displaying a personal collection of items (games, figures, cards, etc.), discussing specific pieces and the history of the collection.";
            break;
        case 'unboxing-haul': // More specific than general unboxing or haul
            fullPrompt += " The script should be an unboxing haul video, opening and displaying multiple new purchases, combining the excitement of unboxing with the showing off of a haul.";
            break;
        case 'monthly-favorites':
            fullPrompt += " The script should be a monthly favorites video, discussing favorite products, media (movies, books, music), or experiences from the past month and recommending them.";
            break;
        case 'yearly-recap':
            fullPrompt += " The script should be a yearly recap video, summarizing personal or channel events, achievements, and experiences from the past year.";
            break;
        case 'goal-setting-progress-update':
            fullPrompt += " The script should be a goal setting or progress update video, discussing personal goals set (e.g., fitness, learning, creative projects) and providing an update on the progress made.";
            break;
        case 'morning-routine':
            fullPrompt += " The script should be a morning routine video, documenting the typical activities performed in the morning, from waking up to starting the day.";
            break;
        case 'evening-routine':
            fullPrompt += " The script should be an evening routine video, documenting the typical activities performed in the evening, winding down before bed.";
            break;
        case 'healthy-habits':
            fullPrompt += " The script should be a healthy habits video, discussing and demonstrating positive habits related to health and wellness (e.g., drinking water, stretching, healthy eating).";
            break;
        case 'meal-prep':
            fullPrompt += " The script should be a meal prep video, demonstrating how to prepare meals in advance for the week, including cooking steps and packaging.";
            break;
        case 'recipe-tasting-review':
            fullPrompt += " The script should be a recipe tasting and review video, trying food made from a specific recipe and giving opinions on the taste, texture, and success of the recipe.";
            break;
        case 'restaurant-review':
            fullPrompt += " The script should be a restaurant review video, documenting a visit to a restaurant, describing the atmosphere, food ordered, taste, presentation, and service, and giving an overall rating.";
            break;
        case 'food-vlog':
            fullPrompt += " The script should be a food vlog, documenting experiences related to food, such as visiting restaurants, trying new foods, or going grocery shopping.";
            break;
        case 'taste-test':
            fullPrompt += " The script should be a taste test video, trying and comparing different varieties of the same food or drink item (e.g., different brands of soda, different flavors of chips) and giving reactions.";
            break;
        case 'workout-challenge':
            fullPrompt += " The script should be a workout challenge video, attempting or demonstrating a specific fitness challenge (e.g., 30-day squat challenge, trying a difficult exercise).";
            break;
        case 'fitness-journey-update':
            fullPrompt += " The script should be a fitness journey update video, sharing personal progress, challenges, and insights related to a fitness goal or journey.";
            break;
        case 'training-vlog-fitness-sports':
            fullPrompt += " The script should be a training vlog, documenting training sessions for fitness or sports, showing exercises, drills, and discussing the training process.";
            break;
        case 'sports-commentary':
            fullPrompt += " The script should be for sports commentary, providing play-by-play and analysis during a sports event.";
            break;
        case 'sports-analysis':
            fullPrompt += " The script should be a sports analysis video, breaking down strategies, player performance, and key moments from sports games or seasons.";
            break;
        case 'match-recap-sports':
            fullPrompt += " The script should be a recap video of a sports match, summarizing the score, key plays, and outcomes.";
            break;
        case 'athlete-interview':
            fullPrompt += " The script should be an interview with an athlete, asking questions about their training, career, and experiences.";
            break;
        case 'fashion-haul': // More specific than general haul
            fullPrompt += " The script should be a fashion haul video, showcasing recent clothing purchases, trying them on, and giving opinions on style and fit.";
            break;
        case 'makeup-tutorial': // More specific than fashion/beauty
            fullPrompt += " The script should be a makeup tutorial, demonstrating how to apply makeup to achieve a specific look, explaining products and techniques used.";
            break;
        case 'skincare-routine':
            fullPrompt += " The script should be a skincare routine video, demonstrating the steps and products used for a daily or nightly skincare routine and explaining their benefits.";
            break;
        case 'beauty-product-review': // More specific than product review
            fullPrompt += " The script should be a beauty product review, evaluating a makeup or skincare product based on effectiveness, application, ingredients, and value.";
            break;
        case 'hair-tutorial':
            fullPrompt += " The script should be a hair tutorial, demonstrating how to style, cut, or care for hair using specific techniques or products.";
            break;
        case 'outfit-ideas':
            fullPrompt += " The script should be an outfit ideas video, showcasing different clothing combinations or styles for various occasions.";
            break;
        case 'fashion-advice':
            fullPrompt += " The script should be a fashion advice video, providing tips on style, dressing for body type, building a wardrobe, or following fashion trends.";
            break;
        case 'drawing-tutorial': // More specific than art/drawing
            fullPrompt += " The script should be a drawing tutorial, providing step-by-step instructions on how to draw specific subjects or use specific drawing techniques.";
            break;
        case 'painting-tutorial': // More specific than art/drawing
            fullPrompt += " The script should be a painting tutorial, providing step-by-step instructions on how to paint specific subjects or use specific painting techniques.";
            break;
        case 'digital-art-speedpaint':
            fullPrompt += " The script should be a digital art speedpaint video, showing the process of creating digital art at a sped-up pace, often with commentary explaining the steps or artistic choices.";
            break;
        case 'sculpting-tutorial':
            fullPrompt += " The script should be a sculpting tutorial, providing step-by-step instructions on how to sculpt using materials like clay, demonstrating techniques and tools.";
            break;
        case 'art-challenge-drawing-painting':
            fullPrompt += " The script should be an art challenge video, participating in a drawing or painting challenge (e.g., drawing with eyes closed, using limited colors) and reacting to the results.";
            break;
        case 'art-supply-review':
            fullPrompt += " The script should be an art supply review video, testing and evaluating different art materials (e.g., pencils, paints, brushes) based on performance, quality, and value.";
            break;
        case 'philosophy-discussion': // More specific than philosophy
            fullPrompt += " The script should be a philosophical discussion video, featuring a conversation between two or more people on philosophical concepts or questions.";
            break;
        case 'psychology-experiment-explanation': // More specific than psychology
            fullPrompt += " The script should be a video explaining a specific famous psychology experiment, detailing the setup, methodology, results, and implications.";
            break;
        case 'mental-health-discussion':
            fullPrompt += " The script should be a mental health discussion video, openly talking about topics related to mental health, sharing personal experiences, providing information, or reducing stigma.";
            break;
        case 'current-events-discussion': // More general than political commentary or news analysis
            fullPrompt += " The script should be a current events discussion video, talking about recent events happening in the world from a general perspective.";
            break;
        case 'political-analysis-deep-dive':
            fullPrompt += " The script should be a deep dive political analysis video, examining a specific political issue, policy, or historical event in significant detail, providing comprehensive analysis and context.";
            break;
        case 'interview-political-figure':
            fullPrompt += " The script should be an interview with a political figure, asking questions about their policies, views, or experiences in politics.";
            break;
        case 'debate-political':
            fullPrompt += " The script should be for a political debate video, featuring participants arguing different sides of a political issue.";
            break;
        case 'news-commentary': // Similar to news analysis, maybe redundant
            fullPrompt += " The script should be a news commentary video, providing opinions and analysis on recent news stories.";
            break;
        case 'environmental-tip':
            fullPrompt += " The script should be a short video providing a practical tip or action viewers can take to help the environment.";
            break;
        case 'wildlife-conservation':
            fullPrompt += " The script should be a video discussing wildlife conservation efforts, highlighting endangered species, conservation projects, or the importance of biodiversity.";
            break;
        case 'exploring-abandoned-places-safety-tips':
            fullPrompt += " The script should be a video providing safety tips and advice for people interested in urban exploration or exploring abandoned places.";
            break;
        case 'paranormal-storytelling': // More specific than paranormal investigation
            fullPrompt += " The script should be a video where the creator recounts spooky or seemingly paranormal stories, either personal or reported by others, focusing on the narrative and eerie atmosphere.";
            break;
        case 'investigative-journalism-true-crime':
            fullPrompt += " The script should be a true crime video formatted as investigative journalism, presenting evidence, timelines, and analysis of a case in a detailed and objective manner.";
            break;
        case 'voice-acting-practice':
            fullPrompt += " The script should be a video demonstrating voice acting warm-ups, exercises, or practices, potentially performing short script excerpts in different voices.";
            break;
        case 'impressions-tutorial':
            fullPrompt += " The script should be a tutorial on how to do vocal impressions, breaking down the techniques used to imitate specific voices or types of voices.";
            break;
        case 'acting-class-workshop':
            fullPrompt += " The script should be a video documenting or simulating an acting class or workshop, showing exercises, scene work, and feedback.";
            break;
        case 'short-film-analysis': // More specific than film analysis
            fullPrompt += " The script should be a video analyzing a specific short film, discussing its themes, techniques, and effectiveness.";
            break;
        case 'photography-tutorial-specific-technique':
            fullPrompt += " The script should be a photography tutorial focusing on a single, specific technique (e.g., long exposure, portrait lighting, macro photography).";
            break;
        case 'videography-tutorial-specific-equipment':
            fullPrompt += " The script should be a videography tutorial demonstrating how to use a specific piece of video equipment (e.g., a gimbal, a specific camera feature, lighting equipment).";
            break;
        case 'editing-tutorial-software-specific':
            fullPrompt += " The script should be a video tutorial teaching how to use a specific feature or tool within a particular video editing software (e.g., masking in Premiere Pro, color grading in DaVinci Resolve).";
            break;
    }


    const completion = await websim.chat.completions.create({
      messages: [
        {
          role: "user",
          content: fullPrompt,
        },
      ],
      max_tokens: 4096, // Keep max_tokens high for very long scripts
    });

    const script = completion.content;
    scriptOutput.textContent = script;

  } catch (error) {
    console.error("Error generating script:", error);
    scriptOutput.textContent = "An error occurred while generating the script. Please try again.";
  }
}