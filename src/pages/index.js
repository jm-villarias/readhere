import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/manga/HeroBanner';
import Row from '../components/manga/Row';
import { getRandomManga } from '../utils/randomManga';
import { getFallbackCover } from '../services/mangadex';
import { getCuratedMangaMapByTitles, searchManga } from '../services/mangadex';

const CURATED_TITLES = [
  'Solo leveling',
  'blade of evolution',
  'Versatile Mage',
  'i am the sorceror king',
  'the gamer',
  'the beginning after the end',
  'a returner magic should be special',
  'the great mage returns after 4000 years',
  'Another emperor reborn',
  'soul land LV - the ultimate combat',
  'the legend of the dragon king',
  'tales of the demon and gods',
  'apotheosis',
  'the remarried empress',
  'true beauty',
  'sweet home',
  'the makeup remover',
  'to love your enemy',
  'the hunter',
  'magic emperor',
  'tomb raider king',
  'urban fairy king',
  'Rebirt of the urban immortal',
  'return of the immortal emperor',
  "the player that can't level up",
  'Eleceed',
];

const EXTRA_CURATED_TITLES = [
  'Reborn 80,000 years',
  'Greatest outcast',
  'Strongest Anti M.E.T.A',
  'Study Group',
  "the twin sibling's new life",
  'Queen with a scalpel',
  'my husband hides his beauty',
  'Daughter of the emperor',
  "Omniscient Reader's Viewpoint",
  "trash of the Count's family",
  'Ranker who lives a second time',
  'unOrdinary',
  'White Blood',
  'the immortal emperor luo wuji has returned',
  'Rebirth of abandoned young master',
  'the strongest God king',
  'Rebirth (69 michin)',
  'the super doctor from 2089',
  'immortal swordsman in the reverse world',
  "I'm the Great Immortal",
  'Magician from the future',
  'Wan Gu Shen Wang',
  'Shenwu Tianzun',
  'I have a dragon in my body',
  "Doctor's Rebirth",
  'One Sword Reigns Supreme',
  'Rebirth: City Deity',
  'Almighty Master',
  'Release that witch',
  'Suddenly became a princess one day',
  'My Wife is a demon Queen',
  'The last Human',
  "Starting from today i'll Work as a city Lord",
  'Supernaturals the lord of time',
  'School flower master',
  'Medical martial arts',
  'God Bless You',
  'Narakarana',
  'Back to Rule again',
  'Apocalyptic Super System',
  'King of Apocalypse',
  'Leveling up, Only by Eating',
  'Mercenary Enrollment',
  'Charlotte has five Disciples',
  'The Max Level Hero has Returned',
  'Wizard of Arsenia',
  'Max Level Returner',
  "I'm Just An Immortal",
  'Dark Star Emperor',
  'Your Smile is a trap',
  'Volcanic Age',
  'Reverse Villain',
  'God Of Blackfield',
  'The Descent of the Demonic Master',
  'From the Grave and back',
  'Again my Life',
  'The Rebirth of an 8th Circle Wizard',
  'The Second Coming of Gluttony',
  'The Tutorial Tower of the Advanced Player',
  "The Scholar's Reincarnation",
  'My Dad is Too Strong',
  'Overgeared (Remake)',
  'Gangnam Dokkaebi',
  'Kill the hero',
  'Second life of a Gangster',
  'The Child of light',
  'My Disciples are super God',
  'Return to player',
  'Mookhyang - Dark lady',
  'Poison Dragon: The Legend of an Asura',
  'The Greatest Deity',
  'My Girlfriend is a Zombie',
  'Daddy from hell',
  'Return of the Reborn God Emperor',
  'Rebirth of the Urban Mad Immortal',
  "A Star Reborn: The Queen's Return",
  'Nano Machine',
  'Legend of the Northern Blade',
  'Holy Chef, Crazy Empress',
  'Perfect Secret Love: The Bad New Wife is a Little Sweet',
  'Goddess Creation System',
  'Beast World Crazy Concubine',
  'Devouring Realm',
  'National School Prince is a Girl',
  'God Of War, Crazy Princess',
  'Trial Marriage Husband: Need to Work Hard',
  'Medical Return',
  'Pupillary Master',
  'Do not mess with the stupid Concubine',
  'The Lady Wants to Rest',
  'Miss Miracle',
  'The Monster Duchess and Contract Princess',
  'It Starts With A Kingpin Account',
  'The Great Devil Emperor Development System',
  'Worn And Torn Newbie',
  'The Ghostly Doctor',
  'I Am Carrying Gold From The Post-Apocalyptic World',
  'I Have A Mansion in the Apocalyptic World',
  'Memorize',
  'Rather Than Being An Award Winning Actress, Its Better to Study At Qing Hua',
  'Princess and her Ancient Vine',
  'Auto Hunting',
  'Otherworldly Evil Monarch',
  'My Superstar Uncle',
  'Judge Lee Han Young',
  'My Girlfriend is a Real Man',
  'Contract Mommy',
  'Cool Genius kids-President pampered is too Heroic',
  'SSS-Class Suicide Hunter',
  'Return Survival',
  'Dungeon Reset',
  'I Picked Up An Attribute',
  'Doomed To Be A King',
  'Great Doctor Ling Ran',
  'Taming Master',
  'Life Of A War Emperor After Retirement',
  'Return Of The Frozen Player',
  'Ultimate Soldier',
  'I Have Million Skill Points',
  'Nymph Project',
  'Survive On A Deserted Island With Beautiful Girls',
  'Take Your Mommy Home',
  'Bug Player',
  "The Lord's Coins Aren't Decreasing?!",
  'Dungeons & Artifacts',
  'Solo Spell Caster',
  'Meng Shi Zai Shang',
  'Kill The Villainess',
  '990K Ex-Life Hunter',
  "Asmodian's Contract",
  'Limit Breaker',
  'The Villain Discovered My Identity',
  'I Might Be A Fake Cultivator',
  'Untouchable Lady',
  'The Princess in the Dumpster',
  'Crazy Professor In School Campus',
  "The Way To Protect The Female Lead's Older Brother",
  "I'll Be The Matriarch In This Life",
  'Beware of the Villainess!',
  "Library Of Heaven's Path",
  'I Return From The Heaven And Worlds',
  'Yuanlong',
  "Poisonous Doctor: First Wife's Daughter",
  'Irregular Empress',
  'The Villainess Lives Twice',
  'Promised Orchid',
  'The Undefeatable Swordsman',
  "Princess Agent's Cultivation Guide",
  'Updater',
  'Fighting Spirit Mainland',
  'Infinite Apostles And Twelve War Girls',
  'Rebirth of the Immortal Venerable',
  'Global Martial Arts',
  'The Legendary Mechanic',
  'Chaos Alchemist',
  'The Villainous Doctor',
  'Memoir Of The King Of War',
  'The Last Hero',
  'Sijin',
  'Yuan Zun',
  'Chitra',
  'Shadow Queen',
  'Trample On The Immortals River',
  'College Student Empress',
  'My End of the World Legion of Women',
  'My Badass Ceo Daddy',
  'The First Son-In-Law Vanguard Of All Time',
  'I Became A System',
  'The Constellation That Returned From Hell',
  'Supreme Red Packet Emperor',
  'Feng Ni Tian Xia',
  'Genius Doctor: Black Belly Miss',
  'Highschool Lunch Dad',
  'The Cute Wife of the Cold Chairman',
  'Princess Is A Bloodthirsty Surgeon',
  'Spirit Sword Sovereign',
  'Dragon Throne',
  "World's Beginning Golden Crow",
  "When You're Targeted by the Bully",
  "Wizard's Martial World",
  'Bisheng Supreme',
  'Shen Yi Di Nu',
  'My Chubby Princess',
  "I Became the Villain's Mother",
  'I Stack Experience Through Writing Books',
  'Fight Like A Girl',
  'Death Is The Only Ending For The Villainess',
  'The Evil Cinderella Needs a Villain',
  "I Don't Want To Be Empress!",
  'The Villainess Reverses The Hourglass',
  'Cultivating The Supreme Dantian',
  'Return Of The Bachelor',
  'Divine Soul Emperor',
  'Cheating Men Must Die',
  'Movies Are Real',
  'Bowblade Spirit',
  'Dao Yin',
  'Queen of Poison: The Legend of a Super Agent, Doctor and Princess',
  'Pregnant Wife, One Plus One',
  'God of Martial Arts',
  'City Immortal Emperor : Dragon King Temple',
  'Immortal Nanny Dad',
  'A Villain Is A Good Match For A Tyrant',
  'Return of the Mount Hua Sect',
  'Angelic Lady',
  'Beware Of The Brothers!',
  'Peerless Battle Spirit',
  'One Step Toward Freedom',
  'Murim Login',
  'Youngest Princess',
  'I Became The Ugly Lady',
  'Ygret',
  'Return of The 8th Class Magician',
  "Priscilla's Marriage Request",
  'Big Life',
  'Once Again Idol',
  'The Book of Lagier',
  'All Hail The Sect Leader',
  'I Choose The Emperor Ending',
  'Rise From The Rubble',
  'Jungle Juice',
  "I've Become the Villainous Empress of a Novel",
  'Back To The City: The Strongest Investment King',
  'Princess Tomboy & Prince Grumpy',
  "The Evil Witch's Survival Plan",
  'Leveling Up With the Gods',
  'Not Just Anybody Can Become a Villainess',
  'It All Starts with Playing Game Seriously',
  'The Tutorial is Too Hard',
  'Real Man',
  'The Princess Imprints A Traitor',
  'The Queen Against Destiny',
  "Welcome, It's The First Time With This Kind Of Villainess",
  'What A Wicked Beauty',
  "Ranker's Return (Remake)",
  'I Am A Supreme Son In Law',
  'A Capable Maid',
  'The King Of Bug',
  'The Princess Pretends to Be Crazy',
  'The Princess Is Evil',
  "If You Touch My Little Brother, You're All Dead",
  'My Apprentices Are All Female Devils',
  'I Became The Male Leads Ex-Girlfriend',
  'The Duchess with an Empty Soul',
  'The Golden Haired Wizard',
  'The Fake Beauty',
  'Cavier Falcon Princess',
  'The Dark Magician Transmigrates After 66666 Years',
  'The Lady And The Beast',
  'Cheating Men Must Die: The Evil Consort Is Busy',
  'Gosam Mussang',
  'The Way That Knight Lives As A Lady',
  'Dominate the Three Realms',
  'Return of the Legendary Spear Knight',
  'The Strongest Manager In History',
  "Forced To Become the Villain's Son-in-law",
  'Heavenly Martial God',
  'The Strongest Golden Kidney System',
  "The Heavenly Demon Can't Live a Normal Life",
  'Everlasting God of Sword',
  'Return of the Legend',
  'Genius Baby',
  'Prime Minister Is My Concubine',
  'Dragon Son-In-Law God Of War',
  'God Of War Against The Sky',
  "Be A Eunuch's Wife To Control The World",
  'The Return Of The Crazy Demon',
  'Player from Today Onwards',
  'Reincarnator',
  'First Miss Reborn',
  'I Reincarnated As The Crazed Heir',
  'The Chronicles of Apocalypse',
  'Reincarnation of the Suicidal Battle God',
  'Blackmailed by Bossy CEO',
  'The Ultimate of All Ages',
  'Path Of The Sword',
  'Slaughter Queen Reborn',
  'Princess Strategy',
  'Rock The Imperial Court',
  'Eternal First God',
  'Please Spare Me! Apprentice!',
  'A Symbiotic Relationship Between A Rabbit And A Black Panther',
  'The Goddess of Healing',
  'The Unbridled Medical Consort',
  'IRIS - Lady with a Smartphone',
  'My Queen Untouchable',
  'The Legendary Villain Princess',
  'Solo Max-Level Newbie',
  'Villain To Kill',
  'The Heavenly Demon Destroys the Lich King\'s Murim',
  'Seoul Station Druid',
  'Seoul Station Necromancer',
  'Villain Initialization',
  'Eternal Kingdom',
  "I'm The Only One Loved By The Constellations!",
  'Regressor Instruction Manual',
  "Reincarnation of the Murim Clan's Former Ranker",
  'Vengeance of the Heavenly Demon',
  'The Villainess Needs A Tyrant',
  'Rebirth Of The Great God Cultivator',
  'Wish to Say Farewell',
  'Legend Reboot',
  'Lady Baby',
  'Martial Inverse',
  'Immortal Reverence Dad',
  'Eternal Emperor',
  'Strongest Cultivation System',
  'The Live',
  'Zhi Zun Shen Mo',
  'Into the Light Once Again',
  "The Lady's Law of Survival",
  'The Duke of the Mount Deer',
  'Empress Mother',
  'Godly Mobile Game',
  'Emperor LingTian',
  'Peerless Alchemist',
  'Spicy Wife’s Reborn World',
  'My Wife Is Actually the Empress',
  'The Villainess Behind the Mask',
  "I'm Really Not The Evil God's Lackey",
  'Monster Pet Evolution',
  'Crimson Karma',
  "Banished Disciple's Counterattack",
  'Super Evolution',
  'The Emperor is a Woman',
  'Genius Doctor Lee Moo-Jin',
  'I Have Nine Female Disciples',
  'I Tamed A Tyrant And Ran Away',
  "I Was Born As The Demon Lord's Daughter",
  'The Story of Thorny Spear',
  'I Lost The Leash Of The Yandere Male Lead',
  'How to Live as a Villain',
  'Maxed Out Leveling',
  'The Duchess of the Glass Greenhouse',
  'The First Ancestor in History',
  "A Queen's Law of Survival",
  'Revenge of a Fierce Princess',
  'Reminiscence Adonis',
  'Supreme Rebirth',
  'I Was Just An Ordinary Lady',
  'Lang Huan Library',
  "I'm a Martial Art Villainess, but I'm the Strongest!",
  'When The Villainess Loves',
  'The Villainess is a Marionette',
  'The Evil Consort Above an Evil King',
  'Demonic Spirit King',
  'Heavenly Demon Instructor',
  'Immortal, Invincible',
  'Path of the Shaman',
  'The Game That I Came From',
  'SSS-Class Gacha Hunter',
  'Your Talent is Mine',
  'Your Abilities Are Mine',
  'Hero! Watch Up!',
  'Rogue Of Doom',
  "As The Richest man, I Don't Want To Be Reborn",
  'Take The Crown, I Shall Become A King',
  'The People On Earth Are Too Ferocious',
  'I’m Only a Stepmother, But My Daughter is Just So Cute!',
  'Chronicles of Heavenly Demon',
  'Greatest Boss System',
  'God-Level Fisherman',
  'I Grow Stronger By Eating!',
  'All Rounder',
  'Post-Apocalyptic Dispatch Company',
  'Wu Ling (Martial Spirit) Sword Master',
  'Incompetent Villain',
  'The S-Classes That I Raised',
  'Became King After Being Bitten',
  'Return of the Disaster-Class Hero',
  'Way To Be The Evil Emperor',
  'White Dragon Duke: Pendragon',
  'Return Of The Shattered Constellation',
  'Talent-Swallowing Magician',
];

const FEATURED_SECTIONS = [
  {
    title: '⚔️ Murim Essentials',
    titles: [
      'Solo leveling',
      'Nano Machine',
      'Legend of the Northern Blade',
      'Murim Login',
      'Volcanic Age',
      'The Return Of The Crazy Demon',
      'Return of the Mount Hua Sect',
      'The Undefeatable Swordsman',
      'The Scholar\'s Reincarnation',
      'The Descent of the Demonic Master',
    ],
  },
  {
    title: '🪄 Returners & Magic',
    titles: [
      'Versatile Mage',
      'i am the sorceror king',
      'the great mage returns after 4000 years',
      'a returner magic should be special',
      'Omniscient Reader\'s Viewpoint',
      'Ranker who lives a second time',
      'The Max Level Hero has Returned',
      'Return Of The Frozen Player',
      'The Tutorial Tower of the Advanced Player',
      'Leveling Up With the Gods',
    ],
  },
  {
    title: '👑 Villainess Court',
    titles: [
      'the remarried empress',
      'Queen with a scalpel',
      'my husband hides his beauty',
      'the twin sibling\'s new life',
      'Daughter of the emperor',
      'Kill The Villainess',
      'The Villainess Lives Twice',
      'The Villainess Reverses The Hourglass',
      'The Way To Protect The Female Lead\'s Older Brother',
      'Father, I Don\'t Want To Get Married!',
    ],
  },
  {
    title: '🌆 Modern Power Plays',
    titles: [
      'the gamer',
      'unOrdinary',
      'Study Group',
      'Mercenary Enrollment',
      'God Of Blackfield',
      'Again my Life',
      'Doctor\'s Rebirth',
      'Medical Return',
      'The S-Classes That I Raised',
      'Get Schooled',
    ],
  },
  {
    title: '🐉 Cultivation Legends',
    titles: [
      'apotheosis',
      'magic emperor',
      'urban fairy king',
      'return of the immortal emperor',
      'I\'m the Great Immortal',
      'Wan Gu Shen Wang',
      'Shenwu Tianzun',
      'One Sword Reigns Supreme',
      'God of Martial Arts',
      'Peerless Battle Spirit',
    ],
  },
];

function buildSectionItems(sectionTitles, mangaMap) {
  const seen = new Set();

  return sectionTitles
    .map((title) => mangaMap.get(title))
    .filter((item) => {
      if (!item || seen.has(item.id)) {
        return false;
      }

      seen.add(item.id);
      return true;
    });
}

function buildItemsFromTitles(titles, mangaMap) {
  const seen = new Set();

  return titles
    .map((title) => mangaMap.get(title))
    .filter((item) => {
      if (!item || seen.has(item.id)) {
        return false;
      }

      seen.add(item.id);
      return true;
    });
}

function buildFallbackItems(titles) {
  return titles.map((title, index) => ({
    id: `fallback-${index}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    title,
    description: 'Temporarily unavailable from the live source.',
    cover: getFallbackCover(title),
    href: null,
  }));
}

const FALLBACK_LIBRARY = buildFallbackItems(CURATED_TITLES.slice(0, 10));
const FALLBACK_REREAD = buildFallbackItems(CURATED_TITLES.slice(10, 18));
const FALLBACK_TRENDING = buildFallbackItems(CURATED_TITLES.slice(18, 26));
const FALLBACK_SECTIONS = FEATURED_SECTIONS.map((section) => ({
  title: section.title,
  items: buildFallbackItems(section.titles.slice(0, 10)),
}));

export default function Home() {
  const [library, setLibrary] = useState(FALLBACK_LIBRARY);
  const [reReadPicks, setReReadPicks] = useState(FALLBACK_REREAD);
  const [trending, setTrending] = useState(FALLBACK_TRENDING);
  const [featureSections, setFeatureSections] = useState(FALLBACK_SECTIONS);
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [query, setQuery] = useState('One Piece');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    fetchLibrary();
  }, []);

  const fetchLibrary = async () => {
    try {
      setLoadError('');
      const homeRowTitles = CURATED_TITLES.slice(0, 26);
      const visibleSectionTitles = FEATURED_SECTIONS.flatMap((section) => section.titles);
      const initialTitles = Array.from(new Set([...homeRowTitles, ...visibleSectionTitles]));
      const mangaMap = await getCuratedMangaMapByTitles(initialTitles);
      const allVisibleItems = buildItemsFromTitles(initialTitles, mangaMap);
      const popularNow = buildItemsFromTitles(CURATED_TITLES.slice(0, 10), mangaMap);
      const reRead = buildItemsFromTitles(CURATED_TITLES.slice(10, 18), mangaMap);
      const trendingNow = buildItemsFromTitles(CURATED_TITLES.slice(18, 26), mangaMap);
      const groupedSections = FEATURED_SECTIONS.map((section) => ({
        title: section.title,
        items: buildSectionItems(section.titles, mangaMap),
      })).filter((section) => section.items.length > 0);

      if (allVisibleItems.length < 6) {
        throw new Error('Not enough live manga were returned for the homepage shelves.');
      }

      setLibrary(popularNow);
      setReReadPicks(reRead);
      setTrending(trendingNow);
      setFeatureSections(groupedSections);

      if (allVisibleItems?.length) {
        setFeatured(getRandomManga(allVisibleItems));
      }
    } catch (error) {
      console.error('Error loading manga:', error);
      setLoadError('Live shelves are taking too long, so a local reading list is shown for now.');
      setLibrary(FALLBACK_LIBRARY);
      setReReadPicks(FALLBACK_REREAD);
      setTrending(FALLBACK_TRENDING);
      setFeatureSections(FALLBACK_SECTIONS);
      setFeatured(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (event) => {
    event.preventDefault();

    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setSearching(true);
      setLoadError('');
      const results = await searchManga(query.trim());
      setSearchResults(results);
    } catch (error) {
      console.error('Error searching manga:', error);
      setLoadError('Search failed. Please try again.');
    } finally {
      setSearching(false);
    }
  };

  if (loading) {
    return (
      <div style={{ backgroundColor: 'black', color: 'white', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h1 style={{ fontSize: '2rem', color: '#dc2626' }}>please wait</h1>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'black', color: 'white', minHeight: '100vh' }}>
      <Navbar />

      {/* HERO */}
      <HeroBanner manga={featured} />

      {/* ROWS */}
      <div
        id="library"
        style={{
          position: 'relative',
          zIndex: 10,
          marginTop: 0,
          paddingTop: '1.5rem',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.92), #000000 140px)',
        }}
      >
        {loadError ? (
          <div
            style={{
              margin: '0 1.5rem 1.5rem',
              borderRadius: '14px',
              border: '1px solid #7f1d1d',
              background: 'rgba(127, 29, 29, 0.18)',
              color: '#fecaca',
              padding: '1rem',
            }}
          >
            {loadError}
          </div>
        ) : null}

        <section id="search" style={{ padding: '0 1.5rem', marginBottom: '2.5rem' }}>
          <form
            onSubmit={handleSearch}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              alignItems: 'center',
            }}
          >
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search manga titles"
              style={{
                flex: '1 1 320px',
                borderRadius: '14px',
                background: '#171717',
                border: '1px solid #404040',
                padding: '0.95rem 1rem',
                color: '#ffffff',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              style={{
                borderRadius: '14px',
                background: '#dc2626',
                padding: '0.95rem 1.25rem',
                fontWeight: 700,
                color: '#ffffff',
                border: 0,
                cursor: 'pointer',
              }}
            >
              {searching ? 'Searching...' : 'Search'}
            </button>
          </form>
        </section>

        {searchResults.length > 0 && <Row title="🔎 Search Results" items={searchResults} />}

        <Row title="📚 Popular Right Now" items={library} />

        <Row title="🎲 Re-read Picks" items={reReadPicks} />

        <Row title="🔥 Trending" items={trending} />

        {featureSections.map((section) => (
          <Row key={section.title} title={section.title} items={section.items} />
        ))}

      </div>
    </div>
  );
}
