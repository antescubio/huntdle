// Gestión de la interfaz de usuario y animaciones

const UI = {
  elements: {},
  autocompleteList: [],
  selectedIndex: -1,

  /**
   * Inicializa todos los elementos del DOM y event listeners
   */
  init() {
    // Cachear elementos del DOM
    this.elements = {
      monsterInput: document.getElementById('monster-input'),
      autocompleteList: document.getElementById('autocomplete-list'),
      submitButton: document.getElementById('submit-guess'),
      gameGrid: document.getElementById('game-grid'),
      errorMessage: document.getElementById('error-message'),
      
      // Modales
      tutorialModal: document.getElementById('tutorial-modal'),
      statsModal: document.getElementById('stats-modal'),
      resultModal: document.getElementById('result-modal'),
      
      // Botones
      tutorialBtn: document.getElementById('tutorial-btn'),
      statsBtn: document.getElementById('stats-btn'),
      restartBtn: document.getElementById('restart-btn'),
      shareBtn: document.getElementById('share-btn'),
      closeTutorialBtn: document.getElementById('close-tutorial'),
      closeStatsBtn: document.getElementById('close-stats'),
      closeResultBtn: document.getElementById('close-result'),
      
      // Resultado
      resultMessage: document.getElementById('result-message'),
      resultMonster: document.getElementById('result-monster'),
      nextMonsterTimer: document.getElementById('next-monster-timer'),
      
      // Estadísticas
      statsContent: document.getElementById('stats-content')
    };

    // Event Listeners
    this.setupEventListeners();
    
    // Inicializar autocompletado
    this.autocompleteList = game.getMonsterNames();
    
    // Mostrar tutorial si es la primera vez
    if (!StorageManager.hasTutorialBeenSeen()) {
      this.showTutorial();
    }

    // Renderizar estado inicial del juego
    this.renderGameState();
    
    // Iniciar timer si el juego terminó
    if (game.gameState !== 'playing') {
      this.startNextMonsterTimer();
    }
  },

  /**
   * Configura todos los event listeners
   */
  setupEventListeners() {
    // Input de monstruo
    this.elements.monsterInput.addEventListener('input', (e) => this.handleInput(e));
    this.elements.monsterInput.addEventListener('keydown', (e) => this.handleKeydown(e));
    
    // Botón de enviar
    this.elements.submitButton.addEventListener('click', () => this.handleSubmit());
    
    // Botones de modales
    this.elements.tutorialBtn.addEventListener('click', () => this.showTutorial());
    this.elements.statsBtn.addEventListener('click', () => this.showStats());
    this.elements.restartBtn.addEventListener('click', () => this.handleRestart());
    this.elements.shareBtn.addEventListener('click', () => this.handleShare());
    
    // Cerrar modales
    this.elements.closeTutorialBtn.addEventListener('click', () => this.closeModal('tutorial'));
    this.elements.closeStatsBtn.addEventListener('click', () => this.closeModal('stats'));
    this.elements.closeResultBtn.addEventListener('click', () => this.closeModal('result'));
    
    // Cerrar modales al hacer click fuera
    window.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal')) {
        this.closeAllModals();
      }
    });

    // Cerrar autocompletado al hacer click fuera
    document.addEventListener('click', (e) => {
      if (!this.elements.monsterInput.contains(e.target) && 
          !this.elements.autocompleteList.contains(e.target)) {
        this.hideAutocomplete();
      }
    });
  },

  /**
   * Maneja el input del campo de texto
   */
  handleInput(e) {
    const value = e.target.value.trim();
    
    if (value.length === 0) {
      this.hideAutocomplete();
      return;
    }

    // Filtrar monstruos que coincidan
    const matches = this.autocompleteList.filter(name => 
      name.toLowerCase().includes(value.toLowerCase())
    );

    if (matches.length > 0) {
      this.showAutocomplete(matches);
    } else {
      this.hideAutocomplete();
    }
  },

  /**
   * Maneja las teclas presionadas en el input
   */
  handleKeydown(e) {
    const listItems = this.elements.autocompleteList.querySelectorAll('li');
    
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.selectedIndex = Math.min(this.selectedIndex + 1, listItems.length - 1);
      this.updateAutocompleteSelection(listItems);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.selectedIndex = Math.max(this.selectedIndex - 1, -1);
      this.updateAutocompleteSelection(listItems);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (this.selectedIndex >= 0 && listItems[this.selectedIndex]) {
        this.selectMonster(listItems[this.selectedIndex].textContent);
      } else {
        this.handleSubmit();
      }
    } else if (e.key === 'Escape') {
      this.hideAutocomplete();
    }
  },

  /**
   * Muestra el autocompletado
   */
  showAutocomplete(matches) {
    this.elements.autocompleteList.innerHTML = '';
    this.selectedIndex = -1;

    matches.slice(0, 8).forEach((name, index) => {
      const li = document.createElement('li');
      li.textContent = name;
      li.addEventListener('click', () => this.selectMonster(name));
      this.elements.autocompleteList.appendChild(li);
    });

    this.elements.autocompleteList.classList.add('active');
  },

  /**
   * Oculta el autocompletado
   */
  hideAutocomplete() {
    this.elements.autocompleteList.classList.remove('active');
    this.selectedIndex = -1;
  },

  /**
   * Actualiza la selección visual del autocompletado
   */
  updateAutocompleteSelection(listItems) {
    listItems.forEach((item, index) => {
      if (index === this.selectedIndex) {
        item.classList.add('selected');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('selected');
      }
    });
  },

  /**
   * Selecciona un monstruo del autocompletado
   */
  selectMonster(name) {
    this.elements.monsterInput.value = name;
    this.hideAutocomplete();
    this.elements.monsterInput.focus();
  },

  /**
   * Maneja el envío de un intento
   */
  handleSubmit() {
    const monsterName = this.elements.monsterInput.value.trim();
    
    if (!monsterName) {
      this.showError('Por favor, escribe el nombre de un monstruo');
      return;
    }

    const result = game.makeGuess(monsterName);

    if (!result.success) {
      this.showError(result.error);
      this.shakeInput();
      return;
    }

    // Limpiar input y error
    this.elements.monsterInput.value = '';
    this.hideError();

    // Renderizar nuevo intento con animación
    this.renderAttempt(result.attempt, game.currentAttempts.length - 1);

    // Si el juego terminó, mostrar resultado
    if (result.gameState !== 'playing') {
      setTimeout(() => {
        this.showResult(result.gameState);
      }, 1500);
    }
  },

  /**
   * Reinicia el juego en modo aleatorio (para pruebas/volver a jugar)
   */
  handleRestart() {
    // Limpiar estado previo
    StorageManager.clearGameState();
    this.hideAutocomplete();
    this.hideError();
    this.closeAllModals();

    // Reiniciar lógica de juego
    game.startRandomGame();

    // Re-render de UI
    this.elements.monsterInput.disabled = false;
    this.elements.submitButton.disabled = false;
    this.elements.monsterInput.value = '';
    this.renderGameState();

    // Actualizar timer (modo aleatorio no usa countdown)
    if (this.elements.nextMonsterTimer) {
      this.elements.nextMonsterTimer.textContent = 'Modo aleatorio: sin temporizador diario';
    }
  },

  /**
   * Muestra un mensaje de error
   */
  showError(message) {
    this.elements.errorMessage.textContent = message;
    this.elements.errorMessage.classList.add('active');
    
    setTimeout(() => {
      this.hideError();
    }, 3000);
  },

  /**
   * Oculta el mensaje de error
   */
  hideError() {
    this.elements.errorMessage.classList.remove('active');
  },

  /**
   * Animación de shake para el input
   */
  shakeInput() {
    this.elements.monsterInput.classList.add('shake');
    setTimeout(() => {
      this.elements.monsterInput.classList.remove('shake');
    }, 500);
  },

  /**
   * Renderiza el estado completo del juego
   */
  renderGameState() {
    this.elements.gameGrid.innerHTML = '';
    
    // Renderizar intentos existentes
    game.currentAttempts.forEach((attempt, index) => {
      this.renderAttempt(attempt, index, false);
    });

    // Renderizar filas vacías
    const remainingRows = game.maxAttempts - game.currentAttempts.length;
    for (let i = 0; i < remainingRows; i++) {
      this.renderEmptyRow();
    }

    // Deshabilitar input si el juego terminó
    if (game.gameState !== 'playing') {
      this.elements.monsterInput.disabled = true;
      this.elements.submitButton.disabled = true;
    }
  },

  /**
   * Renderiza un intento
   */
  renderAttempt(attempt, index, animate = true) {
    const row = document.createElement('div');
    row.className = 'attempt-row';
    if (animate) row.classList.add('new-row');

    const cells = [
      { label: 'Nombre', value: attempt.monster.nombre, match: attempt.comparison.nombre.match },
      { label: 'Tipo', value: attempt.monster.tipo, match: attempt.comparison.tipo.match },
      { label: 'Variante', value: attempt.monster.variante, match: attempt.comparison.variante.match },
      { label: 'Elemento', value: attempt.monster.elemento, match: attempt.comparison.elemento.match },
      { label: 'Alter', value: attempt.monster.esAlter ? 'Sí' : 'No', match: attempt.comparison.alter.match },
      { label: 'Color', value: attempt.monster.colorPrincipal, match: attempt.comparison.color.match },
      { 
        label: 'Gen', 
        value: attempt.monster.generacion, 
        match: attempt.comparison.generacion.match,
        direction: attempt.comparison.generacion.direction 
      }
    ];

    cells.forEach((cell, cellIndex) => {
      const cellDiv = document.createElement('div');
      cellDiv.className = `attempt-cell ${cell.match}`;
      
      const valueSpan = document.createElement('span');
      valueSpan.className = 'cell-value';
      valueSpan.textContent = cell.value;
      
      if (cell.direction) {
        const arrow = document.createElement('span');
        arrow.className = 'direction-arrow';
        arrow.textContent = cell.direction === 'higher' ? '⬆️' : '⬇️';
        valueSpan.appendChild(arrow);
      }
      
      cellDiv.appendChild(valueSpan);

      if (animate) {
        cellDiv.style.animationDelay = `${cellIndex * 0.1}s`;
        cellDiv.classList.add('flip');
      }

      row.appendChild(cellDiv);
    });

    // Insertar o actualizar fila
    const existingRow = this.elements.gameGrid.children[index];
    if (existingRow && existingRow.classList.contains('empty-row')) {
      this.elements.gameGrid.replaceChild(row, existingRow);
    } else {
      this.elements.gameGrid.appendChild(row);
    }
  },

  /**
   * Renderiza una fila vacía
   */
  renderEmptyRow() {
    const row = document.createElement('div');
    row.className = 'attempt-row empty-row';

    for (let i = 0; i < 7; i++) {
      const cell = document.createElement('div');
      cell.className = 'attempt-cell empty';
      row.appendChild(cell);
    }

    this.elements.gameGrid.appendChild(row);
  },

  /**
   * Muestra el modal de tutorial
   */
  showTutorial() {
    this.elements.tutorialModal.classList.add('active');
    StorageManager.markTutorialAsSeen();
  },

  /**
   * Muestra el modal de estadísticas
   */
  showStats() {
    const stats = StorageManager.getStats();
    const winPercentage = StorageManager.getWinPercentage();

    const statsHTML = `
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-value">${stats.gamesPlayed}</div>
          <div class="stat-label">Jugados</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">${winPercentage}%</div>
          <div class="stat-label">Victorias</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">${stats.currentStreak}</div>
          <div class="stat-label">Racha Actual</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">${stats.maxStreak}</div>
          <div class="stat-label">Racha Máxima</div>
        </div>
      </div>
      
      <h3>Distribución de Victorias</h3>
      <div class="distribution">
        ${stats.winDistribution.map((count, index) => {
          const maxCount = Math.max(...stats.winDistribution);
          const percentage = maxCount > 0 ? (count / maxCount) * 100 : 0;
          return `
            <div class="distribution-row">
              <span class="distribution-label">${index + 1}</span>
              <div class="distribution-bar">
                <div class="distribution-fill" style="width: ${percentage}%"></div>
              </div>
              <span class="distribution-count">${count}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;

    this.elements.statsContent.innerHTML = statsHTML;
    this.elements.statsModal.classList.add('active');
  },

  /**
   * Muestra el modal de resultado
   */
  showResult(gameState) {
    const isWin = gameState === 'won';
    const attempts = game.currentAttempts.length;
    
    this.elements.resultMessage.textContent = isWin 
      ? `¡Felicidades! Adivinaste en ${attempts} ${attempts === 1 ? 'intento' : 'intentos'}` 
      : '¡Suerte la próxima vez!';
    
    this.elements.resultMonster.innerHTML = `
      <h3>El monstruo era:</h3>
      <div class="monster-info">
        <h2>${game.dailyMonster.nombre}</h2>
        <p><strong>Tipo:</strong> ${game.dailyMonster.tipo}</p>
        <p><strong>Variante:</strong> ${game.dailyMonster.variante}</p>
        <p><strong>Elemento:</strong> ${game.dailyMonster.elemento}</p>
        <p><strong>Generación:</strong> ${game.dailyMonster.generacion}</p>
      </div>
    `;

    this.elements.resultModal.classList.add('active');
    this.startNextMonsterTimer();
  },

  /**
   * Inicia el contador para el próximo monstruo
   */
  startNextMonsterTimer() {
    const updateTimer = () => {
      const time = game.getTimeUntilNextMonster();
      if (time.randomMode) {
        this.elements.nextMonsterTimer.textContent = 'Modo aleatorio: sin temporizador diario';
        return;
      }

      this.elements.nextMonsterTimer.textContent = 
        `Próximo monstruo en: ${String(time.hours).padStart(2, '0')}:${String(time.minutes).padStart(2, '0')}:${String(time.seconds).padStart(2, '0')}`;
    };

    updateTimer();
    setInterval(updateTimer, 1000);
  },

  /**
   * Maneja el compartir resultados
   */
  handleShare() {
    const shareText = game.generateShareText();
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).then(() => {
        this.showShareConfirmation();
      }).catch(() => {
        this.fallbackShare(shareText);
      });
    } else {
      this.fallbackShare(shareText);
    }
  },

  /**
   * Fallback para compartir (crear textarea temporal)
   */
  fallbackShare(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
      document.execCommand('copy');
      this.showShareConfirmation();
    } catch (err) {
      alert('No se pudo copiar. Por favor, copia manualmente:\n\n' + text);
    }
    
    document.body.removeChild(textarea);
  },

  /**
   * Muestra confirmación de que se copió
   */
  showShareConfirmation() {
    const originalText = this.elements.shareBtn.textContent;
    this.elements.shareBtn.textContent = '✓ Copiado!';
    
    setTimeout(() => {
      this.elements.shareBtn.textContent = originalText;
    }, 2000);
  },

  /**
   * Cierra un modal específico
   */
  closeModal(modalName) {
    this.elements[`${modalName}Modal`].classList.remove('active');
  },

  /**
   * Cierra todos los modales
   */
  closeAllModals() {
    ['tutorial', 'stats', 'result'].forEach(modal => {
      this.elements[`${modal}Modal`].classList.remove('active');
    });
  }
};

// Inicializar la UI cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  game.init({ random: true });
  UI.init();
});
