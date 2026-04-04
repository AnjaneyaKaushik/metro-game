export const statePropsEnum = {
  playerHp: "playerHp",
  isDoubleJumpUnlocked: "isDoubleJumpUnlocked",
  playerInBossFight: "playerInBossFight",
  isBossDefeated: "isBossDefeated",
  defeatedEnemies: "defeatedEnemies",
};

function initStateManager() {
  const savedState = localStorage.getItem("gameState");
  const state = savedState ? JSON.parse(savedState) : {
    playerHp: 3,
    maxPlayerHp: 3,
    isDoubleJumpUnlocked: false,
    playerInBossFight: false,
    isBossDefeated: false,
    defeatedEnemies: [],
  };

  return {
    current() {
      return { ...state };
    },
    set(property, value) {
      state[property] = value;
      localStorage.setItem("gameState", JSON.stringify(state));
    },
    reset() {
      state.playerHp = 3;
      state.maxPlayerHp = 3;
      state.isDoubleJumpUnlocked = false;
      state.playerInBossFight = false;
      state.isBossDefeated = false;
      state.defeatedEnemies = [];
      localStorage.removeItem("gameState");
    }
  };
}

export const state = initStateManager();