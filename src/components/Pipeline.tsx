import styles from "./Pipeline.module.css";

const vector = [14, 34, 22, 46, 10, 38, 28, 50, 18, 30, 42, 12, 26, 36];
const dots = [
  [22, 24], [44, 88], [58, 20], [30, 60], [130, 98], [146, 70], [140, 22], [76, 104], [112, 14],
  [20, 102], [96, 92],
];
const near = [[70, 52], [102, 44], [92, 72]];

const steps = [
  {
    name: "Extract",
    text: "Text is read from PDF, Word and plain text files.",
    art: (
      <>
        <path d="M46 14h46l22 22v70H46z" />
        <path d="M92 14v22h22M58 50h44M58 62h44M58 74h44M58 86h28" />
      </>
    ),
  },
  {
    name: "Chunk",
    text: "It is split into pieces of 1,500 characters that overlap by 200, so no idea is cut in half.",
    art: (
      <>
        {[0, 1, 2].map((i) => (
          // Drawn to scale: 1,500 wide with 200 shared.
          <rect key={i} x={10 + i * 45.5} y={26 + i * 24} width="52.500" height="16" rx="3" />
        ))}
        <path className={styles.guide} d="M55.500 18v82M62.500 18v82M101 18v82M108 18v82" />
      </>
    ),
  },
  {
    name: "Embed",
    text: "Gemini turns each piece into 768 numbers that stand for its meaning.",
    art: (
      <>
        {vector.map((h, i) => (
          <path key={i} d={`M${20 + i * 9.2} ${60 - h / 1.4}v${h * 1.43}`} />
        ))}
      </>
    ),
  },
  {
    name: "Store",
    text: "The numbers sit beside their text in SQL Server.",
    art: (
      <>
        <rect x="16" y="20" width="128" height="80" rx="5" />
        <path d="M16 40h128M16 60h128M16 80h128M86 20v80" />
        <path d="M26 30h34M26 50h46M26 70h40M26 90h28" />
        <path className={styles.dotted} d="M96 30h38M96 50h38M96 70h38M96 90h38" />
      </>
    ),
  },
  {
    name: "Retrieve",
    text: "A question is embedded too. The closest pieces above a minimum score are kept.",
    art: (
      <>
        {dots.map(([x, y]) => <circle key={`${x}-${y}`} className={styles.far} cx={x} cy={y} r="3.500" />)}
        <circle cx="87" cy="55" r="32" className={styles.guide} />
        {near.map(([x, y]) => <circle key={x} className={styles.near} cx={x} cy={y} r="5" />)}
        <path className={styles.question} d="m87 49 6 6-6 6-6-6z" />
      </>
    ),
  },
  {
    name: "Answer",
    text: "Gemini writes from those pieces only, and each source is numbered.",
    art: (
      <>
        <path d="M24 32h92M24 50h70M24 68h84M24 86h48" />
        <text x="124" y="37">1</text>
        <text x="102" y="55">2</text>
        <text x="80" y="91">1</text>
      </>
    ),
  },
];

/** How KnowledgeBaseAPI answers a question. A diagram, not a screenshot. */
export function Pipeline() {
  return (
    <ol className={styles.pipeline}>
      {steps.map((s) => (
        <li key={s.name}>
          <svg viewBox="0 0 160 120" aria-hidden="true">{s.art}</svg>
          <h3>{s.name}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
