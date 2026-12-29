export interface Learner {
  name: string;
  level: "beginner" | "intermediate" | "advanced";
}

export function greet(learner: Learner): string {
  return `Hello, ${learner.name}! Current level: ${learner.level}.`;
}

export function wrapInArray<T>(value: T): T[] {
  return [value];
}
