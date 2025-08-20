// Shared types (keep minimal for scaffold)
export type Phase = 0|1|2|3;

export type SheetRef = { id:string; kind:'character'|'ship'|'npc'; name:string };

export interface CharacterSheet {
  id: string;
  ownerUserId: string;
  name: string;
  stats: { str:number; dex:number; end:number; int:number; edu:number; soc:number };
  hp: number;
  stress: number;
  skills: Array<{ name:string; level:number }>;
  inventory: Array<{ name:string; qty:number; notes?:string }>;
  credits: number;
  notesPrivate?: string;
}

export type AnomalyEvent = {
  id: string;
  kind: 'VISUAL'|'AUDIO'|'FILE'|'SYSTEM';
  payload: any;
};
