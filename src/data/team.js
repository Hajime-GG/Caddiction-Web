import gen03 from "./generations/gen03";
import gen02 from "./generations/gen02";
import gen01 from "./generations/gen01";


export const generations = [
  gen03, gen02, gen01
];

export function getGenerationNumber(){
  const genNumber = generations.length;
  if (genNumber < 10) {
    return `0${genNumber}`;
  }
  return genNumber;
}