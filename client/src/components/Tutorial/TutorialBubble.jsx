import React, { useEffect, useState } from "react";
import { useTutorial } from "../../context/TutorialContext";

export default function TutorialBubble() {
  const { steps, current, visible, next, prev, close } = useTutorial();
  const [pos, setPos] = useState({ top: 0, left: 0 });
  console.log(steps);

  let highlightRect = null;
  if (steps) {
    const step = steps[current];
    if (step?.refHighlight?.current) {
      highlightRect = step.refHighlight.current.getBoundingClientRect();
    }
  }

  useEffect(() => {
    console.log("TutorialBubble useEffect", steps, current, visible);
    if (!visible) return;
    const step = steps[current];
    if (!step) return;
    // let targetPosdd = step.refPos || document.querySelector(step.selector);
    // let targetHighlightdd = step.refHighlight;

    let targetPos =
      step && (step?.refPos?.current || document.querySelector(step.selector));
    let targetHighlight = step && step?.refHighlight?.current;
    // console.log(
    //   "targetPosdd Position:",
    //   targetPosdd,
    //   "targetHighlightdd:",
    //   targetHighlightdd
    // );
    console.log(
      "targetPos Position:",
      targetPos,
      "targetHighlight:",
      targetHighlight
    );
    console.log("Target Position:", targetPos, "Highlight:", targetHighlight);
    if (targetPos) {
      const rect = targetPos.getBoundingClientRect();
      let left = rect.left;
      let bottom = rect.top;
      left = rect.left;
      bottom =
        window.innerHeight - rect.top + step?.position[1] * window.innerHeight;
      //   switch (step.position) {
      //     case "top":
      //       top = rect.top - 8 - 60; // 60 ارتفاع تقریبی بابل
      //       left = rect.left;
      //       break;
      //     case "right":
      //       top = rect.top;
      //       left = rect.right + 8;
      //       break;
      //     case "left":
      //       top = rect.top;
      //       left = rect.left - 240; // 240 عرض تقریبی بابل
      //       break;
      //     case "bottom":
      //     default:
      //       top = rect.bottom + 8;
      //       left = rect.left;
      //   }
      setPos({ bottom, left });

      if (targetHighlight) {
        targetHighlight.style.borderRadius = "10px";
        targetHighlight.style.padding = "2px";
        targetHighlight.style.boxShadow =
          "0 0 2px 0px #fff, 0 0 8px 4px #2196f3";
        targetHighlight.style.zIndex = 10000;
        targetHighlight.style.position = "relative";
        console.log(step.allowInteract);
        targetHighlight.style.disabled = !step?.allowInteract;
      }
    }
    // پاک کردن هایلایت بعد از تغییر مرحله یا بسته شدن
    return () => {
      if (targetHighlight) {
        targetHighlight.style.borderRadius = "";
        targetHighlight.style.padding = "";
        targetHighlight.style.boxShadow = "";
        targetHighlight.style.zIndex = "";
        targetHighlight.style.position = "";
        targetHighlight.style.disabled = "";
      }
    };
  }, [steps, current, visible]);

  if (!visible || !steps[current]) return null;
  const step = steps[current];

  return (
    <>
      {/* حالت غیرقابل تعامل: کل صفحه تاریک و کلیک‌ناپذیر */}
      {step.allowInteract && highlightRect ? (
        // حالت قابل تعامل: کل صفحه تاریک اما کلیک‌پذیر (فقط بابل و المنت هدف فعال)
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9998,
            background: "rgba(0,0,0,0.5)",
            pointerEvents: "none", // اینجا باید none باشد!
          }}
        />
      ) : (
        // حالت غیرقابل تعامل: کل صفحه تاریک و کلیک‌ناپذیر
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9998,
            background: "rgba(0,0,0,0.5)",
            pointerEvents: "auto",
          }}
          onClick={(e) => e.stopPropagation()}
        />
      )}
      {/* خود بابل با z-index بالاتر و pointer-events فعال */}
      <div
        className="w-5/6 m-6 text-center"
        style={{
          position: "fixed",
          bottom: pos.bottom,
          left: pos.left,
          zIndex: 10000,
          background: "#fff",
          color: "#222",
          borderRadius: 8,
          padding: 16,
          boxShadow: "0 2px 16px #0002",
          transition: "bottom 0.2s, left 0.2s",
          direction: "rtl",
          pointerEvents: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div>{step.text}</div>
        <div className="flex justify-around gap-2 mt-2">
          <button onClick={prev} disabled={current === 0}>
            قبلی
          </button>
          <button onClick={next} disabled={current === steps.length - 1}>
            بعدی
          </button>
          <button onClick={close}>بستن</button>
        </div>
      </div>
    </>
  );
}

// import React, { useEffect, useState } from "react";
// import { useTutorial } from "../../context/TutorialContext";

// export default function TutorialBubble() {
//   const { steps, current, visible, next, prev, close } = useTutorial();
//   const [pos, setPos] = useState({ top: 0, left: 0 });

//   useEffect(() => {
//     if (!visible) return;
//     const step = steps[current];
//     if (!step) return;
//     let target = step.ref?.current || document.querySelector(step.selector);
//     if (target) {
//       const rect = target.getBoundingClientRect();
//       let left = rect.left;
//       let bottom = rect.top;
//       left = rect.left;
//       bottom = window.innerHeight - rect.top;
//       //   switch (step.position) {
//       //     case "top":
//       //       top = rect.top - 8 - 60; // 60 ارتفاع تقریبی بابل
//       //       left = rect.left;
//       //       break;
//       //     case "right":
//       //       top = rect.top;
//       //       left = rect.right + 8;
//       //       break;
//       //     case "left":
//       //       top = rect.top;
//       //       left = rect.left - 240; // 240 عرض تقریبی بابل
//       //       break;
//       //     case "bottom":
//       //     default:
//       //       top = rect.bottom + 8;
//       //       left = rect.left;
//       //   }
//       setPos({ bottom, left });
//       // هایلایت المنت هدف
//       target.style.borderRadius = "10px";
//       target.style.padding = "3px";
//       target.style.boxShadow = "0 0 2px 0px #fff, 0 0 8px 4px #2196f3";
//       target.style.zIndex = 10000;
//       target.style.position = "relative";
//     }
//     // پاک کردن هایلایت بعد از تغییر مرحله یا بسته شدن
//     return () => {
//       if (target) {
//         target.style.boxShadow = "";
//         target.style.zIndex = "";
//         target.style.position = "";
//       }
//     };
//   }, [steps, current, visible]);

//   if (!visible || !steps[current]) return null;
//   const step = steps[current];

//   return (
//     <>
//       {/* لایه تاریک برای کل صفحه */}
//       <div
//         style={{
//           position: "fixed",
//           inset: 0,
//           zIndex: 9998,
//           background: "rgba(0,0,0,0.5)",
//           pointerEvents: "auto",
//         }}
//         onClick={(e) => e.stopPropagation()}
//       />
//       {/* بابل راهنما */}
//       <div
//         className="w-5/6 m-6 text-center"
//         style={{
//           position: "fixed",
//           bottom: pos.bottom,
//           left: pos.left,
//           zIndex: 10001,
//           background: "#fff",
//           color: "#222",
//           borderRadius: 8,
//           padding: 16,
//           boxShadow: "0 2px 16px #0002",
//           transition: "top 0.2s, left 0.2s",
//           direction: "rtl",
//           pointerEvents: "auto",
//         }}
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div>{step.text}</div>
//         <div className="flex justify-around gap-2 mt-2">
//           <button onClick={prev} disabled={current === 0}>
//             قبلی
//           </button>
//           <button onClick={next} disabled={current === steps.length - 1}>
//             بعدی
//           </button>
//           <button onClick={close}>بستن</button>
//         </div>
//       </div>
//     </>
//   );
// }
