// Lógica principal del juego Huntdle

class HuntdleGame {
  constructor() {
    this.startDate = new Date('2026-01-01');
    this.maxAttempts = 6;
    this.currentAttempts = [];
    this.dailyMonster = null;
    this.gameState = 'playing'; // 'playing', 'won', 'lost'
    this.currentDate = null;
    this.randomMode = false; // true = selección aleatoria (modo prueba)
  }

  /**
   * Inicializa el juego
   */
  init({ random = false } = {}) {
    this.randomMode = random;

    if (this.randomMode) {
      this.startRandomGame();
    } else {
      this.currentDate = this.getTodayDateString();
      this.dailyMonster = this.getDailyMonster();
      
      // Cargar estado guardado si existe
      const savedState = StorageManager.loadGameState();
      
      if (savedState && savedState.currentDate === this.currentDate) {
        // Continuar juego del día
        this.currentAttempts = savedState.attempts;
        this.gameState = savedState.gameState;
      } else {
        // Nuevo día, resetear juego
        this.currentAttempts = [];
        this.gameState = 'playing';
      }
    }

    return {
      dailyMonster: this.dailyMonster,
      attempts: this.currentAttempts,
      gameState: this.gameState,
      attemptsRemaining: this.maxAttempts - this.currentAttempts.length
    };
  }

  /**
   * Obtiene el monstruo del día basado en la fecha
   */
  getDailyMonster() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const daysSinceStart = Math.floor((today - this.startDate) / (1000 * 60 * 60 * 24));
    const monsterIndex = daysSinceStart % MONSTERS.length;
    
    return MONSTERS[monsterIndex];
  }

  /**
   * Obtiene un monstruo aleatorio
   */
  getRandomMonster() {
    const index = Math.floor(Math.random() * MONSTERS.length);
    return MONSTERS[index];
  }

  /**
   * Obtiene la fecha de hoy como string
   */
  getTodayDateString() {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  /**
   * Obtiene el número del día (para compartir resultados)
   */
  getDayNumber() {
    if (this.randomMode) return 'RND';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.floor((today - this.startDate) / (1000 * 60 * 60 * 24)) + 1;
  }

  /**
   * Busca un monstruo por nombre
   */
  findMonsterByName(name) {
    return MONSTERS.find(m => 
      m.nombre.toLowerCase() === name.toLowerCase()
    );
  }

  /**
   * Reinicia la partida con un monstruo aleatorio (modo prueba)
   */
  startRandomGame() {
    this.randomMode = true;
    this.dailyMonster = this.getRandomMonster();
    this.currentAttempts = [];
    this.gameState = 'playing';
    this.currentDate = `random-${Date.now()}`;

    // Persistir estado inicial limpio
    StorageManager.saveGameState({
      currentDate: this.currentDate,
      gameState: this.gameState,
      attempts: this.currentAttempts
    });
  }

  /**
   * Obtiene lista de nombres de monstruos para autocompletado
   */
  getMonsterNames() {
    return MONSTERS.map(m => m.nombre).sort();
  }

  /**
   * Procesa un intento del jugador
   */
  makeGuess(monsterName) {
    if (this.gameState !== 'playing') {
      return { success: false, error: 'El juego ya ha terminado' };
    }

    if (this.currentAttempts.length >= this.maxAttempts) {
      return { success: false, error: 'No quedan más intentos' };
    }

    const guessedMonster = this.findMonsterByName(monsterName);
    
    if (!guessedMonster) {
      return { success: false, error: 'Monstruo no válido' };
    }

    // Verificar si ya se intentó este monstruo
    if (this.currentAttempts.some(a => a.monster.id === guessedMonster.id)) {
      return { success: false, error: 'Ya intentaste con este monstruo' };
    }

    // Comparar con el monstruo del día
    const comparison = this.compareMonsters(guessedMonster, this.dailyMonster);
    
    const attempt = {
      monster: guessedMonster,
      comparison: comparison,
      isCorrect: guessedMonster.id === this.dailyMonster.id
    };

    this.currentAttempts.push(attempt);

    // Verificar victoria o derrota
    if (attempt.isCorrect) {
      this.gameState = 'won';
    } else if (this.currentAttempts.length >= this.maxAttempts) {
      this.gameState = 'lost';
    }

    // Guardar estado
    this.saveGame();

    return {
      success: true,
      attempt: attempt,
      gameState: this.gameState,
      attemptsRemaining: this.maxAttempts - this.currentAttempts.length
    };
  }

  /**
   * Compara dos monstruos y devuelve el resultado de la comparación
   */
  compareMonsters(guessed, target) {
    return {
      nombre: this.compareExact(guessed.nombre, target.nombre),
      tipo: this.compareTipo(guessed.tipo, target.tipo),
      variante: this.compareExact(guessed.variante, target.variante),
      elemento: this.compareExact(guessed.elemento, target.elemento),
      alter: this.compareExact(guessed.esAlter, target.esAlter),
      color: this.compareExact(guessed.colorPrincipal, target.colorPrincipal),
      generacion: this.compareGeneracion(guessed.generacion, target.generacion)
    };
  }

  /**
   * Comparación exacta (verde o gris)
   */
  compareExact(guessedValue, targetValue) {
    return {
      value: guessedValue,
      match: guessedValue === targetValue ? 'correct' : 'incorrect'
    };
  }

  /**
   * Comparación de tipo (puede ser parcial)
   */
  compareTipo(guessedTipo, targetTipo) {
    if (guessedTipo === targetTipo) {
      return { value: guessedTipo, match: 'correct' };
    }

    // Verificar si son tipos relacionados (ambos Wyverns, etc.)
    const wyvernTypes = ['Flying Wyvern', 'Brute Wyvern', 'Fanged Wyvern', 'Bird Wyvern', 'Piscine Wyvern', 'Snake Wyvern'];
    
    if (wyvernTypes.includes(guessedTipo) && wyvernTypes.includes(targetTipo)) {
      return { value: guessedTipo, match: 'partial' };
    }

    return { value: guessedTipo, match: 'incorrect' };
  }

  /**
   * Comparación de generación (puede ser cercana)
   */
  compareGeneracion(guessedGen, targetGen) {
    const diff = Math.abs(guessedGen - targetGen);
    
    if (diff === 0) {
      return { value: guessedGen, match: 'correct', direction: null };
    } else if (diff === 1) {
      return { 
        value: guessedGen, 
        match: 'partial', 
        direction: guessedGen < targetGen ? 'higher' : 'lower' 
      };
    } else {
      return { 
        value: guessedGen, 
        match: 'incorrect', 
        direction: guessedGen < targetGen ? 'higher' : 'lower' 
      };
    }
  }

  /**
   * Guarda el estado del juego
   */
  saveGame() {
    const gameData = {
      currentDate: this.currentDate,
      gameState: this.gameState,
      attempts: this.currentAttempts
    };

    StorageManager.saveGameState(gameData);

    // Si el juego terminó, actualizar estadísticas
    if (this.gameState === 'won' || this.gameState === 'lost') {
      StorageManager.updateStats(
        this.gameState === 'won',
        this.currentAttempts.length
      );
    }
  }

  /**
   * Genera el texto para compartir resultados
   */
  generateShareText() {
    const dayNumber = this.getDayNumber();
    const attemptsUsed = this.gameState === 'won' ? this.currentAttempts.length : 'X';
    
    let text = `🎯 Huntdle #${dayNumber} ${attemptsUsed}/${this.maxAttempts}\n\n`;

    this.currentAttempts.forEach(attempt => {
      const line = this.generateEmojiLine(attempt.comparison);
      text += line + '\n';
    });

    text += '\nhuntdle.com';
    
    return text;
  }

  /**
   * Genera una línea de emojis para un intento
   */
  generateEmojiLine(comparison) {
    const emojis = [];
    
    // Nombre (siempre gris excepto si es correcto)
    emojis.push(comparison.nombre.match === 'correct' ? '🟩' : '⬜');
    
    // Tipo
    emojis.push(this.getMatchEmoji(comparison.tipo.match));
    
    // Variante
    emojis.push(this.getMatchEmoji(comparison.variante.match));
    
    // Elemento
    emojis.push(this.getMatchEmoji(comparison.elemento.match));
    
    // Alter
    emojis.push(this.getMatchEmoji(comparison.alter.match));
    
    // Color
    emojis.push(this.getMatchEmoji(comparison.color.match));
    
    // Generación con dirección
    const genEmoji = this.getMatchEmoji(comparison.generacion.match);
    const dirEmoji = comparison.generacion.direction === 'higher' ? '⬆️' : 
                     comparison.generacion.direction === 'lower' ? '⬇️' : '';
    emojis.push(genEmoji + dirEmoji);
    
    return emojis.join('');
  }

  /**
   * Obtiene el emoji correspondiente al tipo de match
   */
  getMatchEmoji(matchType) {
    switch(matchType) {
      case 'correct': return '🟩';
      case 'partial': return '🟨';
      case 'incorrect': return '⬜';
      default: return '⬜';
    }
  }

  /**
   * Obtiene el tiempo hasta el próximo monstruo
   */
  getTimeUntilNextMonster() {
    if (this.randomMode) {
      return { hours: 0, minutes: 0, seconds: 0, randomMode: true };
    }
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    const diff = tomorrow - now;
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    return { hours, minutes, seconds, randomMode: false };
  }
}

// Inicializar el juego globalmente
const game = new HuntdleGame();
