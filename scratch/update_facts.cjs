const fs = require('fs');
const factsMap = {
  "Eiffel Tower": "Built for the 1889 World's Fair, it was meant to be dismantled after 20 years. It was saved by its use as a giant radio antenna.",
  "Machu Picchu": "An Incan citadel set high in the Andes, built in the 15th century and later abandoned. It is known for its sophisticated dry-stone walls.",
  "Taj Mahal": "Commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal.",
  "Sydney Opera House": "Designed by Jørn Utzon, it was opened in 1973. Its roof is made of 1,056,006 tiles imported from Sweden.",
  "Colosseum": "The largest ancient amphitheatre ever built, it could hold between 50,000 and 80,000 spectators for gladiatorial contests.",
  "Mount Fuji": "An active stratovolcano that last erupted in 1707. It is one of Japan's 'Three Holy Mountains'.",
  "Grand Canyon": "Carved by the Colorado River, the canyon is 277 miles long and reveals nearly two billion years of Earth's geological history.",
  "Christ the Redeemer": "The statue is 30 meters (98 ft) high, excluding its 8-meter (26 ft) pedestal. It was built between 1922 and 1931.",
  "Great Wall of China": "The total length of all sections of the Great Wall ever built adds up to about 13,171 miles. Much of it was built during the Ming dynasty.",
  "Golden Gate Bridge": "When it opened in 1937, it was both the longest and the tallest suspension bridge in the world.",
  "Statue of Liberty": "A gift of friendship from the people of France to the United States and is recognized as a universal symbol of freedom and democracy.",
  "Stonehenge": "One of the most famous prehistoric monuments in the world, consisting of a ring of standing stones, each around 13 feet high.",
  "Petra": "Famous for its rock-cut architecture and water conduit system. It is also known as the 'Rose City' for the color of the stone.",
  "Big Ben": "The name Big Ben actually refers to the 13-ton Great Bell inside the clock tower, not the tower itself.",
  "Burj Khalifa": "At 828 meters, it is the tallest building in the world. It has the world's highest observation deck and fastest elevator.",
  "CN Tower": "The tallest free-standing structure in the world until 2007. It features a glass floor and an 'EdgeWalk' for thrill-seekers.",
  "Sagrada Familia": "Designed by Antoni Gaudi, this basilica has been under construction for over 140 years and is still not finished.",
  "Mount Everest": "The highest point on Earth, it was first successfully climbed by Sir Edmund Hillary and Tenzing Norgay in 1953.",
  "Niagara Falls": "Actually comprised of three falls: the Horseshoe Falls, the American Falls and the Bridal Veil Falls.",
  "Victoria Falls": "Known by locals as 'Mosi-oa-Tunya' (The Smoke That Thunders), it is the world's largest sheet of falling water.",
  "Sahara Desert": "The largest hot desert in the world, it covers 3.6 million square miles—nearly the size of the United States.",
  "Amazon Rainforest": "Known as the 'lungs of the Earth', it produces 20% of the world's oxygen and is home to 1 in 10 known species.",
  "Great Barrier Reef": "The world's largest coral reef system, visible from outer space. It is composed of over 2,900 individual reefs.",
  "Galapagos Islands": "Charles Darwin's visit here in 1835 inspired his theory of evolution by natural selection.",
  "Serengeti National Park": "Famous for the Great Migration, where 1.5 million wildebeest and 200,000 zebras travel across the plains.",
  "Banff National Park": "Canada's first national park, known for its turquoise glacial lakes including Lake Louise and Moraine Lake.",
  "Acropolis of Athens": "A world-renowned symbol of democracy and Western civilization, containing the Parthenon and Temple of Athena Nike.",
  "Angkor Wat": "Originally built as a Hindu temple for the Khmer Empire, it gradually transformed into a Buddhist temple in the 12th century.",
  "Pyramids of Giza": "The Great Pyramid is the oldest of the Seven Wonders of the Ancient World and the only one to remain largely intact.",
  "Saint Basil's Cathedral": "Legend says that Ivan the Terrible blinded the architects so they could never build anything so beautiful again.",
  "Neuschwanstein Castle": "The inspiration for the castle in Disney's Sleeping Beauty. It was built for King Ludwig II as a private retreat.",
  "The Louvre": "Originally a medieval fortress, it is now the world's most visited museum, housing over 35,000 works of art including the Mona Lisa.",
  "Alhambra": "A stunning complex of palaces and gardens that served as the last stronghold of the Moorish kings in Spain.",
  "Chichen Itza": "A major focal point in the Northern Maya Lowlands, home to the iconic El Castillo pyramid.",
  "Salar de Uyuni": "The world's largest salt flat, formed when several prehistoric lakes evaporated. It contains 50-70% of the world's lithium reserves.",
  "Bora Bora": "A volcanic island surrounded by a lagoon and a barrier reef, known for its luxury overwater bungalows.",
  "Plitvice Lakes National Park": "Known for its 16 terraced lakes, joined by waterfalls, that extend into a limestone canyon.",
  "Milford Sound": "Regarded as one of the world's top travel destinations, Rudyard Kipling called it the 'eighth wonder of the world'.",
  "Venice Canals": "The city is built on 118 small islands separated by over 170 canals, linked by more than 400 bridges.",
  "Hollywood Sign": "Originally built as a real estate advertisement ('HOLLYWOODLAND') in 1923, it was only supposed to last 18 months.",
  "Space Needle": "Built for the 1962 World's Fair, its design is a mix of a tethered balloon and a flying saucer.",
  "Tower Bridge": "Often confused with London Bridge, it is a bascule bridge that can open to allow ships through the River Thames.",
  "Mount Kilimanjaro": "The highest mountain in Africa and the tallest free-standing mountain in the world.",
  "Uluru (Ayers Rock)": "A massive sandstone monolith in the Heart of Australia's Red Centre, sacred to the local Anangu people.",
  "Pamukkale": "Meaning 'cotton castle' in Turkish, it is famous for its terraces of travertine, a sedimentary rock deposited by mineral water.",
  "Cinque Terre": "A string of five centuries-old seaside villages on the rugged Italian Riviera coastline.",
  "Halong Bay": "Known for its emerald waters and thousands of towering limestone islands topped by rainforests.",
  "Iguazu Falls": "Actually a series of 275 individual falls. Eleanor Roosevelt reportedly sighed 'Poor Niagara' upon seeing it.",
  "Italian Coast": "The Amalfi Coast is a 50-kilometer stretch of coastline that is a UNESCO World Heritage site known for its dramatic cliffs.",
  "Matterhorn": "The most famous peak in the Alps, known for its near-symmetric pyramidal shape. It is the logo for Toblerone chocolate.",
  "Potala Palace": "The winter palace of the Dalai Lamas from 1649 to 1959, it is the highest palace in the world at 3,700 meters above sea level."
};

const locations = require('./temp_locations.cjs');

locations.forEach(loc => {
  loc.fact = factsMap[loc.name] || 'Exploring this location unveils a world of hidden history and natural wonders.';
});

const newContent = 'export const locations = ' + JSON.stringify(locations, null, 2) + ';\n';
fs.writeFileSync('../src/data/locations.js', newContent);
console.log('Update successful');
