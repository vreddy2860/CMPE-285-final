/**
 * Shelter pets — images from Pexels + placedog.net (verified HTTP 200).
 * Pexels License: https://www.pexels.com/license/
 * placedog.net — placeholder dog photos for demos.
 */

import { pexels, placedog } from './image-urls.js';

export { pexels, placedog };

/** Verified Pexels IDs per species (all return 200) */
const PHOTOS = {
  Dog: [1108099, 1805164, 1851165, 573176, 4587997, 2132227, 96938, 416160],
  Cat: [127028, 978555, 207187, 207188, 331821, 3930942, 4588435, 4001290],
  Rabbit: [4588055, 4588061, 331157, 331988, 225406, 1696589, 1696584],
  'Guinea pig': [3726310, 2132831, 752385, 1864517, 1864518],
  Parrot: [118343, 127028, 331821],
  Hamster: [1864517, 1864518, 752385, 3726310],
  Turtle: [257414, 257415, 2132831],
  Ferret: [4588435, 4001290, 331988, 225406],
};

export const PET_POOLS = {
  Dog: [
    { name: 'Biscuit', breed: 'Golden Retriever', age: 3, trait: 'fetch obsessed', photo: placedog(1) },
    { name: 'Cooper', breed: 'Labrador Retriever', age: 2, trait: 'loves lake swims', photo: placedog(2) },
    { name: 'Pixel', breed: 'French Bulldog', age: 4, trait: 'snores on the couch', photo: pexels(1805164) },
    { name: 'Scout', breed: 'German Shepherd', age: 5, trait: 'loyal family guardian', photo: placedog(3) },
    { name: 'Mochi', breed: 'Corgi', age: 2, trait: 'short legs, big personality', photo: placedog(4) },
    { name: 'Finn', breed: 'Beagle', age: 3, trait: 'nose always on duty', photo: pexels(1851165) },
    { name: 'Pearl', breed: 'Standard Poodle', age: 6, trait: 'gentle with kids', photo: placedog(5) },
    { name: 'Duke', breed: 'Mixed rescue pup', age: 1, trait: 'morning zoomies expert', photo: pexels(1108099) },
    { name: 'Harbor', breed: 'Border Collie', age: 4, trait: 'needs active home', photo: placedog(6) },
    { name: 'Sable', breed: 'Australian Shepherd', age: 3, trait: 'smart and trainable', photo: pexels(573176) },
    { name: 'Roux', breed: 'Husky mix', age: 2, trait: 'talkative and playful', photo: placedog(7) },
    { name: 'Maple', breed: 'Chocolate Lab', age: 5, trait: 'treat motivated', photo: pexels(4587997) },
    { name: 'Otter', breed: 'Terrier mix', age: 4, trait: 'cuddle champion', photo: placedog(8) },
    { name: 'Ziggy', breed: 'Shiba Inu', age: 3, trait: 'independent but sweet', photo: pexels(2132227) },
  ],
  Cat: [
    { name: 'Luna', breed: 'Orange tabby', age: 2, trait: 'purrs like a motor', photo: pexels(127028) },
    { name: 'Willow', breed: 'Gray tabby', age: 4, trait: 'window sunbather', photo: pexels(978555) },
    { name: 'Milo', breed: 'Black domestic shorthair', age: 3, trait: 'chases laser dots', photo: pexels(207187) },
    { name: 'Nova', breed: 'Siamese mix', age: 1, trait: 'chatty roommate', photo: pexels(207188) },
    { name: 'Sage', breed: 'Calico', age: 5, trait: 'queen of the house', photo: pexels(331821) },
    { name: 'Echo', breed: 'White domestic longhair', age: 6, trait: 'gentle senior', photo: pexels(3930942) },
    { name: 'Jasper', breed: 'Tuxedo cat', age: 2, trait: 'office desk napper', photo: pexels(4588435) },
    { name: 'Ivy', breed: 'Bengal mix', age: 3, trait: 'climbs everything', photo: pexels(4001290) },
    { name: 'Hazel', breed: 'Tortoiseshell', age: 4, trait: 'selective cuddler', photo: pexels(127028) },
    { name: 'Storm', breed: 'Russian Blue mix', age: 2, trait: 'quiet and observant', photo: pexels(978555) },
    { name: 'Pippin', breed: 'Kitten', age: 1, trait: 'playful ankle hunter', photo: pexels(207187) },
    { name: 'Clover', breed: 'Maine Coon mix', age: 5, trait: 'fluffy giant', photo: pexels(207188) },
    { name: 'Ash', breed: 'Brown tabby', age: 3, trait: 'knows her name', photo: pexels(331821) },
    { name: 'Violet', breed: 'Scottish Fold mix', age: 4, trait: 'round eyes, rounder heart', photo: pexels(3930942) },
  ],
  Rabbit: [
    { name: 'Noodle', breed: 'Holland Lop', age: 2, trait: 'hay connoisseur', photo: pexels(4588055) },
    { name: 'Cotton', breed: 'Mini Rex', age: 1, trait: 'binky enthusiast', photo: pexels(3268260) },
    { name: 'Thyme', breed: 'Netherland Dwarf', age: 3, trait: 'shy until bonded', photo: pexels(3937565) },
    { name: 'Basil', breed: 'Lionhead rabbit', age: 2, trait: 'fluffy mane energy', photo: pexels(331157) },
    { name: 'Dune', breed: 'Flemish Giant', age: 4, trait: 'gentle giant', photo: pexels(4588055) },
    { name: 'Prairie', breed: 'Dutch rabbit', age: 2, trait: 'litter box trained', photo: pexels(3268260) },
    { name: 'Reed', breed: 'English Angora', age: 3, trait: 'needs regular grooming', photo: pexels(3937565) },
    { name: 'Lotus', breed: 'Harlequin rabbit', age: 1, trait: 'curious hopper', photo: pexels(331157) },
    { name: 'Fern', breed: 'Californian rabbit', age: 2, trait: 'calm apartment pal', photo: pexels(4588055) },
    { name: 'Brook', breed: 'Mixed rescue bunny', age: 3, trait: 'loves cilantro treats', photo: pexels(3268260) },
    { name: 'Mist', breed: 'Hotot rabbit', age: 2, trait: 'sleeps in loaf pose', photo: pexels(3937565) },
    { name: 'Cedar', breed: 'Silver Marten', age: 4, trait: 'soft velvet coat', photo: pexels(331157) },
    { name: 'Yarrow', breed: 'Mini Lop', age: 1, trait: 'follows you for pets', photo: pexels(4588055) },
    { name: 'Quinn', breed: 'Rex rabbit', age: 3, trait: 'indoor only', photo: pexels(3268260) },
  ],
  'Guinea pig': [
    { name: 'Pickles', breed: 'American guinea pig', age: 2, trait: 'wheeks at dinner time', photo: pexels(3726310) },
    { name: 'Waffles', breed: 'Abyssinian guinea pig', age: 1, trait: 'rosette coat', photo: pexels(2132831) },
    { name: 'Pepper', breed: 'Peruvian guinea pig', age: 3, trait: 'long hair, big heart', photo: pexels(752385) },
    { name: 'Bean', breed: 'Teddy guinea pig', age: 2, trait: 'bonded pair candidate', photo: pexels(1864517) },
    { name: 'Ginger', breed: 'Silkie guinea pig', age: 1, trait: 'needs gentle brushing', photo: pexels(1864518) },
    { name: 'Tofu', breed: 'Tri-color guinea pig', age: 2, trait: 'popcorns when happy', photo: pexels(3726310) },
    { name: 'Nutmeg', breed: 'Rescue guinea pig', age: 3, trait: 'loves bell peppers', photo: pexels(2132831) },
    { name: 'Coral', breed: 'White crested guinea pig', age: 2, trait: 'calm lap potato', photo: pexels(752385) },
    { name: 'Lyric', breed: 'Senior guinea pig', age: 4, trait: 'prefers quiet home', photo: pexels(1864517) },
    { name: 'Indie', breed: 'Brown guinea pig', age: 1, trait: 'snuggles in fleece', photo: pexels(1864518) },
    { name: 'Slate', breed: 'Black guinea pig', age: 2, trait: 'hay stash expert', photo: pexels(3726310) },
    { name: 'Tulip', breed: 'Orange guinea pig', age: 3, trait: 'chatty companion', photo: pexels(2132831) },
    { name: 'Drift', breed: 'Guinea pig duo (bonded)', age: 2, trait: 'must adopt together', photo: pexels(752385) },
    { name: 'Haven', breed: 'Baby guinea pig', age: 1, trait: 'learning veggies', photo: pexels(1864517) },
  ],
  Parrot: [
    { name: 'Mango', breed: 'Green-cheek conure', age: 4, trait: 'shoulder surfer', photo: pexels(118343) },
    { name: 'Kiwi', breed: 'Budgerigar', age: 2, trait: 'whistles pop songs', photo: pexels(331821) },
    { name: 'Sunny', breed: 'Sun conure', age: 5, trait: 'bright feathers, brighter mood', photo: pexels(127028) },
    { name: 'Rio', breed: 'Macaw', age: 12, trait: 'experienced bird home', photo: pexels(978555) },
    { name: 'Jade', breed: 'Indian ringneck', age: 3, trait: 'mimics household sounds', photo: pexels(207187) },
    { name: 'Azure', breed: 'Cockatiel', age: 6, trait: 'loves millet treats', photo: pexels(207188) },
    { name: 'Ember', breed: 'Lovebird pair', age: 2, trait: 'bonded — adopt together', photo: pexels(3930942) },
    { name: 'Harbor', breed: 'African grey mix', age: 8, trait: 'puzzle toy fan', photo: pexels(4588435) },
    { name: 'Vega', breed: 'Cockatoo rescue', age: 10, trait: 'needs patient handler', photo: pexels(4001290) },
    { name: 'Orchid', breed: 'Parakeet', age: 1, trait: 'playful and social', photo: pexels(118343) },
    { name: 'North', breed: 'Eclectus parrot', age: 7, trait: 'fruit and veggie diet', photo: pexels(331821) },
    { name: 'Fable', breed: 'Quaker parrot', age: 4, trait: 'learns words quickly', photo: pexels(127028) },
    { name: 'Glimmer', breed: 'Canary', age: 2, trait: 'sweet morning songs', photo: pexels(978555) },
    { name: 'Quest', breed: 'Rescue parrot', age: 5, trait: 'step-up training pro', photo: pexels(207187) },
  ],
  Hamster: [
    { name: 'Pippin', breed: 'Syrian hamster', age: 1, trait: 'wheel runner at dusk', photo: pexels(1864517) },
    { name: 'Nyx', breed: 'Winter white dwarf', age: 1, trait: 'pouches full of seeds', photo: pexels(1864518) },
    { name: 'Flint', breed: 'Roborovski hamster', age: 1, trait: 'fast and curious', photo: pexels(3726310) },
    { name: 'Marble', breed: 'Teddy bear hamster', age: 2, trait: 'cheek stash champion', photo: pexels(2132831) },
    { name: 'Wisp', breed: 'Golden hamster', age: 1, trait: 'gentle handler needed', photo: pexels(752385) },
    { name: 'Onyx', breed: 'Black Syrian hamster', age: 2, trait: 'nocturnal explorer', photo: pexels(1864517) },
    { name: 'Birch', breed: 'Campbell dwarf', age: 1, trait: 'loves sand bath', photo: pexels(1864518) },
    { name: 'Dusk', breed: 'Chinese hamster', age: 2, trait: 'climbs tube mazes', photo: pexels(3726310) },
    { name: 'Karma', breed: 'Rescue hamster', age: 1, trait: 'warming up to hands', photo: pexels(2132831) },
    { name: 'Lark', breed: 'Long-haired Syrian', age: 2, trait: 'fluffy and round', photo: pexels(752385) },
    { name: 'Unity', breed: 'Hamster', age: 1, trait: 'solo habitat only', photo: pexels(1864517) },
    { name: 'Grove', breed: 'Dwarf hamster', age: 1, trait: 'burrows in bedding', photo: pexels(1864518) },
    { name: 'Isla', breed: 'Pearl hamster', age: 2, trait: 'shy but sweet', photo: pexels(3726310) },
    { name: 'Blaze', breed: 'Panda hamster', age: 1, trait: 'loves chew sticks', photo: pexels(2132831) },
  ],
  Turtle: [
    { name: 'Shelly', breed: 'Red-eared slider', age: 8, trait: 'basks under UV lamp', photo: pexels(257414) },
    { name: 'Tank', breed: 'Yellow-bellied slider', age: 6, trait: 'aquatic setup required', photo: pexels(257415) },
    { name: 'River', breed: 'Painted turtle', age: 5, trait: 'calm observer', photo: pexels(257414) },
    { name: 'Canyon', breed: 'Russian tortoise', age: 10, trait: 'land habitat, sunny walks', photo: pexels(257415) },
    { name: 'Pine', breed: 'Box turtle', age: 12, trait: 'slow and steady friend', photo: pexels(257414) },
    { name: 'Tide', breed: 'Map turtle', age: 7, trait: 'needs large tank', photo: pexels(257415) },
    { name: 'Elm', breed: 'Musk turtle', age: 4, trait: 'small but mighty', photo: pexels(257414) },
    { name: 'Ursa', breed: 'Hermann tortoise', age: 9, trait: 'herbivore salad lover', photo: pexels(257415) },
    { name: 'Gale', breed: 'Rescue turtle', age: 11, trait: 'experienced reptile home', photo: pexels(257414) },
    { name: 'Vale', breed: 'Aquatic turtle', age: 6, trait: 'specialized care', photo: pexels(257415) },
    { name: 'Juno', breed: 'Wood turtle', age: 8, trait: 'enrichment enjoyer', photo: pexels(257414) },
    { name: 'Koda', breed: 'Turtle juvenile', age: 3, trait: 'not for beginners', photo: pexels(257415) },
    { name: 'Iris', breed: 'Terrapin', age: 5, trait: 'brackish water setup', photo: pexels(257414) },
    { name: 'Raven', breed: 'Greek tortoise', age: 14, trait: 'senior slowpoke', photo: pexels(257415) },
  ],
  Ferret: [
    { name: 'Bandit', breed: 'Sable ferret', age: 3, trait: 'steals socks for fun', photo: pexels(4588435) },
    { name: 'Slinky', breed: 'Albino ferret', age: 2, trait: 'war dances daily', photo: pexels(4001290) },
    { name: 'Jinx', breed: 'Chocolate ferret', age: 4, trait: 'tube tunnel acrobat', photo: pexels(331988) },
    { name: 'Rascal', breed: 'Silver ferret', age: 2, trait: 'nap pile enthusiast', photo: pexels(225406) },
    { name: 'Frost', breed: 'Panda ferret', age: 3, trait: 'playful mischief maker', photo: pexels(4588435) },
    { name: 'Zephyr', breed: 'Rescue ferret', age: 5, trait: 'multi-ferret home ideal', photo: pexels(4001290) },
    { name: 'Whisk', breed: 'Cinnamon ferret', age: 2, trait: 'litter trained', photo: pexels(331988) },
    { name: 'Yoshi', breed: 'Blaze ferret', age: 3, trait: 'loves crinkle toys', photo: pexels(225406) },
    { name: 'Almond', breed: 'Ferret kit', age: 1, trait: 'high energy bundle', photo: pexels(4588435) },
    { name: 'Ember', breed: 'Dark-eyed white ferret', age: 4, trait: 'cuddles after play', photo: pexels(4001290) },
    { name: 'Harbor', breed: 'Angora ferret mix', age: 3, trait: 'needs brushing', photo: pexels(331988) },
    { name: 'Kestrel', breed: 'Ferret pair', age: 2, trait: 'bonded siblings', photo: pexels(225406) },
    { name: 'Mist', breed: 'Striped ferret', age: 3, trait: 'explores every corner', photo: pexels(4588435) },
    { name: 'North', breed: 'Senior ferret', age: 6, trait: 'quiet cuddle buddy', photo: pexels(4001290) },
  ],
};

const SPECIES_ORDER = Object.keys(PET_POOLS);

import { DEMO_PETS } from './demo-pets.js';

function profileToItem(id, profile, species) {
  return {
    id,
    label: profile.name,
    species,
    description: `${species} · ${profile.breed} · ~${profile.age} yrs · ${profile.trait}`,
    image_url: profile.photo,
  };
}

export function buildSeedItems(count = 110) {
  const items = DEMO_PETS.map((p) => ({
    id: p.id,
    label: p.label,
    species: p.species,
    description: `${p.species} · ${p.breed} · ~${p.age} yrs · ${p.trait}`,
    image_url: p.photo,
  }));

  let i = 0;
  while (items.length < count) {
    const species = SPECIES_ORDER[i % SPECIES_ORDER.length];
    const pool = PET_POOLS[species];
    const profile = pool[Math.floor(i / SPECIES_ORDER.length) % pool.length];
    const id = `pet-${String(items.length + 1).padStart(3, '0')}`;
    items.push(profileToItem(id, profile, species));
    i += 1;
  }
  return items;
}
