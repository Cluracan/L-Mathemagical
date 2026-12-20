import { directionAliases, isDirectionAlias } from "../constants/directions";
import type { Command } from "../dispatchCommand";

const commandDictionary: Record<Command, string[]> = {
  budge: ["move", "push", "pull"],
  drink: ["drink", "quaff", "swig", "sip"],
  drop: ["drop", "throw"],
  get: ["get", "pick", "grab", "take"],
  help: ["help"],
  inventory: ["inv", "inventory"],
  look: ["look", "search", "examine", "read"],
  move: ["go", "walk", "run"],
  say: ["say", "shout", "yell", "scream"],
  swim: ["swim", "dive"],
  teleport: ["teleport"],
  use: ["use", "insert", "apply"],
  unknown: [],
};

type ParseInput = (args: string) => {
  command: Command;
  target: string | null;
};

export const parseInput: ParseInput = (userInput) => {
  const [commandWord, ...args] = userInput.toLowerCase().trim().split(/\s+/);

  //Can just type 'N'
  if (isDirectionAlias(commandWord)) {
    return { command: "move", target: directionAliases[commandWord] };
  }

  //Interpret 'yes' and 'no'
  if (commandWord === "yes") return { command: "say", target: "yes" };
  if (commandWord === "no") return { command: "say", target: "no" };

  //Interpret numbers (guards, telephone puzzle)
  if (!isNaN(Number(commandWord))) {
    return { command: "say", target: commandWord };
  }

  //Interpret 'neumann'
  if (commandWord === "neumann") return { command: "say", target: "neumann" };

  const target = args[args.length - 1] || null;

  for (const [command, triggerWords] of Object.entries(commandDictionary)) {
    if (triggerWords.includes(commandWord)) {
      return { command: command as Command, target };
    }
  }
  // Command not recognised
  return { command: "unknown", target };
};
