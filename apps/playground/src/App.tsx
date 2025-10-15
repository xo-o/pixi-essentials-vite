import { useEffect, useRef } from 'react'
import * as PIXI from 'pixi.js'
import { Transformer } from '@pixi-essentials/transformer'

function App() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const app = new PIXI.Application({
      resolution: window.devicePixelRatio,
      autoDensity: true,
      backgroundColor: 0xabcdef,
      width: 800,
      height: 800,
      antialias: true
    });

    canvasContainerRef.current?.appendChild(app.view as HTMLCanvasElement);

    const circle = app.stage.addChild(new PIXI.Graphics());

    circle.beginFill(0xfedbac)
        .drawCircle(0, 0, 100)
        .endFill();
    circle.pivot.set(50, 100);
    circle.scale.set(1);
    circle.position.set(300, 300);

    const star = app.stage.addChild(new PIXI.Graphics());

    // Create a simple polygon instead of star
    const points = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI * 2) / 8;
      const radius = i % 2 === 0 ? 100 : 50;
      points.push(Math.cos(angle) * radius, Math.sin(angle) * radius);
    }
    
    star.beginFill(0xfedbac)
        .drawPolygon(points)
        .endFill();
    star.position.set(800, 500);
    star.pivot.set(50, 100);

    app.stage.addChild(new Transformer({
        group: [circle, star],
    }));

    // Cleanup function
    return () => {
      app.destroy(true);
    };
  }, []);

  return (
    <div id="canvas-container" ref={canvasContainerRef}/>
  )
}

export default App
