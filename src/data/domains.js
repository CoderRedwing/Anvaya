export const domains = [
  { name: 'Software engineering', text: 'Applications, platforms and systems people use every day.' },
  { name: 'Artificial intelligence and machine learning', text: 'Models and intelligent tools applied to real problems.' },
  { name: 'Data science and engineering', text: 'Collecting, structuring and understanding information.' },
  { name: 'Cybersecurity and security research', text: 'Protecting systems, people and data, and finding weaknesses early.' },
  { name: 'Networking and infrastructure', text: 'The connectivity everything else runs on.' },
  { name: 'Cloud computing and DevOps', text: 'Reliable deployment, operations and automation.' },
  { name: 'Hardware and IoT', text: 'Devices and sensors that connect software to the physical world.' },
  { name: 'Research and emerging technologies', text: 'Early ideas, open questions and new tools.' },
  { name: 'IT operations and technical support', text: 'Support, maintenance and the day-to-day work that keeps things running.' },
];
// Index pairs that work closely together.
export const edges = [
  [0, 1], [0, 2], [0, 5], [0, 6], [0, 3],
  [1, 2], [1, 7], [2, 5], [2, 7],
  [3, 4], [3, 5], [3, 8], [4, 5], [4, 6], [4, 8],
  [5, 8], [6, 7],
];
export const related = (i) =>
  edges.filter((e) => e.includes(i)).map((e) => (e[0] === i ? e[1] : e[0]));
