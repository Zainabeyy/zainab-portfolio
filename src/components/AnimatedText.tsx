export default function AnimatedText({ text }:{text:string}) {
  return (
    <span>
  {text.split("").map((char, i) => {
    // random rotation between -12 and 12 degrees
    const randomRotation = Math.floor(Math.random() * 25) - 12; 

    return (
      <span
        key={i}
        style={{
          transition: "transform 0.3s ease",
        }}
        className="inline-block hover:-translate-y-2"
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = `translateY(-0.5rem) rotate(${randomRotation}deg)`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = `translateY(0) rotate(0deg)`;
        }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    );
  })}
</span>
  );
}
