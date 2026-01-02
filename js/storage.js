// Gestión de localStorage y persistencia de datos

const StorageManager = {
  // Claves de localStorage
  KEYS: {
    GAME_STATE: 'huntdle_game_state',
    STATS: 'huntdle_stats',
    TUTORIAL_SEEN: 'huntdle_tutorial_seen'
  },

  /**
   * Guarda el estado actual del juego
   */
  saveGameState(gameData) {
    try {
      localStorage.setItem(this.KEYS.GAME_STATE, JSON.stringify(gameData));
    } catch (error) {
      console.error('Error guardando estado del juego:', error);
    }
  },

  /**
   * Carga el estado guardado del juego
   */
  loadGameState() {
    try {
      const data = localStorage.getItem(this.KEYS.GAME_STATE);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error cargando estado del juego:', error);
      return null;
    }
  },

  /**
   * Obtiene las estadísticas del jugador
   */
  getStats() {
    try {
      const data = localStorage.getItem(this.KEYS.STATS);
      return data ? JSON.parse(data) : this.getDefaultStats();
    } catch (error) {
      console.error('Error cargando estadísticas:', error);
      return this.getDefaultStats();
    }
  },

  /**
   * Estadísticas por defecto
   */
  getDefaultStats() {
    return {
      gamesPlayed: 0,
      gamesWon: 0,
      currentStreak: 0,
      maxStreak: 0,
      winDistribution: [0, 0, 0, 0, 0, 0], // Victorias en intento 1, 2, 3, 4, 5, 6
      lastPlayedDate: null
    };
  },

  /**
   * Actualiza las estadísticas después de un juego
   */
  updateStats(won, attemptsUsed) {
    const stats = this.getStats();
    const today = new Date().toISOString().split('T')[0];

    stats.gamesPlayed++;

    if (won) {
      stats.gamesWon++;
      
      // Actualizar distribución de victorias (attemptsUsed es 1-6)
      if (attemptsUsed >= 1 && attemptsUsed <= 6) {
        stats.winDistribution[attemptsUsed - 1]++;
      }

      // Actualizar racha
      if (stats.lastPlayedDate) {
        const lastDate = new Date(stats.lastPlayedDate);
        const todayDate = new Date(today);
        const daysDiff = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === 1) {
          // Día consecutivo
          stats.currentStreak++;
        } else if (daysDiff > 1) {
          // Se rompió la racha
          stats.currentStreak = 1;
        }
        // Si daysDiff === 0, es el mismo día (no debería pasar)
      } else {
        // Primera victoria
        stats.currentStreak = 1;
      }

      // Actualizar racha máxima
      if (stats.currentStreak > stats.maxStreak) {
        stats.maxStreak = stats.currentStreak;
      }
    } else {
      // Perdió, racha se reinicia
      stats.currentStreak = 0;
    }

    stats.lastPlayedDate = today;

    try {
      localStorage.setItem(this.KEYS.STATS, JSON.stringify(stats));
    } catch (error) {
      console.error('Error guardando estadísticas:', error);
    }

    return stats;
  },

  /**
   * Calcula el porcentaje de victorias
   */
  getWinPercentage() {
    const stats = this.getStats();
    if (stats.gamesPlayed === 0) return 0;
    return Math.round((stats.gamesWon / stats.gamesPlayed) * 100);
  },

  /**
   * Obtiene el intento más común de victoria
   */
  getMostCommonWinAttempt() {
    const stats = this.getStats();
    if (stats.gamesWon === 0) return null;
    
    let maxIndex = 0;
    let maxValue = stats.winDistribution[0];
    
    for (let i = 1; i < stats.winDistribution.length; i++) {
      if (stats.winDistribution[i] > maxValue) {
        maxValue = stats.winDistribution[i];
        maxIndex = i;
      }
    }
    
    return maxIndex + 1; // Convertir de índice (0-5) a intento (1-6)
  },

  /**
   * Verifica si el usuario ya vio el tutorial
   */
  hasTutorialBeenSeen() {
    return localStorage.getItem(this.KEYS.TUTORIAL_SEEN) === 'true';
  },

  /**
   * Marca el tutorial como visto
   */
  markTutorialAsSeen() {
    localStorage.setItem(this.KEYS.TUTORIAL_SEEN, 'true');
  },

  /**
   * Resetea el tutorial (para testing)
   */
  resetTutorial() {
    localStorage.removeItem(this.KEYS.TUTORIAL_SEEN);
  },

  /**
   * Limpia todos los datos (para testing o reset completo)
   */
  clearAll() {
    Object.values(this.KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  },

  /**
   * Limpia solo el estado de juego (conserva estadísticas)
   */
  clearGameState() {
    try {
      localStorage.removeItem(this.KEYS.GAME_STATE);
    } catch (error) {
      console.error('Error limpiando estado de juego:', error);
    }
  },

  /**
   * Exporta los datos del usuario (para backup)
   */
  exportData() {
    return {
      gameState: this.loadGameState(),
      stats: this.getStats(),
      tutorialSeen: this.hasTutorialBeenSeen(),
      exportDate: new Date().toISOString()
    };
  },

  /**
   * Importa datos del usuario (para restaurar backup)
   */
  importData(data) {
    try {
      if (data.gameState) {
        this.saveGameState(data.gameState);
      }
      if (data.stats) {
        localStorage.setItem(this.KEYS.STATS, JSON.stringify(data.stats));
      }
      if (data.tutorialSeen) {
        this.markTutorialAsSeen();
      }
      return true;
    } catch (error) {
      console.error('Error importando datos:', error);
      return false;
    }
  }
};
