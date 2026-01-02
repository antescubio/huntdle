// Base de datos completa de monstruos de Monster Hunter
// Generaciones 1-6 (MH1, MH2, MH3, MH4, MHGen, MHWorld/Rise/Wilds)

const MONSTERS = [
  // ==================== GENERACIÓN 1 ====================
  // Flying Wyverns
  { id: 1, nombre: "Rathalos", tipo: "Flying Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 1 },
  { id: 2, nombre: "Azure Rathalos", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 1 },
  { id: 3, nombre: "Silver Rathalos", tipo: "Flying Wyvern", variante: "Rare Species", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Plateado", generacion: 1 },
  { id: 4, nombre: "Rathian", tipo: "Flying Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Verde", generacion: 1 },
  { id: 5, nombre: "Pink Rathian", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Fuego", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Rosa", generacion: 1 },
  { id: 6, nombre: "Gold Rathian", tipo: "Flying Wyvern", variante: "Rare Species", elemento: "Fuego", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Dorado", generacion: 1 },
  { id: 7, nombre: "Diablos", tipo: "Flying Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 1 },
  { id: 8, nombre: "Black Diablos", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 1 },
  { id: 9, nombre: "Monoblos", tipo: "Flying Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 1 },
  { id: 10, nombre: "White Monoblos", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 1 },
  { id: 11, nombre: "Gravios", tipo: "Flying Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Gris", generacion: 1 },
  { id: 12, nombre: "Black Gravios", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 1 },
  { id: 13, nombre: "Basarios", tipo: "Flying Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Gris", generacion: 1 },
  { id: 14, nombre: "Yian Kut-Ku", tipo: "Bird Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rosa", generacion: 1 },
  { id: 15, nombre: "Blue Yian Kut-Ku", tipo: "Bird Wyvern", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 1 },
  { id: 16, nombre: "Gypceros", tipo: "Bird Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Morado", generacion: 1 },
  { id: 17, nombre: "Purple Gypceros", tipo: "Bird Wyvern", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Morado", generacion: 1 },
  
  // Elder Dragons - Gen 1
  { id: 18, nombre: "Kirin", tipo: "Elder Dragon", variante: "Normal", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 1 },
  { id: 19, nombre: "Fatalis", tipo: "Elder Dragon", variante: "Normal", elemento: "Fuego", elementoSecundario: "Dragón", esAlter: false, colorPrincipal: "Negro", generacion: 1 },
  { id: 20, nombre: "Crimson Fatalis", tipo: "Elder Dragon", variante: "Subespecie", elemento: "Fuego", elementoSecundario: "Dragón", esAlter: false, colorPrincipal: "Rojo", generacion: 1 },
  { id: 21, nombre: "White Fatalis", tipo: "Elder Dragon", variante: "Rare Species", elemento: "Rayo", elementoSecundario: "Dragón", esAlter: false, colorPrincipal: "Blanco", generacion: 1 },
  { id: 22, nombre: "Lao-Shan Lung", tipo: "Elder Dragon", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 1 },
  
  // Otros - Gen 1
  { id: 23, nombre: "Khezu", tipo: "Flying Wyvern", variante: "Normal", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 1 },
  { id: 24, nombre: "Red Khezu", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 1 },
  { id: 25, nombre: "Plesioth", tipo: "Piscine Wyvern", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 1 },
  { id: 26, nombre: "Green Plesioth", tipo: "Piscine Wyvern", variante: "Subespecie", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 1 },
  { id: 27, nombre: "Cephadrome", tipo: "Piscine Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 1 },
  { id: 28, nombre: "Daimyo Hermitaur", tipo: "Carapaceon", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 1 },
  
  // ==================== GENERACIÓN 2 ====================
  // Flying Wyverns
  { id: 29, nombre: "Tigrex", tipo: "Flying Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Naranja", generacion: 2 },
  { id: 30, nombre: "Brute Tigrex", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 2 },
  { id: 31, nombre: "Molten Tigrex", tipo: "Flying Wyvern", variante: "Rare Species", elemento: "Fuego", elementoSecundario: "Explosivo", esAlter: false, colorPrincipal: "Rojo", generacion: 2 },
  { id: 32, nombre: "Akantor", tipo: "Flying Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 2 },
  { id: 33, nombre: "Nargacuga", tipo: "Flying Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 2 },
  { id: 34, nombre: "Green Nargacuga", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Veneno", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 2 },
  { id: 35, nombre: "Lucent Nargacuga", tipo: "Flying Wyvern", variante: "Rare Species", elemento: "Ninguno", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Blanco", generacion: 2 },
  { id: 36, nombre: "Ukanlos", tipo: "Flying Wyvern", variante: "Normal", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 2 },
  { id: 37, nombre: "Barioth", tipo: "Flying Wyvern", variante: "Normal", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 2 },
  { id: 38, nombre: "Sand Barioth", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 2 },
  
  // Elder Dragons - Gen 2
  { id: 39, nombre: "Kushala Daora", tipo: "Elder Dragon", variante: "Normal", elemento: "Hielo", elementoSecundario: "Viento", esAlter: false, colorPrincipal: "Plateado", generacion: 2 },
  { id: 40, nombre: "Rusted Kushala Daora", tipo: "Elder Dragon", variante: "Subespecie", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 2 },
  { id: 41, nombre: "Teostra", tipo: "Elder Dragon", variante: "Normal", elemento: "Fuego", elementoSecundario: "Explosivo", esAlter: false, colorPrincipal: "Rojo", generacion: 2 },
  { id: 42, nombre: "Lunastra", tipo: "Elder Dragon", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 2 },
  { id: 43, nombre: "Chameleos", tipo: "Elder Dragon", variante: "Normal", elemento: "Ninguno", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Morado", generacion: 2 },
  { id: 44, nombre: "Yama Tsukami", tipo: "Elder Dragon", variante: "Normal", elemento: "Viento", elementoSecundario: null, esAlter: false, colorPrincipal: "Rosa", generacion: 2 },
  
  // Fanged Beasts - Gen 2
  { id: 45, nombre: "Rajang", tipo: "Fanged Beast", variante: "Normal", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Dorado", generacion: 2 },
  { id: 46, nombre: "Furious Rajang", tipo: "Fanged Beast", variante: "Variant", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Dorado", generacion: 2 },
  { id: 47, nombre: "Blangonga", tipo: "Fanged Beast", variante: "Normal", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 2 },
  { id: 48, nombre: "Congalala", tipo: "Fanged Beast", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Rosa", generacion: 2 },
  
  // Otros - Gen 2
  { id: 49, nombre: "Shogun Ceanataur", tipo: "Carapaceon", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 2 },
  { id: 50, nombre: "Shen Gaoren", tipo: "Carapaceon", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 2 },
  { id: 51, nombre: "Hypnocatrice", tipo: "Bird Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: "Sueño", esAlter: false, colorPrincipal: "Naranja", generacion: 2 },
  { id: 52, nombre: "Lavasioth", tipo: "Piscine Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 2 },
  
  // ==================== GENERACIÓN 3 ====================
  // Leviathans
  { id: 53, nombre: "Lagiacrus", tipo: "Leviathan", variante: "Normal", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 3 },
  { id: 54, nombre: "Ivory Lagiacrus", tipo: "Leviathan", variante: "Subespecie", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 3 },
  { id: 55, nombre: "Abyssal Lagiacrus", tipo: "Leviathan", variante: "Subespecie", elemento: "Rayo", elementoSecundario: "Agua", esAlter: false, colorPrincipal: "Negro", generacion: 3 },
  { id: 56, nombre: "Royal Ludroth", tipo: "Leviathan", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 3 },
  { id: 57, nombre: "Purple Royal Ludroth", tipo: "Leviathan", variante: "Subespecie", elemento: "Agua", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Morado", generacion: 3 },
  { id: 58, nombre: "Agnaktor", tipo: "Leviathan", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 3 },
  { id: 59, nombre: "Glacial Agnaktor", tipo: "Leviathan", variante: "Subespecie", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 3 },
  { id: 60, nombre: "Nibelsnarf", tipo: "Leviathan", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 3 },
  
  // Brute Wyverns - Gen 3
  { id: 61, nombre: "Barroth", tipo: "Brute Wyvern", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 3 },
  { id: 62, nombre: "Jade Barroth", tipo: "Brute Wyvern", variante: "Subespecie", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 3 },
  { id: 63, nombre: "Uragaan", tipo: "Brute Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Dorado", generacion: 3 },
  { id: 64, nombre: "Steel Uragaan", tipo: "Brute Wyvern", variante: "Subespecie", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Gris", generacion: 3 },
  { id: 65, nombre: "Duramboros", tipo: "Brute Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 3 },
  { id: 66, nombre: "Rust Duramboros", tipo: "Brute Wyvern", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 3 },
  { id: 67, nombre: "Brachydios", tipo: "Brute Wyvern", variante: "Normal", elemento: "Explosivo", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 3 },
  { id: 68, nombre: "Raging Brachydios", tipo: "Brute Wyvern", variante: "Variant", elemento: "Explosivo", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 3 },
  { id: 69, nombre: "Deviljho", tipo: "Brute Wyvern", variante: "Normal", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 3 },
  { id: 70, nombre: "Savage Deviljho", tipo: "Brute Wyvern", variante: "Variant", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 3 },
  
  // Fanged Wyverns - Gen 3
  { id: 71, nombre: "Zinogre", tipo: "Fanged Wyvern", variante: "Normal", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 3 },
  { id: 72, nombre: "Stygian Zinogre", tipo: "Fanged Wyvern", variante: "Subespecie", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 3 },
  
  // Elder Dragons - Gen 3
  { id: 73, nombre: "Ceadeus", tipo: "Elder Dragon", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 3 },
  { id: 74, nombre: "Goldbeard Ceadeus", tipo: "Elder Dragon", variante: "Subespecie", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Dorado", generacion: 3 },
  { id: 75, nombre: "Jhen Mohran", tipo: "Elder Dragon", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 3 },
  { id: 76, nombre: "Hallowed Jhen Mohran", tipo: "Elder Dragon", variante: "Subespecie", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Morado", generacion: 3 },
  { id: 77, nombre: "Alatreon", tipo: "Elder Dragon", variante: "Normal", elemento: "Dragón", elementoSecundario: "Fuego", esAlter: false, colorPrincipal: "Negro", generacion: 3 },
  { id: 78, nombre: "Dire Miralis", tipo: "Elder Dragon", variante: "Normal", elemento: "Fuego", elementoSecundario: "Dragón", esAlter: false, colorPrincipal: "Negro", generacion: 3 },
  
  // Otros - Gen 3
  { id: 79, nombre: "Qurupeco", tipo: "Bird Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 3 },
  { id: 80, nombre: "Crimson Qurupeco", tipo: "Bird Wyvern", variante: "Subespecie", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 3 },
  { id: 81, nombre: "Great Jaggi", tipo: "Bird Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Morado", generacion: 3 },
  { id: 82, nombre: "Great Baggi", tipo: "Bird Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: "Sueño", esAlter: false, colorPrincipal: "Azul", generacion: 3 },
  { id: 83, nombre: "Great Wroggi", tipo: "Bird Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Rosa", generacion: 3 },
  { id: 84, nombre: "Gigginox", tipo: "Flying Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Blanco", generacion: 3 },
  { id: 85, nombre: "Baleful Gigginox", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 3 },
  
  // ==================== GENERACIÓN 4 ====================
  // Flying Wyverns - Gen 4
  { id: 86, nombre: "Seregios", tipo: "Flying Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: "Sangrado", esAlter: false, colorPrincipal: "Dorado", generacion: 4 },
  { id: 87, nombre: "Astalos", tipo: "Flying Wyvern", variante: "Normal", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 4 },
  
  // Neopterons - Gen 4
  { id: 88, nombre: "Seltas", tipo: "Neopteron", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 4 },
  { id: 89, nombre: "Seltas Queen", tipo: "Neopteron", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 4 },
  { id: 90, nombre: "Desert Seltas Queen", tipo: "Neopteron", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 4 },
  { id: 91, nombre: "Ahtal-Ka", tipo: "Neopteron", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Dorado", generacion: 4 },
  
  // Temnocerns - Gen 4
  { id: 92, nombre: "Nerscylla", tipo: "Temnoceran", variante: "Normal", elemento: "Ninguno", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Amarillo", generacion: 4 },
  { id: 93, nombre: "Shrouded Nerscylla", tipo: "Temnoceran", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: "Sueño", esAlter: false, colorPrincipal: "Negro", generacion: 4 },
  
  // Amphibians - Gen 4
  { id: 94, nombre: "Tetsucabra", tipo: "Amphibian", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 4 },
  { id: 95, nombre: "Zamtrios", tipo: "Amphibian", variante: "Normal", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 4 },
  { id: 96, nombre: "Tigerstripe Zamtrios", tipo: "Amphibian", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Naranja", generacion: 4 },
  
  // Snake Wyverns - Gen 4
  { id: 97, nombre: "Najarala", tipo: "Snake Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 4 },
  { id: 98, nombre: "Tidal Najarala", tipo: "Snake Wyvern", variante: "Subespecie", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 4 },
  
  // Fanged Beasts - Gen 4
  { id: 99, nombre: "Kecha Wacha", tipo: "Fanged Beast", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Naranja", generacion: 4 },
  { id: 100, nombre: "Ash Kecha Wacha", tipo: "Fanged Beast", variante: "Subespecie", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Gris", generacion: 4 },
  
  // Elder Dragons - Gen 4
  { id: 101, nombre: "Gore Magala", tipo: "???", variante: "Normal", elemento: "Ninguno", elementoSecundario: "Frenesí", esAlter: false, colorPrincipal: "Negro", generacion: 4 },
  { id: 102, nombre: "Chaotic Gore Magala", tipo: "???", variante: "Variant", elemento: "Ninguno", elementoSecundario: "Frenesí", esAlter: false, colorPrincipal: "Negro", generacion: 4 },
  { id: 103, nombre: "Shagaru Magala", tipo: "Elder Dragon", variante: "Normal", elemento: "Ninguno", elementoSecundario: "Frenesí", esAlter: false, colorPrincipal: "Dorado", generacion: 4 },
  { id: 104, nombre: "Dalamadur", tipo: "Elder Dragon", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 4 },
  { id: 105, nombre: "Shah Dalamadur", tipo: "Elder Dragon", variante: "Subespecie", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 4 },
  { id: 106, nombre: "Gogmazios", tipo: "Elder Dragon", variante: "Normal", elemento: "Dragón", elementoSecundario: "Fuego", esAlter: false, colorPrincipal: "Negro", generacion: 4 },
  
  // ==================== GENERACIÓN 5 ====================
  // Flying Wyverns - Gen 5
  { id: 107, nombre: "Glavenus", tipo: "Brute Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 5 },
  { id: 108, nombre: "Acidic Glavenus", tipo: "Brute Wyvern", variante: "Subespecie", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 5 },
  { id: 109, nombre: "Valstrax", tipo: "Elder Dragon", variante: "Normal", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Plateado", generacion: 5 },
  { id: 110, nombre: "Crimson Glow Valstrax", tipo: "Elder Dragon", variante: "Variant", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 5 },
  
  // Fanged Beasts - Gen 5
  { id: 111, nombre: "Gammoth", tipo: "Fanged Beast", variante: "Normal", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 5 },
  { id: 112, nombre: "Arzuros", tipo: "Fanged Beast", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 5 },
  { id: 113, nombre: "Redhelm Arzuros", tipo: "Fanged Beast", variante: "Deviant", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 5 },
  { id: 114, nombre: "Lagombi", tipo: "Fanged Beast", variante: "Normal", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 5 },
  { id: 115, nombre: "Snowbaron Lagombi", tipo: "Fanged Beast", variante: "Deviant", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 5 },
  { id: 116, nombre: "Volvidon", tipo: "Fanged Beast", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 5 },
  
  // Leviathans - Gen 5
  { id: 117, nombre: "Mizutsune", tipo: "Leviathan", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Rosa", generacion: 5 },
  { id: 118, nombre: "Soulseer Mizutsune", tipo: "Leviathan", variante: "Deviant", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 5 },
  
  // Deviants Notable - Gen 5
  { id: 119, nombre: "Dreadking Rathalos", tipo: "Flying Wyvern", variante: "Deviant", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 5 },
  { id: 120, nombre: "Dreadqueen Rathian", tipo: "Flying Wyvern", variante: "Deviant", elemento: "Fuego", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Rosa", generacion: 5 },
  { id: 121, nombre: "Grimclaw Tigrex", tipo: "Flying Wyvern", variante: "Deviant", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 5 },
  { id: 122, nombre: "Silverwind Nargacuga", tipo: "Flying Wyvern", variante: "Deviant", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Plateado", generacion: 5 },
  { id: 123, nombre: "Hellblade Glavenus", tipo: "Brute Wyvern", variante: "Deviant", elemento: "Fuego", elementoSecundario: "Explosivo", esAlter: false, colorPrincipal: "Azul", generacion: 5 },
  { id: 124, nombre: "Thunderlord Zinogre", tipo: "Fanged Wyvern", variante: "Deviant", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Verde", generacion: 5 },
  { id: 125, nombre: "Deadeye Yian Garuga", tipo: "Bird Wyvern", variante: "Deviant", elemento: "Fuego", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Negro", generacion: 5 },
  
  // Elder Dragons - Gen 5
  { id: 126, nombre: "Nakarkos", tipo: "Elder Dragon", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 5 },
  { id: 127, nombre: "Amatsu", tipo: "Elder Dragon", variante: "Normal", elemento: "Agua", elementoSecundario: "Viento", esAlter: false, colorPrincipal: "Blanco", generacion: 5 },
  
  // ==================== GENERACIÓN 6 (World/Iceborne/Rise/Sunbreak) ====================
  // Fanged Wyverns - Gen 6
  { id: 128, nombre: "Tobi-Kadachi", tipo: "Fanged Wyvern", variante: "Normal", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 6 },
  { id: 129, nombre: "Viper Tobi-Kadachi", tipo: "Fanged Wyvern", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  { id: 130, nombre: "Odogaron", tipo: "Fanged Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  { id: 131, nombre: "Ebony Odogaron", tipo: "Fanged Wyvern", variante: "Subespecie", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 6 },
  
  // Brute Wyverns - Gen 6
  { id: 132, nombre: "Anjanath", tipo: "Brute Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rosa", generacion: 6 },
  { id: 133, nombre: "Fulgur Anjanath", tipo: "Brute Wyvern", variante: "Subespecie", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 6 },
  { id: 134, nombre: "Radobaan", tipo: "Brute Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: "Sueño", esAlter: false, colorPrincipal: "Gris", generacion: 6 },
  
  // Bird Wyverns - Gen 6
  { id: 135, nombre: "Kulu-Ya-Ku", tipo: "Bird Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 6 },
  { id: 136, nombre: "Tzitzi-Ya-Ku", tipo: "Bird Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 6 },
  { id: 137, nombre: "Pukei-Pukei", tipo: "Bird Wyvern", variante: "Normal", elemento: "Agua", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Verde", generacion: 6 },
  { id: 138, nombre: "Coral Pukei-Pukei", tipo: "Bird Wyvern", variante: "Subespecie", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Rosa", generacion: 6 },
  { id: 139, nombre: "Aknosom", tipo: "Bird Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  
  // Flying Wyverns - Gen 6
  { id: 140, nombre: "Paolumu", tipo: "Flying Wyvern", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 6 },
  { id: 141, nombre: "Nightshade Paolumu", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Ninguno", elementoSecundario: "Sueño", esAlter: false, colorPrincipal: "Morado", generacion: 6 },
  { id: 142, nombre: "Legiana", tipo: "Flying Wyvern", variante: "Normal", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 6 },
  { id: 143, nombre: "Shrieking Legiana", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  
  // Piscine Wyverns - Gen 6
  { id: 144, nombre: "Jyuratodus", tipo: "Piscine Wyvern", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 6 },
  { id: 145, nombre: "Beotodus", tipo: "Piscine Wyvern", variante: "Normal", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 6 },
  
  // Leviathans - Gen 6
  { id: 146, nombre: "Almudron", tipo: "Leviathan", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 6 },
  { id: 147, nombre: "Magma Almudron", tipo: "Leviathan", variante: "Subespecie", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  { id: 148, nombre: "Somnacanth", tipo: "Leviathan", variante: "Normal", elemento: "Agua", elementoSecundario: "Sueño", esAlter: false, colorPrincipal: "Morado", generacion: 6 },
  { id: 149, nombre: "Aurora Somnacanth", tipo: "Leviathan", variante: "Subespecie", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 6 },
  
  // Fanged Beasts - Gen 6
  { id: 150, nombre: "Bishaten", tipo: "Fanged Beast", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Naranja", generacion: 6 },
  { id: 151, nombre: "Blood Orange Bishaten", tipo: "Fanged Beast", variante: "Subespecie", elemento: "Fuego", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  { id: 152, nombre: "Goss Harag", tipo: "Fanged Beast", variante: "Normal", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 6 },
  
  // Amphibians - Gen 6
  { id: 153, nombre: "Tetranadon", tipo: "Amphibian", variante: "Normal", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 6 },
  
  // Temnocerns - Gen 6
  { id: 154, nombre: "Rakna-Kadaki", tipo: "Temnoceran", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  { id: 155, nombre: "Pyre Rakna-Kadaki", tipo: "Temnoceran", variante: "Subespecie", elemento: "Fuego", elementoSecundario: "Explosivo", esAlter: false, colorPrincipal: "Azul", generacion: 6 },
  
  // Elder Dragons - Gen 6
  { id: 156, nombre: "Nergigante", tipo: "Elder Dragon", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 6 },
  { id: 157, nombre: "Ruiner Nergigante", tipo: "Elder Dragon", variante: "Variant", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 6 },
  { id: 158, nombre: "Xeno'jiiva", tipo: "???", variante: "Normal", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 6 },
  { id: 159, nombre: "Safi'jiiva", tipo: "Elder Dragon", variante: "Normal", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  { id: 160, nombre: "Zorah Magdaros", tipo: "Elder Dragon", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  { id: 161, nombre: "Vaal Hazak", tipo: "Elder Dragon", variante: "Normal", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Gris", generacion: 6 },
  { id: 162, nombre: "Blackveil Vaal Hazak", tipo: "Elder Dragon", variante: "Variant", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 6 },
  { id: 163, nombre: "Velkhana", tipo: "Elder Dragon", variante: "Normal", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 6 },
  { id: 164, nombre: "Namielle", tipo: "Elder Dragon", variante: "Normal", elemento: "Agua", elementoSecundario: "Rayo", esAlter: false, colorPrincipal: "Azul", generacion: 6 },
  { id: 165, nombre: "Shara Ishvalda", tipo: "Elder Dragon", variante: "Normal", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Dorado", generacion: 6 },
  { id: 166, nombre: "Narwa", tipo: "Elder Dragon", variante: "Normal", elemento: "Rayo", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 6 },
  { id: 167, nombre: "Ibushi", tipo: "Elder Dragon", variante: "Normal", elemento: "Viento", elementoSecundario: null, esAlter: false, colorPrincipal: "Morado", generacion: 6 },
  { id: 168, nombre: "Allmother Narwa", tipo: "Elder Dragon", variante: "Variant", elemento: "Rayo", elementoSecundario: "Dragón", esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  { id: 169, nombre: "Malzeno", tipo: "Elder Dragon", variante: "Normal", elemento: "Dragón", elementoSecundario: null, esAlter: false, colorPrincipal: "Morado", generacion: 6 },
  { id: 170, nombre: "Gaismagorm", tipo: "Elder Dragon", variante: "Normal", elemento: "Dragón", elementoSecundario: "Explosivo", esAlter: false, colorPrincipal: "Negro", generacion: 6 },
  { id: 171, nombre: "Magnamalo", tipo: "Fanged Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: "Explosivo", esAlter: false, colorPrincipal: "Morado", generacion: 6 },
  { id: 172, nombre: "Scorned Magnamalo", tipo: "Fanged Wyvern", variante: "Variant", elemento: "Fuego", elementoSecundario: "Explosivo", esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  { id: 173, nombre: "Lunagaron", tipo: "Fanged Wyvern", variante: "Normal", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 6 },
  { id: 174, nombre: "Garangolm", tipo: "Fanged Beast", variante: "Normal", elemento: "Fuego", elementoSecundario: "Agua", esAlter: false, colorPrincipal: "Verde", generacion: 6 },
  
  // Otros destacables - Gen 6
  { id: 175, nombre: "Bazelgeuse", tipo: "Flying Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: "Explosivo", esAlter: false, colorPrincipal: "Azul", generacion: 6 },
  { id: 176, nombre: "Seething Bazelgeuse", tipo: "Flying Wyvern", variante: "Variant", elemento: "Fuego", elementoSecundario: "Explosivo", esAlter: false, colorPrincipal: "Morado", generacion: 6 },
  { id: 177, nombre: "Yian Garuga", tipo: "Bird Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Negro", generacion: 6 },
  { id: 178, nombre: "Scarred Yian Garuga", tipo: "Bird Wyvern", variante: "Variant", elemento: "Fuego", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Negro", generacion: 6 },
  { id: 179, nombre: "Espinas", tipo: "Flying Wyvern", variante: "Normal", elemento: "Fuego", elementoSecundario: "Veneno", esAlter: false, colorPrincipal: "Verde", generacion: 6 },
  { id: 180, nombre: "Flaming Espinas", tipo: "Flying Wyvern", variante: "Subespecie", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Rojo", generacion: 6 },
  
  // Monstruos únicos y especiales
  { id: 181, nombre: "Kulve Taroth", tipo: "Elder Dragon", variante: "Normal", elemento: "Fuego", elementoSecundario: null, esAlter: false, colorPrincipal: "Dorado", generacion: 6 },
  { id: 182, nombre: "Behemoth", tipo: "Elder Dragon", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Morado", generacion: 6 },
  { id: 183, nombre: "Leshen", tipo: "???", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Negro", generacion: 6 },
  
  // Añadiendo más monstruos clásicos que faltaban
  { id: 184, nombre: "Rhenoplos", tipo: "Herbivore", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 3 },
  { id: 185, nombre: "Aptonoth", tipo: "Herbivore", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 1 },
  { id: 186, nombre: "Kelbi", tipo: "Herbivore", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Azul", generacion: 1 },
  { id: 187, nombre: "Hornetaur", tipo: "Neopteron", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Marrón", generacion: 1 },
  { id: 188, nombre: "Vespoid", tipo: "Neopteron", variante: "Normal", elemento: "Ninguno", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 1 },
  
  // Más variantes de World/Rise
  { id: 189, nombre: "Frostfang Barioth", tipo: "Flying Wyvern", variante: "Variant", elemento: "Hielo", elementoSecundario: null, esAlter: false, colorPrincipal: "Blanco", generacion: 6 },
  { id: 190, nombre: "Acidic Glavenus", tipo: "Brute Wyvern", variante: "Subespecie", elemento: "Agua", elementoSecundario: null, esAlter: false, colorPrincipal: "Amarillo", generacion: 6 }
];

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MONSTERS };
}
