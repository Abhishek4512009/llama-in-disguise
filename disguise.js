// Llama In Disguise - completely normal llama. Move along.
const DISGUISES = [
  { item: "fake mustache", confidence: 94 },
  { item: "tiny briefcase", confidence: 87 },
  { item: "a single, very confident hat", confidence: 99 },
  { item: "three name tags, all saying Gerald", confidence: 76 },
  { item: "reading glasses worn upside down", confidence: 91 },
];
function assess() {
  const d = DISGUISES[Math.floor(Math.random() * DISGUISES.length)];
  return `Disguise: ${d.item}. Confidence: ${d.confidence}%. Suspicion from crowd: legally unavoidable.`;
}
console.log("LLAMA DISGUISE REPORT:");
console.log(assess());
console.log("Verdict: everyone saw through it. Everyone also applauded.");
