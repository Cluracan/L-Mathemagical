import { produce } from "immer";
import type { PipelineFunction, PipelinePayload } from "../pipeline/types";
import { runPuzzleTriggers } from "../puzzles/runPuzzleTriggers";
import type { HandleCommand } from "../dispatchCommand";
import { withPipeline } from "../pipeline/withPipeline";

export const helpFeedback = {
  general:
    "Getting about     n, e, s, w, up (u), down (d)\nLooking around    look, examine lamp\nHandling things   get key, use key\nYour belongings   inventory (inv)\nSpeaking aloud    say hello\n\nFor a full list, type: help commands",
  commands:
    "MOVING      north (n), east (e), south (s), west (w), up (u), down (d), in, out\n\nLOOKING     look, examine [thing], inventory (inv)\n\nDOING       get [thing], drop [thing], use [thing], drink [thing], move [thing]\n\nSPEAKING    say [words]\n            Some things only happen when spoken aloud...",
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
