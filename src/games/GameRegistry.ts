import React from 'react';
import { CognitiveDomain, GameMetrics } from '../types';

export interface GameCompletionResult {
  accuracy: number; // 0.0 to 1.0
  completionTimeSeconds: number;
  mistakes: number;
  score: number;
  metrics: GameMetrics;
}

export interface GameProps {
  difficulty: number;
  patientName: string;
  onComplete: (result: GameCompletionResult) => void;
  onCancel: () => void;
}

export interface GameModule {
  gameId: string;
  domain: CognitiveDomain;
  title: string;
  description: string;
  targetTimeSeconds: number;
  component: React.ComponentType<GameProps>;
}

class GameRegistryService {
  private registry: Map<string, GameModule> = new Map();

  public registerGame(module: GameModule) {
    this.registry.set(module.gameId, module);
  }

  public getGame(gameId: string): GameModule | undefined {
    return this.registry.get(gameId);
  }

  public getAllGames(): GameModule[] {
    return Array.from(this.registry.values());
  }
}

export const gameRegistry = new GameRegistryService();
