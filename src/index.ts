import { greet, wrapInArray } from "./exercises/01-basics.js";

const message = greet({ name: "TypeScript", level: "beginner" });
console.log(message);

const wrapped = wrapInArray(42);
console.log("Wrapped:", wrapped);
