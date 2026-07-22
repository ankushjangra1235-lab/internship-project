import Iron_Man from '../assets/Iron_Man.jpg';
import the_incridible_hulk from '../assets/The_incredible_Hulk.jpg';
import iron from '../assets/iron man 2.jpg';
import thor from '../assets/thor.jpg';
import caption from '../assets/captain america.jpg';
import The_avengers from '../assets/the avengers.jpg';
import iron_man_3 from '../assets/iron man 3.jpg';
import thor_dark_world from '../assets/thor dark world.jpg';
import captian_america_winter from '../assets/captain america winter.jpg';
import gardian_of_the_gelaxy from '../assets/gardian of the gelaxy.jpg';
import avangers_age_of_ultrons from '../assets/Avengers Age of Ultron.jpg';
import ant_man from '../assets/Ant-Man.jpg';
import captian_america_civil_war from '../assets/Captain America Civil War.jpg';
import Doctor_Strange from '../assets/Doctor Strange.jpg';
import gardian_of_the_gelaxy2 from '../assets/gardian of the gelaxy 2.jpg';
import comedyStagePoster from '../assets/comedy_stage_poster.png';
import superheroMoviePoster from '../assets/superhero_movie_poster.png';
import concertStagePoster from '../assets/concert_stage_poster.png';

export const mockEvents = [
  // ==================== MOVIES (Marvel Cinematic Universe) ====================
  {
    _id: "mcu-1",
    title: "Iron Man (2008)",
    description: "After being held captive in an Afghan cave, billionaire engineer Tony Stark creates a unique weaponized suit of armor to fight evil, initiating the historic Marvel Cinematic Universe.",
    category: "Movie",
    image: Iron_Man,
    date: "2026-07-20",
    time: "02:00 PM",
    price: 12,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["A-4", "B-1", "B-2", "C-6"]
  },
  {
    _id: "mcu-2",
    title: "The Incredible Hulk (2008)",
    description: "Bruce Banner, a scientist on the run from the U.S. Government, must find a cure for his monster persona while dealing with a new, equally monstrous adversary known as the Abomination.",
    category: "Movie",
    image: the_incridible_hulk,
    date: "2026-07-20",
    time: "05:00 PM",
    price: 10,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["D-4", "D-5"]
  },
  {
    _id: "mcu-3",
    title: "Iron Man 2 (2010)",
    description: "With the world now aware of his identity as Iron Man, Tony Stark must contend with both his declining health and a vengeful Russian madman named Ivan Vanko.",
    category: "Movie",
    image: iron,
    date: "2026-07-21",
    time: "03:30 PM",
    price: 12,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["C-3", "C-4"]
  },
  {
    _id: "mcu-4",
    title: "Thor (2011)",
    description: "The powerful but arrogant god Thor is banished to Earth by his father Odin to live among humans, where he must learn humility and defend his new home from cosmic invaders.",
    category: "Movie",
    image: thor,
    date: "2026-07-22",
    time: "01:00 PM",
    price: 11,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["A-1", "B-8"]
  },
  {
    _id: "mcu-5",
    title: "Captain America: The First Avenger (2011)",
    description: "Steve Rogers, a rejected military soldier, transforms into Captain America after taking a dose of 'Super-Soldier serum'. He must stop the Red Skull from using a cosmic relic to conquer the world.",
    category: "Movie",
    image: caption ,
    date: "2026-07-22",
    time: "04:30 PM",
    price: 11,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["E-5", "E-6"]
  },
  {
    _id: "mcu-6",
    title: "The Avengers (2012)",
    description: "Earth's mightiest heroes must come together and learn to fight as a team to stop the mischievous Loki and his alien army from enslaving humanity.",
    category: "Movie",
    image: The_avengers,
    date: "2026-07-23",
    time: "07:00 PM",
    price: 15,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["A-1", "A-2", "D-5", "D-6", "E-5", "E-6"]
  },
  {
    _id: "mcu-7",
    title: "Iron Man 3 (2013)",
    description: "When Tony Stark's world is torn apart by a formidable terrorist called the Mandarin, he starts an odyssey of rebuild and retribution.",
    category: "Movie",
    image: iron_man_3,
    date: "2026-07-24",
    time: "06:00 PM",
    price: 12,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["B-4", "C-4"]
  },
  {
    _id: "mcu-8",
    title: "Thor: The Dark World (2013)",
    description: "Thor teams up with his deceitful brother Loki to save the Nine Realms from the Dark Elves led by the vengeful Malekith.",
    category: "Movie",
    image: thor_dark_world,
    date: "2026-07-24",
    time: "09:00 PM",
    price: 11,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["E-3", "F-4"]
  },
  {
    _id: "mcu-9",
    title: "Captain America: The Winter Soldier (2014)",
    description: "Steve Rogers struggles to embrace his role in the modern world and battles a new threat from old history: the mysterious assassin known as the Winter Soldier.",
    category: "Movie",
    image: captian_america_winter,
    date: "2026-07-25",
    time: "01:30 PM",
    price: 13,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["C-1", "C-2", "D-7"]
  },
  {
    _id: "mcu-10",
    title: "Guardians of the Galaxy (2014)",
    description: "A group of intergalactic outlaws must band together to stop a fanatical warrior named Ronan from destroying the galaxy using a powerful orb.",
    category: "Movie",
    image: gardian_of_the_gelaxy,
    date: "2026-07-25",
    time: "08:00 PM",
    price: 14,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["C-5", "C-6", "E-5"]
  },
  {
    _id: "mcu-11",
    title: "Avengers: Age of Ultron (2015)",
    description: "When Tony Stark jumpstarts a dormant peacekeeping program, things go horribly wrong and the Avengers must reassemble to stop the artificial intelligence Ultron.",
    category: "Movie",
    image: avangers_age_of_ultrons,
    date: "2026-07-26",
    time: "04:00 PM",
    price: 15,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["B-5", "B-6", "H-1"]
  },
  {
    _id: "mcu-12",
    title: "Ant-Man (2015)",
    description: "Armed with a super-suit with the astonishing ability to shrink in scale but increase in strength, con-man Scott Lang must embrace his inner hero.",
    category: "Movie",
    image: ant_man,
    date: "2026-07-27",
    time: "02:30 PM",
    price: 10,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["A-3", "A-4"]
  },
  {
    _id: "mcu-13",
    title: "Captain America: Civil War (2016)",
    description: "Political involvement in the Avengers' affairs causes a deep rift between former allies Captain America and Iron Man, dividing the team into two warring factions.",
    category: "Movie",
    image: captian_america_civil_war,
    date: "2026-07-28",
    time: "07:30 PM",
    price: 15,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["A-4", "A-5", "B-4", "B-5", "G-9", "G-10"]
  },
  {
    _id: "mcu-14",
    title: "Doctor Strange (2016)",
    description: "After a terrible car accident ruins his hands, renowned neurosurgeon Stephen Strange embarks on a journey of healing only to discover the secrets of the mystic arts.",
    category: "Movie",
    image: Doctor_Strange,
    date: "2026-07-29",
    time: "06:00 PM",
    price: 13,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["C-4", "C-5", "D-4"]
  },
  {
    _id: "mcu-15",
    title: "Guardians of the Galaxy Vol. 2 (2017)",
    description: "The Guardians must fight to keep their newfound family together as they unravel the mystery of Peter Quill's true cosmic parentage.",
    category: "Movie",
    image: superheroMoviePoster,
    date: "2026-07-30",
    time: "03:00 PM",
    price: 14,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["E-5", "E-6", "F-5", "F-6"]
  },
  {
    _id: "mcu-16",
    title: "Spider-Man: Homecoming (2017)",
    description: "Peter Parker balances his life as an ordinary high school student in Queens with his superhero alter-ego Spider-Man, under the watchful eye of mentor Tony Stark.",
    category: "Movie",
    image: superheroMoviePoster,
    date: "2026-07-31",
    time: "05:30 PM",
    price: 13,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["B-1", "B-2", "B-3"]
  },
  {
    _id: "mcu-17",
    title: "Thor: Ragnarok (2017)",
    description: "Imprisoned on the other side of the universe, Thor must win a gladiatorial duel against his former ally, the Hulk, to return to Asgard and stop the goddess of death Hela.",
    category: "Movie",
    image: superheroMoviePoster,
    date: "2026-08-01",
    time: "08:00 PM",
    price: 14,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["C-3", "C-4", "D-4"]
  },
  {
    _id: "mcu-18",
    title: "Black Panther (2018)",
    description: "T'Challa, heir to the hidden, technologically advanced kingdom of Wakanda, must step forward to lead his people into a new era and confront a challenger from his country's past.",
    category: "Movie",
    image: superheroMoviePoster,
    date: "2026-08-02",
    time: "07:00 PM",
    price: 15,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["D-4", "D-5", "E-4", "E-5", "H-9"]
  },
  {
    _id: "mcu-19",
    title: "Avengers: Infinity War (2018)",
    description: "The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation ruins the universe.",
    category: "Movie",
    image: superheroMoviePoster,
    date: "2026-08-03",
    time: "08:30 PM",
    price: 16,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["A-5", "B-5", "C-5", "D-5", "E-5", "F-5"]
  },
  {
    _id: "mcu-20",
    title: "Captain Marvel (2019)",
    description: "Carol Danvers becomes one of the universe's most powerful heroes when Earth is caught in the middle of a galactic war between two alien races.",
    category: "Movie",
    image: superheroMoviePoster,
    date: "2026-08-04",
    time: "04:30 PM",
    price: 12,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["A-1", "B-2"]
  },
  {
    _id: "mcu-21",
    title: "Avengers: Endgame (2019)",
    description: "After the devastating events of Infinity War, the remaining Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
    category: "Movie",
    image: superheroMoviePoster,
    date: "2026-08-05",
    time: "07:30 PM",
    price: 18,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["D-5", "D-6", "E-5", "E-6", "F-5", "F-6", "H-1", "H-10"]
  },
  {
    _id: "mcu-22",
    title: "Spider-Man: No Way Home (2021)",
    description: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
    category: "Movie",
    image: superheroMoviePoster,
    date: "2026-08-06",
    time: "08:00 PM",
    price: 16,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["C-4", "C-5", "D-4", "D-5", "E-4", "E-5"]
  },
  {
    _id: "mcu-23",
    title: "Doctor Strange: Multiverse of Madness (2022)",
    description: "Doctor Strange teams up with a mysterious teenage girl from his dreams who can travel across multiverses, to battle multiple threats, including alternate versions of himself.",
    category: "Movie",
    image: superheroMoviePoster,
    date: "2026-08-07",
    time: "09:00 PM",
    price: 14,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["A-4", "A-5", "B-5"]
  },
  {
    _id: "mcu-24",
    title: "Deadpool & Wolverine (2024)",
    description: "The ultimate superhero pairing. Deadpool's peaceful life is disrupted when the Time Variance Authority recruits him for a critical mission that unites him with a cynical Wolverine.",
    category: "Movie",
    image: superheroMoviePoster,
    date: "2026-08-08",
    time: "09:30 PM",
    price: 18,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["C-4", "C-5", "D-4", "D-5", "E-4", "E-5", "F-4", "F-5"]
  },

  // ==================== CONCERTS ====================
  {
    _id: "concert-1",
    title: "Coldplay: Music of the Spheres",
    description: "The spectacular stadium tour featuring glowing LED wristbands, laser shows, and live orchestral performances of hit tracks Yellow, Fix You, and Viva La Vida.",
    category: "Concert",
    image: concertStagePoster,
    date: "2026-08-10",
    time: "08:00 PM",
    price: 85,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["A-1", "A-2", "B-5", "C-4", "H-5", "H-6"]
  },
  {
    _id: "concert-2",
    title: "Taylor Swift: The Eras Tour",
    description: "A three-hour symphonic journey through the musical eras of Taylor Swift's career, featuring giant screens, custom set designs, and a legendary performance.",
    category: "Concert",
    image: concertStagePoster,
    date: "2026-08-15",
    time: "07:00 PM",
    price: 120,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["D-4", "D-5", "D-6", "E-4", "E-5", "E-6"]
  },
  {
    _id: "concert-3",
    title: "The Weeknd: After Hours Tour",
    description: "An immersive, theatrical stadium concert experience featuring synth-pop beats, giant moon stage installations, and dark red dystopian neon graphics.",
    category: "Concert",
    image: concertStagePoster,
    date: "2026-08-12",
    time: "09:00 PM",
    price: 95,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["C-3", "C-4", "G-1", "G-2"]
  },
  {
    _id: "concert-4",
    title: "Billie Eilish: Hit Me Hard Tour",
    description: "An energetic arena tour highlighting Billie Eilish's soft vocals, heavy bass drops, and interactive floating stages inside a dark, dreamy theme.",
    category: "Concert",
    image: concertStagePoster,
    date: "2026-08-18",
    time: "08:30 PM",
    price: 80,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["A-4", "A-5", "B-1", "B-10"]
  },
  {
    _id: "concert-5",
    title: "Hans Zimmer: Symphonic Live",
    description: "A monumental symphonic show featuring the legendary composer Hans Zimmer performing live themes from Inception, Interstellar, and The Dark Knight.",
    category: "Concert",
    image: concertStagePoster,
    date: "2026-08-22",
    time: "07:30 PM",
    price: 65,
    rows: 8,
    seatsPerRow: 10,
    bookedSeats: ["E-5", "E-6", "F-4", "F-5"]
  },

  // ==================== COMEDY SPECIAS ====================
  {
    _id: "comedy-1",
    title: "Kevin Hart: Acting My Age Tour",
    description: "Comedy superstar Kevin Hart returns to the stage with hilarious, honest stories about family life, aging, and navigating modern social media.",
    category: "Comedy",
    image: comedyStagePoster,
    date: "2026-08-05",
    time: "08:00 PM",
    price: 45,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["C-3", "C-4", "D-4", "D-5"]
  },
  {
    _id: "comedy-2",
    title: "Taylor Tomlinson: Have It All Special",
    description: "A sharp-witted standup comedy special discussing mental health, relationships in your late 20s, and the struggle to achieve 'work-life balance'.",
    category: "Comedy",
    image: comedyStagePoster,
    date: "2026-08-09",
    time: "07:30 PM",
    price: 35,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["A-4", "B-5", "F-6"]
  },
  {
    _id: "comedy-3",
    title: "John Mulaney: In Concert Live",
    description: "The Emmy-award winning comedian brings brand new observational stories, self-deprecating humor, and storytelling about life after rehab.",
    category: "Comedy",
    image: comedyStagePoster,
    date: "2026-08-14",
    time: "08:00 PM",
    price: 40,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["C-4", "C-5"]
  },
  {
    _id: "comedy-4",
    title: "Hasan Minhaj: Off With His Head",
    description: "A political satire and personal storytelling standup special examining global politics, immigrant parenting, and coping with internet fame.",
    category: "Comedy",
    image: comedyStagePoster,
    date: "2026-08-19",
    time: "09:00 PM",
    price: 38,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["D-1", "D-2", "D-3"]
  },
  {
    _id: "comedy-5",
    title: "Sebastian Maniscalco: Live Show",
    description: "The energetic, highly physical standup comic dissects modern society, bad public manners, and funny old-school Italian family behaviors.",
    category: "Comedy",
    image: comedyStagePoster,
    date: "2026-08-26",
    time: "08:30 PM",
    price: 45,
    rows: 6,
    seatsPerRow: 8,
    bookedSeats: ["B-3", "B-4", "C-3", "C-4"]
  }
];
