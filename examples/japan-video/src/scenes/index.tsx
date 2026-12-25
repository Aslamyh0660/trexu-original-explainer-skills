import React from 'react';
import type {Tr} from '../lib/shell';
import type {SceneProps} from './types';
import * as A from './S1';
import * as B from './S2';
import * as Cc from './S3';
import * as D from './S4';
import * as E from './S5';
import * as F from './S6';

export type SceneDef = {id: string; cue: string; C: React.FC<SceneProps>; tin: Tr; din?: number; lead?: number; ix?: number; iy?: number};

export const SCENES: SceneDef[] = [
  {id: 'h38', cue: 'h_38', C: A.Hook38, tin: 'cut'},
  {id: 'hjp', cue: 'h_toyota', C: A.HookJapan, tin: 'fade', din: 0.9},
  {id: 'hmod', cue: 'h_but', C: A.HookModels, tin: 'zoom', din: 0.9},
  {id: 'htitle', cue: 'h_q', C: A.HookTitle, tin: 'fade', din: 1.1, lead: -1.2},
  {id: 'n646', cue: 'n_one', C: A.Number646, tin: 'sun', din: 1.2},
  {id: 'brain', cue: 'n_instead', C: A.BoughtBrain, tin: 'fade', din: 0.9},
  {id: 'road', cue: 'n_three', C: A.Roadmap, tin: 'drift', din: 0.9},
  {id: 'llm', cue: 'e_llm', C: B.LLM, tin: 'zoom', din: 1.0},
  {id: 'scale', cue: 'e_law', C: B.Scaling, tin: 'drift', din: 0.9},
  {id: 'epoch', cue: 'e_epoch', C: B.Epoch, tin: 'fade', din: 0.9},
  {id: 'costs', cue: 'e_not', C: B.Costs, tin: 'lift', din: 0.9, lead: -0.5},
  {id: 'race', cue: 'e_race', C: B.Race, tin: 'fade', din: 0.9},
  {id: 'bars', cue: 'm_2025', C: B.Bars, tin: 'sun', din: 1.2},
  {id: 'priv', cue: 'm_private', C: B.Private, tin: 'drift', din: 0.9},
  {id: 'imf', cue: 'm_imf', C: B.IMF, tin: 'fade', din: 0.9},
  {id: 'ten', cue: 'm_ten', C: B.TenStartups, tin: 'lift', din: 0.9},
  {id: 'kaizen', cue: 'c_great', C: Cc.Kaizen, tin: 'sun', din: 1.2},
  {id: 'front', cue: 'c_opposite', C: Cc.Frontier, tin: 'drift', din: 0.9},
  {id: 'rot', cue: 'c_life', C: Cc.Rotation, tin: 'fade', din: 0.9},
  {id: 'bubble', cue: 'c_hist', C: Cc.Bubble, tin: 'lift', din: 0.9},
  {id: 'stack', cue: 'pl_more', C: D.Stack, tin: 'sun', din: 1.2},
  {id: 'fly', cue: 'pl_loop', C: D.Flywheel, tin: 'zoom', din: 0.9},
  {id: 'alone', cue: 'pl_nojp', C: D.Alone, tin: 'fade', din: 0.9},
  {id: 'jv', cue: 'pl_sb', C: D.JV, tin: 'drift', din: 0.9},
  {id: 'really', cue: 'pl_q', C: D.Really, tin: 'fade', din: 0.9},
  {id: 'jpm', cue: 'f_own', C: D.JpModels, tin: 'sun', din: 1.2},
  {id: 'sakana', cue: 'f_sakana', C: D.Sakana, tin: 'drift', din: 0.9},
  {id: 'scalegap', cue: 'f_scale', C: D.Scale, tin: 'fade', din: 0.9},
  {id: 'answer', cue: 'f_answer', C: D.Answer, tin: 'lift', din: 0.9},
  {id: 'yen', cue: 'r_first', C: E.Yen, tin: 'sun', din: 1.2},
  {id: 'stage', cue: 'r_us', C: E.Stage, tin: 'fade', din: 0.9},
  {id: 'aging', cue: 'r_aging', C: E.Aging, tin: 'drift', din: 0.9},
  {id: 'phys', cue: 'r_wave', C: E.Physical, tin: 'zoom', din: 0.9},
  {id: 'rdata', cue: 'r_notnet', C: E.RobotData, tin: 'fade', din: 0.9},
  {id: 'body', cue: 'r_decades', C: E.Body, tin: 'lift', din: 0.9},
  {id: 'qintro', cue: 'r_second', C: E.QIntro, tin: 'fade', din: 0.9},
  {id: 'bits', cue: 'q_bit', C: F.Bits, tin: 'sun', din: 1.2},
  {id: 'nec', cue: 'q_notnew', C: F.NEC, tin: 'drift', din: 0.9},
  {id: 'fuj', cue: 'q_2025', C: F.Fujitsu, tin: 'fade', din: 0.9},
  {id: 'qec', cue: 'q_fragile', C: F.QEC, tin: 'zoom', din: 0.9},
  {id: 'qerr', cue: 'q_count', C: F.QError, tin: 'fade', din: 0.9},
  {id: 'mara', cue: 'q_culture', C: F.Marathon, tin: 'drift', din: 0.9},
  {id: 'recap', cue: 'o_back', C: F.Recap, tin: 'sun', din: 1.2},
  {id: 'str', cue: 'o_notend', C: F.Strength, tin: 'fade', din: 0.9},
  {id: 'risk', cue: 'o_risk', C: F.Risk, tin: 'drift', din: 0.9},
  {id: 'real', cue: 'o_real', C: F.Real, tin: 'fade', din: 1.0},
  {id: 'cta', cue: 'o_you', C: F.Cta, tin: 'zoom', din: 0.9},
];
