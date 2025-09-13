import React from "react";
import InteractiveCursor from "./InteractiveCursor";

export default function BgGradient() {
  return (
    <div className="gradient-bg primary-gradient">
      <div className="gradients-cont">
        <div className="g g1"></div>
        <div className="g g2"></div>
        <div className="g g3"></div>
        <div className="g g4"></div>
        <div className="g g5"></div>
        <InteractiveCursor />
      </div>
    </div>
  );
}
