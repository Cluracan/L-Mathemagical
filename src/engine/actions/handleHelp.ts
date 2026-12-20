import { produce } from "immer";
import type { PipelineFunction, PipelinePayload } from "../pipeline/types";
import { runPuzzleTriggers } from "../puzzles/runPuzzleTriggers";
import type { HandleCommand } from "../dispatchCommand";
import { withPipeline } from "../pipeline/withPipeline";

export const helpFeedback = {
  general:
    "HOW TO PLAY\n\nMove: Type a direction like NORTH (N), UP (U), or DOWN (D)\n\nExplore: type LOOK to describe your surroundings or EXAMINE [object] to inspect something more closely\n\nInteract: Use simple two word commands like GET KEY or USE KEY\n\nCheck gear: type INVENTORY or INV to see what you're carrying\n\nType HELP COMMANDS for a full list",
  commands:
    "Movement: NORTH (N), EAST (E), SOUTH (S), WEST (W), UP (U), DOWN (D), IN, OUT\n\nObservation: LOOK, EXAMINE, INVENTORY (INV)\n\nItems GET, USE, DROP, DRINK, MOVE",
} as const;

const getHelp: PipelineFunction = (payload) => {
  return produce(payload, (draft) => {
    draft.gameState.storyLine.push({
      type: "action",
      text:
        draft.target === "commands"
          ? helpFeedback.commands
          : helpFeedback.general,
      isEncrypted: draft.gameState.encryptionActive,
    });
  });
};

const helpPipeline: PipelineFunction[] = [runPuzzleTriggers, getHelp];

export const handleHelp: HandleCommand = (args) => {
  const { command, target, gameState } = args;
  const payload: PipelinePayload = {
    command,
    gameState,
    target,
    done: false,
  };
  return withPipeline(payload, helpPipeline);
};
