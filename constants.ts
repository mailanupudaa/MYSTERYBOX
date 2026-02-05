
import { MovieBox, Language } from './types';

export const UI_STRINGS: Record<Language, any> = {
  en: {
    title_top: "🎁 THE ULTIMATE",
    title_main: "MYSTERY BOX",
    title_sub: "MOVIE CHALLENGE",
    instructions: "Select a Box → Reveal Hints → Guess the Movie",
    grid_btn: "Mystery Grid",
    wheel_btn: "Lucky Wheel",
    box: "BOX",
    guess: "GUESS THE MOVIE!",
    seconds: "SECONDS",
    time_up: "TIME UP!",
    next_hint: "REVEAL NEXT HINT",
    no_more_hints: "NO MORE HINTS",
    reveal_ans: "REVEAL ANSWER 🎬",
    back: "← BACK TO BOXES",
    the_movie_is: "THE MOVIE IS",
    used: "USED",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    edit_wheel: "Edit Wheel",
    add: "Add",
    winner_is: "The Winner is",
    keep_item: "Keep Item",
    remove_item: "Remove Item",
    spin: "Spin the Wheel",
    spinning: "Spinning...",
    total_segments: "Total Segments",
    dev: "Developed by"
  },
  ta: {
    title_top: "🎁 மிகச்சிறந்த",
    title_main: "மர்மப் பெட்டி",
    title_sub: "சினிமா சவால்",
    instructions: "பெட்டியைத் தேர்ந்தெடு → குறிப்புகளைப் பார் → படத்தைக் கண்டுபிடி",
    grid_btn: "பெட்டி கட்டம்",
    wheel_btn: "அதிர்ஷ்ட சக்கரம்",
    box: "பெட்டி",
    guess: "படத்தைக் கண்டுபிடி!",
    seconds: "வினொடிகள்",
    time_up: "நேரம் முடிந்தது!",
    next_hint: "அடுத்த குறிப்பு",
    no_more_hints: "குறிப்புகள் இல்லை",
    reveal_ans: "பதிலைக் காட்டு 🎬",
    back: "← பின்னே செல்ல",
    the_movie_is: "அந்தத் திரைப்படம்",
    used: "முடிந்தது",
    easy: "எளிது",
    medium: "நடுத்தரம்",
    hard: "கடினம்",
    edit_wheel: "சக்கரத்தை மாற்று",
    add: "சேர்",
    winner_is: "வெற்றியாளர்",
    keep_item: "அப்படியே வை",
    remove_item: "நீக்கிவிடு",
    spin: "சக்கரத்தைச் சுழற்று",
    spinning: "சுழல்கிறது...",
    total_segments: "மொத்த பிரிவுகள்",
    dev: "உருவாக்கம்"
  }
};

export const MOVIE_DATA: MovieBox[] = [
  { 
    id: 1, difficulty: 'Hard', answer: "Aaranya Kaandam", answer_ta: "ஆரண்ய காண்டம்",
    hints_en: ["A bag of cocaine and a rooster fight.", "A story of one day and many gangsters.", "The first neo-noir film in Tamil.", "A grandson, a grandfather, and a lot of debt."],
    hints_ta: ["ஒரு கொகைன் பை மற்றும் சேவல் சண்டை.", "ஒரு நாள் கதை மற்றும் பல ரவுடிகள்.", "தமிழின் முதல் நியோ-நாய்ர் படம்.", "ஒரு பேரன், ஒரு தாத்தா, மற்றும் கடன்."]
  },
  { 
    id: 2, difficulty: 'Hard', answer: "Kadaisi Vivasayi", answer_ta: "கடைசி விவசாயி",
    hints_en: ["A court case about a dead peacock.", "An old man growing rice for God.", "The judge visits a simple village hut.", "No professional actors in the main lead."],
    hints_ta: ["இறந்த மயிலைப் பற்றிய நீதிமன்ற வழக்கு.", "கடவுளுக்காக நெல் வளர்க்கும் ஒரு முதியவர்.", "நீதிபதி கிராமத்து குடிசைக்கு வருகிறார்.", "முக்கிய கதாபாத்திரத்தில் நடிகர்கள் கிடையாது."]
  },
  { 
    id: 3, difficulty: 'Medium', answer: "Aayirathil Oruvan", answer_ta: "ஆயிரத்தில் ஒருவன்",
    hints_en: ["A secret journey to find a lost king.", "Ancient traps in a hidden desert.", "The last shadow of the Chola empire.", "A shadow that speaks from the walls."],
    hints_ta: ["காணாமல் போன அரசனைத் தேடும் பயணம்.", "மறைக்கப்பட்ட பாலைவனத்தில் பழங்கால பொறிகள்.", "சோழப் பேரரசின் கடைசி நிழல்.", "சுவர்களில் இருந்து பேசும் நிழல்."]
  },
  { 
    id: 4, difficulty: 'Hard', answer: "Super Deluxe", answer_ta: "சூப்பர் டீலக்ஸ்",
    hints_en: ["A blue light and an alien visitor.", "A TV falling on a man's head.", "Four stories connected by a single day.", "A suitcase containing a unexpected body."],
    hints_ta: ["நீல ஒளி மற்றும் வேற்றுக்கிரக வாசி.", "ஒரு மனிதனின் தலையில் விழும் டிவி.", "ஒரு நாளில் நடக்கும் நான்கு கதைகள்.", "எதிர்பாராத உடலைச் சுமந்த ஒரு சூட்கேஸ்."]
  },
  { 
    id: 5, difficulty: 'Medium', answer: "Soodhu Kavvum", answer_ta: "சூது கவ்வும்",
    hints_en: ["Five rules for a perfect kidnapping.", "An imaginary girlfriend who loves a failure.", "A fake kidnapping that turns real.", "The statue of a man with a weird smile."],
    hints_ta: ["சரியான கடத்தலுக்கான ஐந்து விதிகள்.", "தோல்வியடைந்தவனை காதலிக்கும் கற்பனை காதலி.", "உண்மையானதாக மாறும் போலி கடத்தல்.", "விசித்திரமான சிரிப்புடன் ஒரு சிலை."]
  },
  { 
    id: 6, difficulty: 'Hard', answer: "Iruvar", answer_ta: "இருவர்",
    hints_en: ["Two giants of cinema and politics.", "A friendship tested by the power of the throne.", "Poetic dialogues and black & white frames.", "The rise of a poet and a charismatic leader."],
    hints_ta: ["சினிமா மற்றும் அரசியலின் இரண்டு ஜாம்பவான்கள்.", "அதிகாரத்தால் சோதிக்கப்படும் நட்பு.", "கவித்துவமான வசனங்கள் மற்றும் கருப்பு வெள்ளை காட்சிகள்.", "ஒரு கவிஞன் மற்றும் ஒரு தலைவனின் வளர்ச்சி."]
  },
  { 
    id: 7, difficulty: 'Hard', answer: "Moodar Koodam", answer_ta: "மூடர் கூடம்",
    hints_en: ["Four strangers rob a rich man's house.", "A black comedy filled with absurd events.", "A dog, a gun, and a bunch of mistakes.", "Non-linear storytelling about human greed."],
    hints_ta: ["நான்கு அந்நியர்கள் ஒரு பணக்காரர் வீட்டில் திருடுவது.", "விசித்திரமான நிகழ்வுகள் நிறைந்த பிளாக் காமெடி.", "ஒரு நாய், ஒரு துப்பாக்கி, மற்றும் சில தவறுகள்.", "மனித பேராசையைப் பற்றிய வித்தியாசமான கதை."]
  },
  { 
    id: 8, difficulty: 'Medium', answer: "Jigarthanda", answer_ta: "ஜிகர்தண்டா",
    hints_en: ["A filmmaker stalks a real-life gangster.", "The transformation from 'Assault' to 'Acting'.", "A fake movie production in Madurai.", "The cold drink that symbolizes the title."],
    hints_ta: ["இயக்குநர் ஒரு நிஜ ரவுடியைப் பின்தொடர்வது.", "'அசால்ட்' முதல் 'நடிப்பு' வரையிலான மாற்றம்.", "மதுரையில் ஒரு போலித் திரைப்படத் தயாரிப்பு.", "தலைப்பைக் குறிக்கும் ஒரு குளிர் பானம்."]
  },
  { 
    id: 9, difficulty: 'Hard', answer: "Oththa Seruppu Size 7", answer_ta: "ஒத்த செருப்பு சைஸ் 7",
    hints_en: ["Only one actor seen on screen.", "An investigation inside a police station.", "A father talking to his invisible son.", "Multiple voices but just one face."],
    hints_ta: ["திரையில் தெரியும் ஒரே ஒரு நடிகர்.", "போலீஸ் நிலையத்திற்குள் நடக்கும் விசாரணை.", "கண்ணுக்குத் தெரியாத மகனிடம் பேசும் தந்தை.", "பல குரல்கள் ஆனால் ஒரே ஒரு முகம்."]
  },
  { 
    id: 10, difficulty: 'Medium', answer: "Pariyerum Perumal", answer_ta: "பரியேறும் பெருமாள்",
    hints_en: ["A law student and his loyal dog.", "The cruelty of a railway track.", "A blue-colored bottle in a classroom.", "Fighting the invisible lines of caste."],
    hints_ta: ["ஒரு சட்ட மாணவனும் அவனது விசுவாசமான நாயும்.", "ரயில் தண்டவாளத்தின் கொடுமை.", "வகுப்பறையில் ஒரு நீல நிற பாட்டில்.", "சாதியின் கண்ணுக்குத் தெரியாத கோடுகளுடன் போர்."]
  },
  { 
    id: 11, difficulty: 'Hard', answer: "Mouna Guru", answer_ta: "மௌன குரு",
    hints_en: ["A silent college student caught in a trap.", "Corrupt cops and a psychiatric hospital.", "One small mistake leads to a big chase.", "The power of silence in a violent world."],
    hints_ta: ["சதியில் சிக்கிய ஒரு அமைதியான மாணவன்.", "ஊழல் போலீஸ்காரர்கள் மற்றும் மனநல மருத்துவமனை.", "ஒரு சிறிய தவறு ஒரு பெரிய துரத்தலுக்கு வழிவகுக்கிறது.", "வன்முறை உலகில் அமைதியின் சக்தி."]
  },
  { 
    id: 12, difficulty: 'Hard', answer: "Iravin Nizhal", answer_ta: "இரவின் நிழல்",
    hints_en: ["The world's first non-linear single-shot film.", "A man looking back at his sins.", "A massive set built for a 100-minute shot.", "Childhood, youth, and old age in one go."],
    hints_ta: ["உலகின் முதல் நான்-லீனியர் சிங்கிள்-ஷாட் படம்.", "தன் பாவங்களைத் திரும்பிப் பார்க்கும் ஒரு மனிதன்.", "100 நிமிட ஷாட்டிற்காக உருவாக்கப்பட்ட பிரம்மாண்ட செட்.", "குழந்தை பருவம் முதல் முதுமை வரை ஒரே மூச்சில்."]
  },
  { 
    id: 13, difficulty: 'Medium', answer: "Mandela", answer_ta: "மண்டேலா",
    hints_en: ["The most powerful vote in the village.", "A local barber becomes a kingmaker.", "Two brothers fighting for a toilet.", "A lost identity found in a ballot paper."],
    hints_ta: ["கிராமத்தின் மிக சக்திவாய்ந்த ஒரு வாக்கு.", "கிங்மேக்கராக மாறும் ஒரு சவரத்தொழிலாளி.", "ஒரு கழிப்பறைக்காகப் போராடும் இரு சகோதரர்கள்.", "வாக்காளர் சீட்டில் கண்டெடுக்கப்பட்ட அடையாளம்."]
  },
  { 
    id: 14, difficulty: 'Hard', answer: "Viduthalai", answer_ta: "விடுதலை",
    hints_en: ["A teacher hidden deep in the hills.", "The moral conflict of a rookie constable.", "A massive train bridge explosion.", "The cost of truth in a forest camp."],
    hints_ta: ["மலைக்குள் மறைந்திருக்கும் ஒரு வாத்தியார்.", "ஒரு இளம் போலீஸ்காரரின் மனப் போராட்டம்.", "பெரிய ரயில் பால வெடிப்பு.", "காட்டு முகாமில் உண்மையின் விலை."]
  },
  { 
    id: 15, difficulty: 'Hard', answer: "Aandavan Kattalai", answer_ta: "ஆண்டவன் கட்டளை",
    hints_en: ["A fake passport and a fake wife.", "The struggle of a tenant in the city.", "A small lie that becomes a mountain.", "The irony of the title vs the reality."],
    hints_ta: ["ஒரு போலி பாஸ்போர்ட் மற்றும் போலி மனைவி.", "நகரத்திற்குள் வாடகைக்கு இருப்பவரின் போராட்டம்.", "மலையாக மாறும் ஒரு சிறிய பொய்.", "தலைப்பிற்கும் நிஜத்திற்கும் உள்ள முரண்."]
  },
  { 
    id: 16, difficulty: 'Medium', answer: "Kuttrame Thandanai", answer_ta: "குற்றமே தண்டனை",
    hints_en: ["A man with tunnel vision sees a crime.", "The ethics of silence for money.", "A dark flat and a ticking clock.", "Eye surgery vs Human conscience."],
    hints_ta: ["குறுகிய பார்வை கொண்டவன் ஒரு குற்றத்தைப் பார்ப்பது.", "பணத்திற்காக அமைதியாக இருப்பதன் அறம்.", "ஒரு இருட்டு வீடு மற்றும் ஓடும் கடிகாரம்.", "கண் அறுவை சிகிச்சை vs மனித மனசாட்சி."]
  },
  { 
    id: 17, difficulty: 'Hard', answer: "Sarpatta Parambarai", answer_ta: "சார்பட்டா பரம்பரை",
    hints_en: ["Boxing clans in 1970s North Madras.", "A mother who hates her son's gloves.", "The 'Dancing Rose' in the ring.", "Reclaiming honor during the Emergency."],
    hints_ta: ["1970களின் வட சென்னையில் குத்துச்சண்டை பரம்பரைகள்.", "மகனின் கையுறைகளை வெறுக்கும் தாய்.", "ரிங்கிற்குள் 'டான்சிங் ரோஸ்'.", "எமர்ஜென்சி காலத்தில் மரியாதையை மீட்டெடுத்தல்."]
  },
  { 
    id: 18, difficulty: 'Medium', answer: "Uriyadi", answer_ta: "உரியடி",
    hints_en: ["Engineering students vs local politicians.", "A small dhaba and a massive fight.", "The chemistry of revenge and survival.", "Raw and realistic action without heroes."],
    hints_ta: ["இன்ஜினியரிங் மாணவர்கள் vs உள்ளூர் அரசியல்வாதிகள்.", "ஒரு சிறிய தாபா மற்றும் ஒரு பெரிய சண்டை.", "பழிவாங்குதல் மற்றும் உயிர் பிழைப்பதன் வேதியியல்.", "ஹீரோக்கள் இல்லாத யதார்த்தமான ஆக்ஷன்."]
  },
  { 
    id: 19, difficulty: 'Hard', answer: "Kattradhu Thamizh", answer_ta: "கற்றது தமிழ்",
    hints_en: ["An educated youth lost in a fast world.", "A dog named 'Zanjeer' and a lot of anger.", "Searching for childhood love in a city.", "The pain of knowing a language no one values."],
    hints_ta: ["வேகமான உலகில் தொலைந்துபோன ஒரு படித்த வாலிபன்.", "'ஜஞ்சீர்' என்ற நாய் மற்றும் மிகுந்த கோபம்.", "நகரத்திற்குள் குழந்தை பருவ காதலைத் தேடுவது.", "யாரும் மதிக்காத ஒரு மொழியை அறிந்திருப்பதன் வலி."]
  },
  { 
    id: 20, difficulty: 'Hard', answer: "Gargi", answer_ta: "கார்கி",
    hints_en: ["A daughter's fight for her father's innocence.", "A dark secret hidden in the past.", "The truth behind a school tragedy.", "A courtroom drama about trust and betrayal."],
    hints_ta: ["தன் தந்தை நிரபராதி எனப் போராடும் ஒரு மகள்.", "கடந்த காலத்தில் மறைந்திருக்கும் ஒரு கசப்பான ரகசியம்.", "பள்ளி சோகத்தின் பின்னணியில் உள்ள உண்மை.", "நம்பிக்கை மற்றும் துரோகம் பற்றிய ஒரு கதை."]
  },
  { 
    id: 21, difficulty: 'Medium', answer: "Ratsasan", answer_ta: "ராட்சசன்",
    hints_en: ["A serial killer who uses magic tricks.", "A piano tune that signals death.", "A school kit and a missing head.", "A failed director solving a puzzle."],
    hints_ta: ["மேஜிக் வித்தைகளைச் செய்யும் ஒரு கொலைகாரன்.", "மரணத்தின் சிக்னலாக வரும் பியானோ இசை.", "ஒரு பள்ளிப் பை மற்றும் காணாமல் போன தலை.", "புதிரை விடுவிக்கும் ஒரு தோல்வியுற்ற இயக்குநர்."]
  },
  { 
    id: 22, difficulty: 'Hard', answer: "Merku Thodarchi Malai", answer_ta: "மேற்குத் தொடர்ச்சி மலை",
    hints_en: ["The life of workers in the cardamom hills.", "A man who wants to buy a small land.", "Nature as a witness to human struggle.", "The border between two states and two lives."],
    hints_ta: ["ஏலக்காய் மலைகளில் வேலை செய்பவர்களின் வாழ்க்கை.", "ஒரு சிறிய நிலத்தை வாங்கத் துடிக்கும் ஒரு மனிதன்.", "மனிதப் போராட்டத்திற்கு சாட்சியாக இருக்கும் இயற்கை.", "இரண்டு மாநிலங்கள் மற்றும் இரண்டு வாழ்க்கையின் எல்லை."]
  },
  { 
    id: 23, difficulty: 'Medium', answer: "Hey Ram", answer_ta: "ஹே ராம்",
    hints_en: ["Partition, revenge, and realization.", "The search for God in a world of hate.", "A white footwear in the riots.", "Gandhi's shadow across a man's life."],
    hints_ta: ["பிரிவினை, பழிவாங்குதல் மற்றும் உணர்தல்.", "வெறுப்பு நிறைந்த உலகில் கடவுளைத் தேடுதல்.", "கலவரத்தின் போது ஒரு வெள்ளை காலணி.", "ஒரு மனிதனின் வாழ்க்கையில் காந்தியின் நிழல்."]
  },
  { 
    id: 24, difficulty: 'Medium', answer: "Vada Chennai", answer_ta: "வட சென்னை",
    hints_en: ["Carrom board in the central jail.", "Three decades of harbor war.", "A sewing machine business cover.", "North city's hidden power play."],
    hints_ta: ["சிறையில் ஆடும் கேரம் விளையாட்டு.", "மூன்று காலத்துத் துறைமுகப் போர்.", "தையல் இயந்திரம் ஒரு மறைப்பு.", "வட நகரத்தின் அதிகாரப் போட்டி."]
  },
  { 
    id: 25, difficulty: 'Hard', answer: "Aruvi", answer_ta: "அருவி",
    hints_en: ["A TV show that exposes hypocrisy.", "A girl who laughs when she is sad.", "A rolling camera captures a rebellion.", "A story about a gentle waterfall in a desert."],
    hints_ta: ["போலித்தனத்தை வெளிப்படுத்தும் ஒரு டிவி நிகழ்ச்சி.", "சோகமாக இருக்கும்போது சிரிக்கும் ஒரு பெண்.", "கலகத்தை படம் பிடிக்கும் சுழலும் கேமரா.", "பாலைவனத்தில் ஒரு மென்மையான அருவியின் கதை."]
  }
];

export const INITIAL_TIME = 30;
