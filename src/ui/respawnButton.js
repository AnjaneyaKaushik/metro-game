import { state, statePropsEnum } from "../state/globalStateManager.js";
import { k } from "../kaboomLoader.js";

function makeRespawnButton(k) {
  return k.make([
    k.sprite("respawn"),
    k.fixed(),
    k.anchor("topright"),
    k.pos(k.width() - 10, 10),
    k.scale(0.05),
    k.area(),
    "respawnButton",
    {
      setEvents() {
        this.onClick(() => {
          state.set(statePropsEnum.playerHp, state.current().maxPlayerHp);
          k.go("room1");
        });

        this.onHover(() => {
          k.setCursor("pointer");
        });

        this.onHoverEnd(() => {
          k.setCursor("default");
        });
      },
    },
  ]);
}

export const respawnButton = makeRespawnButton(k);
