import { useEffect, useRef } from "react";
import { paletteClass } from "../submit-test/SubmitTest";
import "../submit-test/submit-test.css";

export default function QuesListBoxMobile({ QueCountList, handleSwitchQues, current = 0 }: QuesListBoxMobileProp) {
  const stripRef = useRef<HTMLDivElement>(null);

  // keep the current question visible in the strip
  useEffect(() => {
    const el = stripRef.current?.children[current] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [current]);

  return (
    <div className="tp-strip-wrap">
      <div className="tp-strip" ref={stripRef}>
        {QueCountList.map(({ status }, i) => (
          <button
            type="button"
            key={i}
            onClick={() => handleSwitchQues(i)}
            className={paletteClass(status, current === i)}
          >{i + 1}</button>
        ))}
      </div>
    </div>
  )
}

interface QuesListBoxMobileProp {
  QueCountList: { id: string, status: string }[],
  handleSwitchQues: (i: number) => void,
  current?: number
}
