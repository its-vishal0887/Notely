import { useEffect, useRef } from 'react'
import mermaid from 'mermaid'

mermaid.initialize({
  startOnLoad:false,
  theme:"default"
})

const MermaidSetup = ({diagram}) => {
  const containerRef = useRef(null)

  useEffect(()=>{

    if(!diagram || !containerRef.current) return;
    const safeChart = diagram
      .trim()
      .replace(/^```(?:mermaid)?\s*/i, "")
      .replace(/\s*```$/, "");
    const chart = /^(graph|flowchart)\s/i.test(safeChart)
      ? safeChart
      : `graph TD\n${safeChart}`;

    const renderDiagram = async ()=>{
      try{
        containerRef.current.innerHTML = "";
        const uniqueId = `mermaid-${Math.random().toString(36).substring(2,9)}`;

        const {svg} = await mermaid.render(uniqueId, chart);

        containerRef.current.innerHTML = svg;
        const renderedSvg = containerRef.current.querySelector("svg");
        if (renderedSvg) {
          renderedSvg.style.width = "100%";
          renderedSvg.style.maxWidth = "none";
          renderedSvg.style.height = "auto";
          renderedSvg.style.maxHeight = "70vh";
          renderedSvg.style.display = "block";
        }
      }catch(e){
        console.error("Mermaid render failed: ", e);
      }
    }
    renderDiagram();
  }, [diagram]);
  
  return (
    <div className='bg-white border rounded-lg p-4 overflow-x-auto'>
      <div ref={containerRef} className='w-full min-h-44' />
    </div>
  )
}

export default MermaidSetup